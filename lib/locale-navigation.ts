export type SiteLocale = "zh" | "en";
export const localeRouteMap = {
  home: "", education: "/education", identity: "/identity", health: "/health",
  wealth: "https://wealth.phoenixnova.com.cn", family: "/family-center/entry", insights: "/insights", about: "/about",
} as const;

/** Explicit URL locale is authoritative. No cookie or browser-language override. */
export function localizedHref(locale: SiteLocale, path: string): string {
  if (path.startsWith("https://") || path.startsWith("#")) return path;
  let relative = path;
  const leadingLocale = /^\/(?:zh|en)(?=\/|#|\?|$)/;
  while (leadingLocale.test(relative)) relative = relative.replace(leadingLocale, "");
  if (!relative || relative === "/") return `/${locale}`;
  if (relative.startsWith("?") || relative.startsWith("#")) return `/${locale}${relative}`;
  if (!relative.startsWith("/")) relative = `/${relative}`;
  return `/${locale}${relative}`;
}

/** Preserve the business path, query and fragment when its translation exists. */
export function resolveLocaleSwitch(path: string, target: SiteLocale): string {
  return localizedHref(target, path);
}

export function getCurrentLocale(path: string): SiteLocale | null {
  const match = path.match(/^\/(zh|en)(?:\/|#|\?|$)/);
  return match ? match[1] as SiteLocale : null;
}

/** These routes share the same document language on the server and in the browser. */
export function getDocumentLocale(pathname: string): SiteLocale | null {
  if (pathname === "/zh" || pathname === "/en") return pathname === "/zh" ? "zh" : "en";
  const match = /^\/(zh|en)\/(?:health|compass\/health|insights|about)(?:\/|$)/.exec(pathname);
  return match ? match[1] as SiteLocale : null;
}
