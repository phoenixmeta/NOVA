/** Navigation-only paths. They are not indexed public content routes. */
/** @param {unknown} pathname */
export function isFamilyCenterPath(pathname) {
  return typeof pathname === "string" && /^\/(?:zh|en)\/family-center(?:\/entry)?\/?$/.test(pathname);
}
