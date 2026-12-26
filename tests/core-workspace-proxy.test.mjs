import test from "node:test";
import assert from "node:assert/strict";
import { proxyCoreWorkspace } from "../lib/core-workspace-proxy.mjs";

const origin = "https://phoenixnova.example.invalid";
const core = "https://core.internal.example.invalid";
const family = "00000000-0000-4000-8000-000000000005";
const project = "00000000-0000-4000-8000-000000000006";
const cookie = "__Host-phx-session=" + "A".repeat(43);
const env = {
  CORE_TRANSPORT_ENABLED: "1",
  CORE_PUBLIC_ORIGIN: origin,
  CORE_API_ORIGIN: core,
  CORE_PRIVATE_ADDRESS: "10.0.0.8",
  CORE_MTLS_CLIENT_KEY: "fixture-key",
  CORE_MTLS_CLIENT_CERT: "fixture-cert",
  CORE_MTLS_CA: "fixture-ca",
};
const request = (path, headers = {}, method = "GET") => new Request(origin + path, {
  method, headers: { Cookie: cookie, ...headers },
});
const makeFetch = handler => options => {
  assert.equal(options.coreOrigin, core);
  assert.equal(options.serverAddress, "10.0.0.8");
  assert.ok(options.tls.key && options.tls.cert && options.tls.ca);
  return handler;
};

test("family list sends only the opaque session cookie over the trusted transport", async () => {
  let calls = 0;
  const response = await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=en", { Cookie: cookie + "; analytics=private" }), env, "families",
    makeFetch(async (url, options) => {
      calls++;
      assert.equal(url, core + "/api/core/v1/family-os/families?locale=en");
      assert.equal(options.method, "GET");
      assert.equal(options.redirect, "manual");
      assert.equal(options.cache, "no-store");
      assert.equal(options.headers.Cookie, cookie);
      return Response.json({ status: "AUTHORIZED", families: [{ familyId: family, label: "Family · 0005" }] });
    }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "AUTHORIZED", families: [{ familyId: family, label: "Family · 0005" }] });
  assert.match(response.headers.get("cache-control"), /no-store/);
  assert.equal(calls, 1);
});

test("summary requires an explicit selected family and returns only its bounded projection", async () => {
  const now = Date.now();
  const value = { status: "AUTHORIZED", familyId: family, summary: {
    asOf: new Date(now).toISOString(), expiresAt: now + 1500,
    services: [{ projectId: project, service: "IDENTITY_SERVICE", status: "ACTIVE" }],
  } };
  const response = await proxyCoreWorkspace(request("/api/core/v1/family-os/summary?locale=zh&familyId=" + family), env, "summary",
    makeFetch(async (url, options) => {
      assert.equal(url, core + "/api/core/v1/family-os/summary?locale=zh&familyId=" + family);
      assert.equal(options.headers.Cookie, cookie);
      return Response.json(value);
    }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), value);
});

test("missing session and forged scope fail before transport", async () => {
  let calls = 0;
  const never = () => { calls++; throw new Error("must not connect"); };
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=zh", { Cookie: "" }), env, "families", never)).status, 401);
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=zh", { "x-role": "guardian" }), env, "families", never)).status, 403);
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=zh", {}, "POST"), env, "families", never)).status, 405);
  assert.equal(calls, 0);
});

test("invalid paths, query scopes and cross-origin requests fail closed", async () => {
  const never = () => { throw new Error("must not connect"); };
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=zh&familyId=" + family), env, "families", never)).status, 400);
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/summary?familyId=bad"), env, "summary", never)).status, 400);
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/summary?familyId=" + family, { Origin: "https://evil.invalid" }), env, "summary", never)).status, 403);
  assert.equal((await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=zh"), env, "members", never)).status, 404);
});

test("upstream cookies, redirects, malformed DTOs and private errors never pass to browser", async () => {
  const path = "/api/core/v1/family-os/families?locale=zh";
  for (const upstream of [
    Response.json({ status: "AUTHORIZED", families: [] }, { headers: { "Set-Cookie": "session=private" } }),
    new Response(null, { status: 302, headers: { Location: "https://evil.invalid/" } }),
    Response.json({ status: "AUTHORIZED", families: [{ familyId: family, label: "wrong label" }] }),
    Response.json({ error: "database password or SQL details" }, { status: 500 }),
  ]) {
    const response = await proxyCoreWorkspace(request(path), env, "families", makeFetch(async () => upstream));
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: "UNAVAILABLE" });
    assert.match(response.headers.get("cache-control"), /no-store/);
  }
});

test("Core 401 and 403 are preserved without exposing upstream bodies", async () => {
  for (const status of [401, 403]) {
    const response = await proxyCoreWorkspace(request("/api/core/v1/family-os/families?locale=zh"), env, "families",
      makeFetch(async () => Response.json({ error: "private detail" }, { status })));
    assert.equal(response.status, status);
    assert.deepEqual(await response.json(), { error: status === 401 ? "SESSION_REQUIRED" : "ACCESS_DENIED" });
  }
});


