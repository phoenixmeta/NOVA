import { createNativeCoreTransport } from "./core-native-transport-config.mjs";
import { decodeWorkspace, workspaceQuery } from "./core-workspace-dto.mjs";

const paths = Object.freeze({
  families: "/api/core/v1/family-os/families",
  summary: "/api/core/v1/family-os/summary",
});
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "Pragma": "no-cache",
  "Vary": "Cookie",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
};
const response = (status, body) => Response.json(body, { status, headers });
const fail = (status = 503) => response(status, {
  error: ({ 400: "INVALID_REQUEST", 401: "SESSION_REQUIRED", 403: "ACCESS_DENIED", 404: "NOT_FOUND", 405: "METHOD_NOT_ALLOWED" })[status] ?? "UNAVAILABLE",
});
const exactHttps = value => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.origin === value && !url.username && !url.password;
  } catch { return false; }
};
const forbidden = [
  "authorization", "x-actor-id", "x-person-id", "x-user-id", "x-principal-id", "x-role",
  "x-family-id", "x-organization-id", "x-project-id", "x-domain", "x-phoenix-customer-bridge",
  "x-authorization-ticket", "x-customer-id",
];

/** Same-origin, GET-only, session-bound BFF. Core is reachable only via mTLS. */
export async function proxyCoreWorkspace(request, env, kind, makeFetch) {
  try {
    const url = new URL(request.url);
    if (!Object.hasOwn(paths, kind) || url.pathname !== paths[kind] || url.username || url.password || url.hash) return fail(404);
    if (request.method !== "GET") return fail(405);
    if (request.body !== null || request.headers.has("transfer-encoding") ||
        ![null, "0"].includes(request.headers.get("content-length"))) return fail(400);
    if (forbidden.some(name => request.headers.has(name)) || request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
    if (request.headers.has("origin") && request.headers.get("origin") !== url.origin) return fail(403);
    const query = workspaceQuery(kind, url);
    if (!query) return fail(400);
    const rawCookie = request.headers.get("cookie") ?? "";
    if (rawCookie.length > 8192) return fail(401);
    const cookies = rawCookie.split(";").map(value => value.trim()).filter(value => value.startsWith("__Host-phx-session="));
    if (cookies.length !== 1 || !/^__Host-phx-session=[A-Za-z0-9_-]{43}$/.test(cookies[0])) return fail(401);

    const publicOrigin = env?.CORE_PUBLIC_ORIGIN;
    const coreOrigin = env?.CORE_API_ORIGIN;
    if (env?.CORE_TRANSPORT_ENABLED !== "1" || !exactHttps(publicOrigin) || url.origin !== publicOrigin ||
        !exactHttps(coreOrigin) || publicOrigin === coreOrigin) return fail(503);

    const fetchCore = await createNativeCoreTransport(env, makeFetch);
    const upstream = await fetchCore(coreOrigin + paths[kind] + url.search, {
      method: "GET",
      headers: { Cookie: cookies[0], Accept: "application/json" },
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (upstream.headers.has("set-cookie") || upstream.headers.has("location")) return fail();
    if (upstream.status !== 200) return [400, 401, 403, 404, 405].includes(upstream.status) ? fail(upstream.status) : fail();
    if (!upstream.headers.get("content-type")?.toLowerCase().startsWith("application/json") || !upstream.body) return fail();

    const reader = upstream.body.getReader();
    const chunks = [];
    let size = 0;
    try {
      for (;;) {
        const item = await reader.read();
        if (item.done) break;
        size += item.value.byteLength;
        if (size > 65536) {
          await reader.cancel();
          return fail();
        }
        chunks.push(Buffer.from(item.value));
      }
    } finally {
      reader.releaseLock();
    }
    const raw = new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks));
    const decoded = decodeWorkspace(kind, JSON.parse(raw), query);
    return decoded ? response(200, decoded) : fail();
  } catch {
    return fail();
  }
}
