import type { NovaHallDisplayCatalog } from "@/lib/nova-hall-display-catalog";
import type { SiteLocale } from "@/lib/locale-navigation";

export function NovaHallPublishedCourses({ catalog, locale }: { catalog: NovaHallDisplayCatalog; locale: SiteLocale }) {
  if (catalog.state === "disabled") return null;
  const t = (zh: string, en: string) => locale === "zh" ? zh : en;

  return (
    <section aria-labelledby="nova-hall-catalog-heading" data-catalog-state={catalog.state}>
      <h2 id="nova-hall-catalog-heading">{t("已发布课程", "Published courses")}</h2>
      {catalog.state === "unavailable" ? (
        <p>{t("课程目录暂不可用，请稍后重试。", "The course catalog is temporarily unavailable. Please try again later.")}</p>
      ) : catalog.titles.length === 0 ? (
        <p>{t("暂无已发布课程。", "No courses are currently published.")}</p>
      ) : (
        <ul>{catalog.titles.map((title, index) => <li key={index}>{title}</li>)}</ul>
      )}
    </section>
  );
}