import { proxyCoreSession } from "../lib/core-workspace-proxy.mjs";

const sessionOrigin = "https://phoenixnova.example.invalid";
const sessionCore = "https://core.internal.example.invalid";
const sessionCookie = "__Host-phx-session=" + "A".repeat(43);
const clearCookie = "__Host-phx-session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";
const sessionEnv = {
  CORE_TRANSPORT_ENABLED: "1", CORE_PUBLIC_ORIGIN: sessionOrigin, CORE_API_ORIGIN: sessionCore,
  CORE_PRIVATE_ADDRESS: "10.0.0.8", CORE_MTLS_CLIENT_KEY: "fixture-key",
  CORE_MTLS_CLIENT_CERT: "fixture-cert", CORE_MTLS_CA: "fixture-ca",
};
const sessionRequest = (path, headers = {}, method = "GET") => new Request(sessionOrigin + path, {
  method, headers: { Cookie: sessionCookie, ...headers },
});
const sessionFetch = handler => options => {
  assert.equal(options.coreOrigin, sessionCore);
  assert.equal(options.publicOrigin, sessionOrigin);
  assert.equal(options.serverAddress, "10.0.0.8");
  assert.ok(options.tls.key && options.tls.cert && options.tls.ca);
  return handler;
};

test("anonymous same-origin session check returns signed-out state without Core transport", async () => {
  let calls = 0;
  const result = await proxyCoreSession(sessionRequest("/session", { Cookie: "" }), sessionEnv, "session", () => { calls++; throw Error("must not connect"); });
  assert.equal(result.status, 401);
  assert.deepEqual(await result.json(), { authenticated: false });
  assert.equal(calls, 0);
  assert.match(result.headers.get("cache-control"), /no-store/);
});

test("authenticated session status forwards only the opaque first-party cookie over mTLS", async () => {
  const result = await proxyCoreSession(sessionRequest("/session"), sessionEnv, "session",
    sessionFetch(async (url, options) => {
      assert.equal(url, sessionCore + "/session");
      assert.equal(options.method, "GET");
      assert.equal(options.headers.Cookie, sessionCookie);
      assert.equal(options.headers.Origin, undefined);
      return Response.json({ authenticated: true });
    }));
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { authenticated: true });
  assert.match(result.headers.get("cache-control"), /no-store/);
});

test("session status rejects malformed Core DTOs, upstream cookies and redirects", async () => {
  for (const upstream of [
    Response.json({ authenticated: true, actorId: "private" }),
    Response.json({ authenticated: true }, { headers: { "Set-Cookie": "other=1" } }),
    new Response(null, { status: 302, headers: { Location: "https://evil.invalid/" } }),
    Response.json({ authenticated: false }, { status: 200 }),
  ]) {
    const result = await proxyCoreSession(sessionRequest("/session"), sessionEnv, "session", sessionFetch(async () => upstream));
    assert.equal(result.status, 503);
    assert.deepEqual(await result.json(), { error: "UNAVAILABLE" });
  }
});

test("logout requires same-origin POST and forwards only the exact session cookie", async () => {
  const result = await proxyCoreSession(sessionRequest("/logout", { Origin: sessionOrigin }, "POST"), sessionEnv, "logout",
    sessionFetch(async (url, options) => {
      assert.equal(url, sessionCore + "/logout");
      assert.equal(options.method, "POST");
      assert.equal(options.headers.Cookie, sessionCookie);
      assert.equal(options.headers.Origin, sessionOrigin);
      return new Response(null, { status: 204, headers: { "Set-Cookie": clearCookie } });
    }));
  assert.equal(result.status, 204);
  assert.equal(result.headers.get("set-cookie"), clearCookie);
  assert.match(result.headers.get("cache-control"), /no-store/);
});

test("logout rejects cross-origin, missing sessions and non-canonical clearing cookies", async () => {
  const never = () => { throw Error("must not connect"); };
  assert.equal((await proxyCoreSession(sessionRequest("/logout", { Origin: "https://evil.invalid" }, "POST"), sessionEnv, "logout", never)).status, 403);
  assert.equal((await proxyCoreSession(sessionRequest("/logout", { Origin: sessionOrigin, Cookie: "" }, "POST"), sessionEnv, "logout", never)).status, 401);
  const bad = await proxyCoreSession(sessionRequest("/logout", { Origin: sessionOrigin }, "POST"),
    sessionEnv, "logout", sessionFetch(async () => new Response(null, { status: 204, headers: { "Set-Cookie": "session=; Path=/" } })));
  assert.equal(bad.status, 503);
});
