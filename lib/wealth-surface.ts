import type { SiteLocale } from "./locale-navigation";
export function wealthEntryHref(locale: SiteLocale, standalone = false) {
  return standalone ? `/${locale}` : `/${locale}/wealth`;
}
export const MAIN_SITE_ORIGIN = "https://phoenixnova.com.cn";

export function isWealthSurface(): boolean { return false; }
