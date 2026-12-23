export type NovaHallDisplayCatalog =
  | { state: "disabled" }
  | { state: "unavailable" }
  | { state: "ready"; titles: readonly string[] };

const catalogUrl = "https://phoenixnova.com.cn/api/public/academy-catalog";
const maxResponseBytes = 256 * 1024;

async function readJson(response: Response): Promise<unknown> {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Catalog response has no body");

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let size = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maxResponseBytes) throw new Error("Catalog response exceeds size limit");
      text += decoder.decode(chunk.value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export async function readNovaHallDisplayCatalog(
  enabled: string | undefined,
  request: typeof fetch = fetch,
): Promise<NovaHallDisplayCatalog> {
  if (enabled !== "1") return { state: "disabled" };

  try {
    const response = await request(catalogUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(3500),
    });
    if (response.status !== 200 || response.headers.get("content-type")?.split(";", 1)[0].trim() !== "application/json") {
      await response.body?.cancel();
      return { state: "unavailable" };
    }
    const catalog = await readJson(response);
    if (!catalog || typeof catalog !== "object" || Object.keys(catalog).sort().join(",") !== "schemaVersion,titles") {
      return { state: "unavailable" };
    }
    const { schemaVersion, titles } = catalog as { schemaVersion: unknown; titles: unknown };
    if (schemaVersion !== "academy-display.v1" || !Array.isArray(titles) || titles.length > 200 ||
        titles.some(title => typeof title !== "string" || !title.trim() || title.length > 300)) {
      return { state: "unavailable" };
    }
    return { state: "ready", titles };
  } catch {
    return { state: "unavailable" };
  }
}
