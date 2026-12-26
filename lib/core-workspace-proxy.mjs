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


const exactObject = (value, keys) => value !== null && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const setCookies = responseHeaders => typeof responseHeaders.getSetCookie === "function"
  ? responseHeaders.getSetCookie()
  : responseHeaders.get("set-cookie") ? [responseHeaders.get("set-cookie")] : [];
function sessionCookie(request) {
  const raw = request.headers.get("cookie") ?? "";
  if (raw.length > 8192) return { invalid: true };
  const matches = raw.split(";").map(value => value.trim()).filter(value => value.startsWith("__Host-phx-session="));
  if (matches.length > 1 || (matches.length === 1 && !/^__Host-phx-session=[A-Za-z0-9_-]{43}$/.test(matches[0]))) return { invalid: true };
  return { cookie: matches[0] ?? null };
}

/** Same-origin first-party Session status and logout. Login issuance is not part of this handler. */
export async function proxyCoreSession(request, env, operation, makeFetch) {
  const route = operation === "session" ? { path: "/session", method: "GET" } :
    operation === "logout" ? { path: "/logout", method: "POST" } : null;
  if (!route) return fail(404);
  try {
    const url = new URL(request.url);
    if (url.pathname !== route.path || url.username || url.password || url.search || url.hash) return fail(404);
    if (request.method !== route.method) return fail(405);
    if (request.body !== null || request.headers.has("transfer-encoding") ||
        ![null, "0"].includes(request.headers.get("content-length"))) return fail(400);
    if (forbidden.some(name => request.headers.has(name)) || request.headers.get("sec-fetch-site") === "cross-site") return fail(403);

    const parsed = sessionCookie(request);
    if (parsed.invalid) return fail(403);
    if (!parsed.cookie) return operation === "session" ? response(401, { authenticated: false }) : fail(401);

    const publicOrigin = env?.CORE_PUBLIC_ORIGIN;
    const coreOrigin = env?.CORE_API_ORIGIN;
    if (!exactHttps(publicOrigin) || url.origin !== publicOrigin || !exactHttps(coreOrigin) ||
        publicOrigin === coreOrigin || env?.CORE_TRANSPORT_ENABLED !== "1") return fail(503);
    const origin = request.headers.get("origin");
    if ((operation === "logout" && origin !== publicOrigin) || (origin !== null && origin !== publicOrigin)) return fail(403);

    const fetchCore = await createNativeCoreTransport(env, makeFetch);
    const upstream = await fetchCore(coreOrigin + route.path, {
      method: route.method,
      headers: { Cookie: parsed.cookie, Accept: "application/json", ...(operation === "logout" ? { Origin: publicOrigin } : {}) },
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (upstream.headers.has("location")) return fail();

    if (operation === "session") {
      if (upstream.headers.has("set-cookie") || ![200, 401].includes(upstream.status) ||
          !upstream.headers.get("content-type")?.toLowerCase().startsWith("application/json") || !upstream.body) return fail();
      const reader = upstream.body.getReader(), chunks = [];
      let size = 0;
      try {
        for (;;) {
          const item = await reader.read();
          if (item.done) break;
          size += item.value.byteLength;
          if (size > 1024) { await reader.cancel(); return fail(); }
          chunks.push(Buffer.from(item.value));
        }
      } finally { reader.releaseLock(); }
      let body;
      try { body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks))); }
      catch { return fail(); }
      if (!exactObject(body, ["authenticated"]) || typeof body.authenticated !== "boolean" ||
          (upstream.status === 200 && body.authenticated !== true) ||
          (upstream.status === 401 && body.authenticated !== false)) return fail();
      return response(upstream.status, { authenticated: body.authenticated });
    }

    const cookies = setCookies(upstream.headers);
    if (upstream.status !== 204 || cookies.length !== 1 ||
        cookies[0] !== "__Host-phx-session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0") return fail();
    return new Response(null, { status: 204, headers: { ...headers, "Set-Cookie": cookies[0] } });
  } catch {
    return fail();
  }
}
