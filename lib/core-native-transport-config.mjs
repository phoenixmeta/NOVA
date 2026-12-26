import { constants, open } from "node:fs/promises";
import { isAbsolute, join, normalize } from "node:path";
import { createTrustedCoreFetch } from "./trusted-core-fetch.mjs";

const names = { key: "core-client.key", cert: "core-client.crt", ca: "core-server-ca.pem" };
const variables = { key: "CORE_MTLS_CLIENT_KEY", cert: "CORE_MTLS_CLIENT_CERT", ca: "CORE_MTLS_CA" };
const maxBytes = 128 * 1024;
const unavailable = () => new Error("CORE_TRANSPORT_UNAVAILABLE");

async function readCredential(path, uid) {
  const fd = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const info = await fd.stat();
    if (!info.isFile() || info.size < 1 || info.size > maxBytes || (info.mode & 0o077) !== 0 ||
        (info.uid !== 0 && info.uid !== uid)) throw unavailable();
    const bytes = Buffer.alloc(maxBytes + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await fd.read(bytes, offset, bytes.length - offset, null);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    if (offset !== info.size) throw unavailable();
    return bytes.subarray(0, offset);
  } finally {
    await fd.close();
  }
}

async function loadTls(env) {
  const inline = Object.fromEntries(Object.entries(variables).map(([kind, name]) => [kind, env[name]]));
  if (!Object.hasOwn(env, "CREDENTIALS_DIRECTORY")) {
    if (!Object.values(inline).every(value => typeof value === "string" && value.trim())) throw unavailable();
    return inline;
  }
  const dir = env.CREDENTIALS_DIRECTORY;
  if (typeof dir !== "string" || !isAbsolute(dir) || normalize(dir) !== dir || dir.includes("\x00") ||
      typeof process.getuid !== "function" || Object.values(inline).some(value => value !== undefined)) throw unavailable();
  const uid = process.getuid();
  const folder = await open(dir, constants.O_RDONLY | constants.O_DIRECTORY | constants.O_NOFOLLOW);
  try {
    const info = await folder.stat();
    if (!info.isDirectory() || (info.mode & 0o022) !== 0 || (info.uid !== 0 && info.uid !== uid)) throw unavailable();
    const stableDir = "/proc/self/fd/" + folder.fd;
    const tls = {};
    for (const [kind, name] of Object.entries(names)) tls[kind] = await readCredential(join(stableDir, name), uid);
    return tls;
  } finally {
    await folder.close();
  }
}

/** Server-only mTLS transport. No browser transport or plain-fetch fallback. */
export async function createNativeCoreTransport(env, makeFetch = createTrustedCoreFetch) {
  if (env?.CORE_TRANSPORT_ENABLED !== "1") throw unavailable();
  const tls = await loadTls(env);
  return makeFetch({ coreOrigin: env.CORE_API_ORIGIN, publicOrigin: env.CORE_PUBLIC_ORIGIN, serverAddress: env.CORE_PRIVATE_ADDRESS, tls });
}
