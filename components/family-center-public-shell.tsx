import { BrandMark } from "./brand-mark";
import { PublicAccountLink } from "./public-account-link";
import { FamilyCenterWorkspace } from "./family-center-workspace";
import { familyCenterCompass } from "@/lib/family-center-public";
import styles from "./family-center-public-shell.module.css";

type Locale = "zh" | "en";

export function FamilyCenterPublicShell({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const t = (zh: string, english: string) => en ? english : zh;
  return (
    <div className={styles.surface} data-testid="family-center-public-shell">
      <header className={styles.top}>
        <BrandMark compact href={"/" + locale} label={t("凤启环球首页", "Phoenix Nova home")} />
        <nav aria-label={t("家庭中心导航", "Family Center navigation")} className={styles.nav}>
          <a href={"/" + (en ? "zh" : "en") + "/family-center"} hrefLang={en ? "zh-Hans" : "en"}>{en ? "中文" : "EN"}</a>
          <a href={"/" + locale}>{t("返回官网", "Back to website")}</a>
        </nav>
      </header>
      <main className={styles.workspace}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>PHOENIX FAMILY OS™</span>
            <h1>{t("家庭中心", "Family Center")}</h1>
            <p>{t("在一个家庭中心，连接教育、身份、健康与财富的长期规划。", "One family center for long-term education, identity, health and wealth planning.")}</p>
          </div>
          <span className={styles.badge}>{t("只读接驳候选", "Read-only integration candidate")}</span>
        </div>
        <FamilyCenterWorkspace locale={locale} accountEntry={<PublicAccountLink locale={locale} />} />
        <section aria-labelledby="family-compass-title">
          <h2 className={styles.sectionTitle} id="family-compass-title">{t("四大成长方向", "Four areas of growth")}</h2>
          <div className={styles.grid}>
            {familyCenterCompass.map(item => (
              <article className={styles.card} key={item.id}>
                <span className={styles.eyebrow}>{item.id.toUpperCase()}</span>
                <h3>{en ? item.enTitle : item.zhTitle}</h3>
                <p>{en ? item.enDescription : item.zhDescription}</p>
                <span className={styles.cardStatus}>{t("按独立授权开放", "Requires separate authorization")}</span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
