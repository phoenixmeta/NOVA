import { request } from "node:https";
import { isIP } from "node:net";
import { checkServerIdentity } from "node:tls";

const routes = new Set([
  "/api/core/v1/family-os/families",
  "/api/core/v1/family-os/summary",
]);
const fail = () => new Error("CORE_TRANSPORT_UNAVAILABLE");
function privateIPv4(value) {
  if (isIP(value) !== 4) return false;
  const parts = value.split(".").map(Number);
  return parts[0] === 10 || parts[0] === 127 ||
    (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
    (parts[0] === 192 && parts[1] === 168);
}

/** Fixed-host, fixed-path, mTLS-only Core transport. */
export function createTrustedCoreFetch({ coreOrigin, serverAddress, tls } = {}) {
  let origin;
  try { origin = new URL(coreOrigin); } catch { throw fail(); }
  if (origin.protocol !== "https:" || origin.origin !== coreOrigin || origin.pathname !== "/" ||
      origin.search || origin.hash || origin.username || origin.password || isIP(origin.hostname) !== 0 ||
      !privateIPv4(serverAddress) || !tls?.key || !tls?.cert || !tls?.ca) throw fail();

  return async (target, options = {}) => {
    let url;
    try { url = new URL(target); } catch { throw fail(); }
    const method = options.method ?? "GET";
    const headers = new Headers(options.headers);
    const cookie = headers.get("cookie");
    if (url.origin !== coreOrigin || url.username || url.password || url.hash || !routes.has(url.pathname) ||
        url.href.length > 4096 || method !== "GET" || options.body != null || options.redirect !== "manual" ||
        options.cache !== "no-store" || options.signal?.aborted ||
        [...headers.keys()].some(key => !["cookie", "accept"].includes(key)) ||
        typeof cookie !== "string" || !/^__Host-phx-session=[A-Za-z0-9_-]{43}$/.test(cookie)) throw fail();

    const requestHeaders = { Host: origin.host, Cookie: cookie, Accept: "application/json" };
    return new Promise((resolve, reject) => {
      let req, timer, settled = false;
      const done = (error, response) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        options.signal?.removeEventListener("abort", abort);
        if (error) reject(fail());
        else resolve(response);
      };
      const abort = () => {
        req?.destroy();
        done(true);
      };
      try {
        req = request({
          hostname: serverAddress,
          port: Number(origin.port || 443),
          servername: origin.hostname,
          path: url.pathname + url.search,
          method,
          headers: requestHeaders,
          agent: false,
          key: tls.key,
          cert: tls.cert,
          ca: tls.ca,
          rejectUnauthorized: true,
          minVersion: "TLSv1.3",
          checkServerIdentity: (_, cert) => checkServerIdentity(origin.hostname, cert),
        }, response => {
          const chunks = [];
          let size = 0;
          response.on("data", chunk => {
            size += chunk.length;
            if (size > 65536) {
              response.destroy();
              abort();
            } else chunks.push(chunk);
          });
          response.on("error", () => done(true));
          response.on("end", () => {
            try {
              const out = new Headers();
              if (typeof response.headers["content-type"] === "string") out.set("content-type", response.headers["content-type"]);
              if (typeof response.headers.location === "string") out.set("location", response.headers.location);
              for (const value of response.headers["set-cookie"] ?? []) out.append("set-cookie", value);
              const status = response.statusCode;
              if (!Number.isInteger(status)) throw fail();
              done(false, new Response(Buffer.concat(chunks), { status, headers: out }));
            } catch {
              done(true);
            }
          });
        });
        req.on("error", () => done(true));
        options.signal?.addEventListener("abort", abort, { once: true });
        timer = setTimeout(abort, 5000);
        req.end();
      } catch {
        done(true);
      }
    });
  };
}
