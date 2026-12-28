import { askPhoenixBrand } from "@/lib/askphoenix-brand";
// Public presentation transplanted from #154 d778f380 / V9.2 archive.
// Private entries remain unavailable until their real Core grants and routes are accepted.
import type { Locale } from "./v5-site";
import { learningSteps, type EducationCopy } from "@/lib/education-content";
import styles from "./education-askwise-island.module.css";

type ProductBuilding = "hall" | "gate";

function ProductBuildingIcon({ building }: { building: ProductBuilding }) {
  return <svg className={styles.buildingIcon} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" data-building-icon={building}>
    {building === "hall" ? <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 24c7 0 9-4 11-9 3 4 8 6 14 6s11-2 14-6c2 5 4 9 11 9"/><path d="M10 24h44M14 28h36M17 28v21M26 28v21M38 28v21M47 28v21"/>
      <path d="M12 49h40M9 54h46M29 38v11M35 38v11M29 38c0-4 6-4 6 0"/><path d="M32 18v-5"/>
    </g> : null}
    {building === "gate" ? <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 20c8 0 10-4 12-9 3 4 7 6 12 6s9-2 12-6c2 5 4 9 12 9"/><path d="M11 21h42M14 26h36M17 26v25M47 26v25M12 51h40M9 56h46"/>
      <path d="M24 51V35c0-7 16-7 16 0v16M28 38h8M32 34v13"/><path d="M22 27h20"/>
    </g> : null}
  </svg>;
}

export function EducationAskwiseIsland({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (cn: string, en: string) => zh ? cn : en;
  const copy = (value: EducationCopy) => value[zh ? 0 : 1];
  return <div className={styles.page}>
      <section className={`${styles.section} ${styles.learningSection}`} id="academy" aria-labelledby="learning-title"><div className={styles.container}>
        <div className={styles.learningAtmosphere} aria-hidden="true" data-testid="askwise-island-scene" />
        <header className={styles.sectionHeading}><div><p className={styles.eyebrow}>{t(`${askPhoenixBrand.zh} · 学习空间`, `${askPhoenixBrand.en} · Learning space`)}</p><h2 id="learning-title">{t("以问启思，以思致远。", "Ask to reflect. Reflect to go further.")}</h2><p>{t(`以启开智，以明照心。启明堂与${askPhoenixBrand.zh}，陪伴学习与成长。`, `Open the mind through learning. NOVA HALL and ${askPhoenixBrand.en} support learning and growth.`)}</p></div></header>
        <div className={styles.productGrid} data-testid="askwise-product-grid">
          <article className={styles.productCard} id="academy-booking" data-testid="nova-hall-product" data-product-entry="nova-hall">
            <ProductBuildingIcon building="hall" />
            <h3 id="academy-title">启明堂</h3><p className={styles.productNameEn} data-product-name-en>NOVA HALL</p><p className={styles.productKeywords} data-product-keywords>{t("课程 · 导师 · 教学 · 成长", "Courses · Mentors · Teaching · Growth")}</p>
            <p className={styles.entryState}>{t("启明堂在线学习暂未开放。可先查看课程及导师服务。", "Online learning in Nova Hall is not open yet. Browse courses and mentors.")}</p>
            <a className={styles.entryButton} href={`/${locale}/education/nova-hall`} data-testid="nova-hall-public-link">{t("查看启明堂课程 →", "Explore Nova Hall courses →")}</a>
            <button className={styles.entryButton} type="button" disabled data-testid="nova-hall-login-disabled" data-product-entry-button>{t("进入启明堂 →", "Enter Nova Hall →")}</button>
          </article>
          <article className={styles.productCard} id="askwise" data-testid="askwise-product" data-product-entry="askwise">
            <ProductBuildingIcon building="gate" />
            <h3 id="askwise-title">{t(askPhoenixBrand.zh, "Learning support")}</h3><p className={styles.productNameEn} data-product-name-en lang="en">{askPhoenixBrand.en}</p>
            <p className={styles.productKeywords} data-product-keywords>{t("提问 · 思考 · 反思 · 探索", "Ask · Think · Reflect · Explore")}</p>
            <details className={styles.learningStepsMore} data-testid="askwise-learning-flow"><summary>{t(`查看${askPhoenixBrand.zh}学习流程`, `See the ${askPhoenixBrand.en} learning flow`)}</summary><ol className={styles.learningSteps}>{learningSteps.map(step => <li key={step[1]} data-testid="learning-step">{copy(step)}</li>)}</ol></details>
            <p className={styles.entryState}>{t(`${askPhoenixBrand.zh}在线学习空间暂未开放。您可先了解学习流程。`, `The ${askPhoenixBrand.en} learning space is not open yet. Explore the learning process in the meantime.`)}</p>
            <button className={styles.entryButton} type="button" disabled data-testid="askwise-entry-disabled" data-product-entry-button>{t(`进入${askPhoenixBrand.zh} →`, `Enter ${askPhoenixBrand.en} →`)}</button>
          </article>
        </div>
      </div></section>
  </div>;
}
