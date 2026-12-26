const uuid = value => typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
const exact = (value, keys) => value !== null && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const distinct = values => new Set(values).size === values.length;

/** Validate the deliberately minimal Core family-list DTO. */
export function decodeWorkspace(kind, value, { locale = "zh", familyId = null, now = Date.now() } = {}) {
  if (!["zh", "en"].includes(locale) || value?.status !== "AUTHORIZED") return null;
  if (kind === "families") {
    if (!exact(value, ["status", "families"]) || !Array.isArray(value.families) || value.families.length > 50 ||
        !value.families.every(item => exact(item, ["familyId", "label"]) && uuid(item.familyId) &&
          item.label === (locale === "zh" ? "家庭 · " : "Family · ") + item.familyId.slice(-4)) ||
        !distinct(value.families.map(item => item.familyId))) return null;
    return value;
  }
  if (kind === "summary") {
    if (!exact(value, ["status", "familyId", "summary"]) || !uuid(familyId) || value.familyId !== familyId ||
        !exact(value.summary, ["asOf", "expiresAt", "services"])) return null;
    const summary = value.summary;
    const asOf = typeof summary.asOf === "string" ? Date.parse(summary.asOf) : NaN;
    if (!Number.isFinite(asOf) || asOf > now + 5000 || now - asOf > 2000 ||
        !Number.isSafeInteger(summary.expiresAt) || summary.expiresAt <= now ||
        summary.expiresAt <= asOf || summary.expiresAt - asOf > 2000 ||
        !Array.isArray(summary.services) || summary.services.length > 40) return null;
    const ids = [];
    for (const service of summary.services) {
      if (!exact(service, ["projectId", "service", "status"]) || !uuid(service.projectId) ||
          !["EDUCATION_SERVICE", "IDENTITY_SERVICE"].includes(service.service) || service.status !== "ACTIVE") return null;
      ids.push(service.projectId);
    }
    if (!distinct(ids)) return null;
    return value;
  }
  return null;
}

export function workspaceQuery(kind, url) {
  const allowed = kind === "summary" ? ["locale", "familyId"] : kind === "families" ? ["locale"] : [];
  if (!["families", "summary"].includes(kind) || url.search.length > 256 ||
      [...url.searchParams.keys()].some(key => !allowed.includes(key) || url.searchParams.getAll(key).length !== 1)) return null;
  const locale = url.searchParams.get("locale") ?? "zh";
  const familyId = url.searchParams.get("familyId");
  if (!["zh", "en"].includes(locale) || (kind === "summary" && !uuid(familyId))) return null;
  return { locale, familyId };
}
