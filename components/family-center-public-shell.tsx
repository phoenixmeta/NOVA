import { BrandMark } from "./brand-mark";
import { PublicAccountLink } from "./public-account-link";
import { familyCenterCompass } from "@/lib/family-center-public";
import styles from "./family-center-public-shell.module.css";

type Locale = "zh" | "en";

/** Public display shell only. Private session and data providers are not mounted here. */
export function FamilyCenterPublicShell({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const t = (zh: string, english: string) => en ? english : zh;
  return (
    <div className={styles.surface} data-testid="family-center-public-shell" data-family-state="unavailable">
      <header className={styles.top}>
        <BrandMark compact href={`/${locale}`} label={t("凤启环球首页", "Phoenix Nova home")} />
        <nav aria-label={t("家庭中心导航", "Family Center navigation")} className={styles.nav}>
          <a href="#personal-insights">{t("我的洞察", "My insights")}</a>
          <a href={`/${en ? "zh" : "en"}/family-center`} hrefLang={en ? "zh-Hans" : "en"}>{en ? "中文" : "EN"}</a>
          <a href={`/${locale}`}>{t("返回官网", "Back to website")}</a>
        </nav>
      </header>
      <main className={styles.workspace}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>PHOENIX FAMILY OS™</span>
            <h1>{t("家庭中心", "Family Center")}</h1>
            <p>{t("在一个家庭中心，连接教育、身份、健康与财富的长期规划。", "One family center for long-term education, identity, health and wealth planning.")}</p>
          </div>
          <span className={styles.badge}>{t("服务接驳中", "Integration pending")}</span>
        </div>
        <section id="account-access" className={styles.panel} aria-labelledby="family-context-title">
          <span className={styles.eyebrow}>FAMILY CONTEXT</span>
          <h2 id="family-context-title">{t("统一账户与家庭授权", "Unified account & family authorization")}</h2>
          <p role="status">{t("家庭数据服务尚未启用。本页面不读取或显示任何家庭资料。", "Family data services are not enabled. This page neither reads nor displays family records.")}</p>
          <p>{t("统一账户注册及登录尚未开放；完成接驳后方可安全进入 Family OS。", "Unified account registration and sign-in are not yet available. Family OS can be accessed after the connection is approved.")}</p>
          <button className={styles.unavailableButton} type="button" disabled>{t("进入 Family OS · 暂未开放", "Enter Family OS · Not available yet")}</button>
          <div className={styles.context}>
            <label htmlFor="family-context-select">{t("当前家庭", "Selected family")}</label>
            <select id="family-context-select" disabled defaultValue="">
              <option value="">{t("等待授权服务接驳", "Awaiting authorized service integration")}</option>
            </select>
          </div>
          <div className={styles.account}><PublicAccountLink locale={locale} /></div>
        </section>
        <section id="personal-insights" className={styles.panel} aria-labelledby="personal-insights-title">
          <h2 id="personal-insights-title">{t("我的洞察", "My insights")}</h2>
          <p>{t("个人洞察需要统一账户登录；注册和登录目前尚未开放。", "Personal insights require unified account sign-in, which is not yet available.")}</p>
          <a className={styles.publicInsights} href={`/${locale}/insights`}>{t("浏览公开洞察", "Explore public insights")} ↗</a>
        </section>
        <section aria-labelledby="family-compass-title">
          <h2 className={styles.sectionTitle} id="family-compass-title">{t("四大成长方向", "Four areas of growth")}</h2>
          <div className={styles.grid}>
            {familyCenterCompass.map(item => (
              <article className={styles.card} key={item.id}>
                <span className={styles.eyebrow}>{item.id.toUpperCase()}</span>
                <h3>{en ? item.enTitle : item.zhTitle}</h3>
                <p>{en ? item.enDescription : item.zhDescription}</p>
                <span className={styles.cardStatus}>{t("待授权服务", "Authorization required")}</span>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.panel} aria-labelledby="family-services-title">
          <span className={styles.eyebrow}>AUTHORIZED SERVICES</span>
          <h2 id="family-services-title">{t("我的服务", "My services")}</h2>
          <p>{t("服务摘要、家庭成员及监护关系将在真实授权接口通过验收后提供。当前不显示示例数据或虚构服务。", "Service summaries, family members and guardianship will be available after the authorized interfaces are accepted. No example records or simulated services are shown.")}</p>
        </section>
      </main>
    </div>
  );
}
