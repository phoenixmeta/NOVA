import { askPhoenixBrand } from "@/lib/askphoenix-brand";
import Image from "next/image";
import Link from "@/components/public-link";
import { ArrowUpRight, School, GraduationCap, BookOpen, BrainCircuit } from "lucide-react";
import { SiteHeader, SiteFooter, type Locale } from "./v5-site";
import { SIGNATURE, priceText } from "@/lib/education-product-catalog.mjs";
import styles from "./education-landing.module.css";

const Arrow = () => <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />;

export function EducationPortal({locale}: {locale: Locale}) {
  const zh = locale === "zh";
  const t = (cn:string,en:string) => zh ? cn : en;
  const path = (section:string) => `/${locale}/education/${section}`;
  const cards = [
    {id:"school", Icon:School, title:t("中小学教育","School education"), description:t("幼儿园 · 小学 · 中学 · 插班升中","Kindergarten · Primary · Secondary · School entry"), href:path("pathways")+"#education-pathways"},
    {id:"undergraduate", Icon:GraduationCap, title:t("本科升学","Undergraduate"), description:t("直录 · 副学士2+2 · 高年级入学","Direct entry · Sub-degree · Senior-year entry"), href:path("pathways")+"#education-pathways"},
    {id:"postgraduate", Icon:BookOpen, title:t("研究生升学","Postgraduate"), description:t("硕士 · 博士 · 全球规划","Master’s · Doctoral · Global planning"), href:path("postgraduate")},
    {id:"academy", Icon:BrainCircuit, title:t("学术成长","Academic growth"), description:t(`启明堂 · 真人教学 · ${askPhoenixBrand.zh}`, `NOVA HALL · Live teaching · ${askPhoenixBrand.en}`), href:path("learning-support")+"#academy"},
  ];
  return <div className={`${styles.page} ${styles.portal}`} lang={zh?"zh-CN":"en"} data-education-portal>
    <a className={styles.skipLink} href="#education-main">{t("跳至正文","Skip to content")}</a>
    <SiteHeader locale={locale} page="education" appearance="v3" />
    <main id="education-main">
      <section className={styles.hero} data-portal-section="hero" aria-labelledby="education-title">
        <Image src="/images/education-v3/education-hero.png" alt={t("国际校园成长场景示意","Illustrative international campus scene")} className={styles.heroImage} fill priority unoptimized sizes="100vw" />
        <div className={styles.heroInner}><div className={styles.heroCopy}>
          <p className={styles.eyebrow}>PHOENIX NOVA™ · EDUCATION</p>
          <h1 id="education-title">{t("不止于申请，更专注于成长。","Beyond admissions. Dedicated to growth.")}</h1>
          <p className={styles.heroSubtitle}>{t("从启蒙到升学，陪伴每一步成长。","From early learning to admissions, supporting every step of growth.")}</p>
          <p className={styles.heroBody}>{t("全球教育规划 · 真人教学 · 智能学习 · 长期陪跑","Global education planning · Live teaching · Intelligent learning · Continuing support")}</p>
          <div className={styles.actions}><a className={styles.primaryButton} href="#education-pathways">{t("探索教育服务","Explore education services")}<Arrow/></a><a className={styles.secondaryButton} href="#consultation">{t("咨询专业顾问","Speak with an adviser")}<Arrow/></a></div>
        </div></div>
        <span className={styles.imageCaption}>{t("品牌场景示意","Illustrative brand scene")}</span>
      </section>
      <section className={styles.portalSection} data-portal-section="pathways" id="education-pathways" aria-labelledby="portal-pathways-title">
        <div className={styles.container}>
          <p className={styles.eyebrow} id="education-services">EDUCATION PATHWAYS</p>
          <h2 id="portal-pathways-title">{t("每个成长阶段，都有适合的方向。","The right direction for each stage of growth.")}</h2>
          <div className={styles.portalGrid}>{cards.map(({id,Icon,title,description,href})=><Link className={styles.portalCard} key={id} id={id==="academy"?"academy":undefined} href={href} data-testid={`education-portal-${id}`}><Icon aria-hidden="true" size={25} strokeWidth={1.5}/><h3>{title}</h3><p id={id==="academy"?"askwise":undefined}>{description}</p><Arrow/></Link>)}</div>
          <nav className={styles.portalLinks} aria-label={t("详细资料","Detailed information")}>
            <Link href={path("resources")} id="hong-kong-schools">{t("香港学校及院校资料","Hong Kong school and university resources")} <Arrow/></Link>
            <Link href={path("fees")} id="education-packages">{t("升学服务与收费","Admissions services and fees")} <Arrow/></Link>
          </nav>
        </div>
      </section>
      <section className={`${styles.portalSection} ${styles.portalSignature}`} data-portal-section="signature" id="education-two-year-support" aria-labelledby="portal-support-title">
        <div className={styles.container}>
          <p className={styles.eyebrow}>PHOENIX SIGNATURE PROGRAMME</p>
          <h2 id="portal-support-title">{t("香港两年升学陪跑","Two-year Hong Kong education support")}</h2>
          <p className={styles.portalLead}>{t("本科直录、副学士升本与高年级入学，结合真人教学与长期成长支持。","Direct undergraduate entry, sub-degree progression and senior-year pathways, with live teaching and continuing support.")}</p>
          <div className={styles.portalPlans}>{Object.entries(SIGNATURE).map(([sku,plan])=><article className={`${styles.portalPlan} ${sku==="SIG-ELITE"?styles.portalElite:""}`} key={sku} data-testid={`portal-${sku}`}><h3>{sku==="SIG-FOUNDATION"?t("优才培养计划","Phoenix Foundation"):t("菁英培养计划","Phoenix Elite")}</h3><strong>{priceText(plan.amount,locale)}</strong><p>{t(`${plan.totalHours}真人教学学时 · 两年`,`${plan.totalHours} live teaching hours · two years`)}</p><Link href={path("two-year-support")+ `#${sku}`}>{t("查看计划详情","View programme details")} <Arrow/></Link></article>)}</div>
          <p className={styles.portalFine}>{t("适用资格与保障条款须经顾问复核并书面约定；院校独立决定录取。","Eligibility and protection terms require adviser review and a written agreement. Universities decide admissions independently.")}</p>
          <Link className={styles.textLink} href={path("two-year-support")}>{t("了解完整陪跑方案","Explore the complete programme")}<Arrow/></Link>
        </div>
      </section>
      <section className={`${styles.portalSection} ${styles.portalCompass}`} data-portal-section="compass" id="education-compass" aria-labelledby="portal-compass-title">
        <div className={`${styles.container} ${styles.portalCompassLayout}`}>
          <Image src="/images/education-v3/compass-champagne.png" alt={t("教育罗盘","Education Compass")} width={640} height={640} unoptimized sizes="(max-width:700px) 112px, 168px" />
          <div><p className={styles.eyebrow}>EDUCATION COMPASS</p><h2 id="portal-compass-title">{t("先看清方向，再规划成长。","Understand first. Plan for growth.")}</h2><p>{t("了解学生背景、学业需求及升学方向，探索适合的教育服务。","Explore learning needs, education goals and suitable planning options.")}</p><Link className={styles.textLink} href={path("planning")}>{t("了解教育罗盘","Explore Education Compass")}<Arrow/></Link></div>
        </div>
      </section>
      <section className={styles.portalSection} data-portal-section="contact" id="consultation" aria-labelledby="portal-contact-title">
        <div className={`${styles.container} ${styles.portalContact}`}><div><p className={styles.eyebrow}>YOUR NEXT BEGINNING</p><h2 id="portal-contact-title">{t("开启下一段成长。","Your next beginning.")}</h2><p id="family-growth">{t("专属顾问 · 个性化方案 · 家庭成长支持","Dedicated advisers · Personalised planning · Family growth support")}</p><nav className={styles.portalLinks} aria-label={t("咨询服务","Consultation services")}><Link href={path("consultation")}>{t("准备教育咨询","Prepare a consultation")}<Arrow/></Link><Link href={path("consultation")+"#education-quote-entry"} id="education-quote-entry">{t("配置参考报价","Configure an indicative quote")}<Arrow/></Link></nav></div></div>
      </section>
    </main>
    <SiteFooter locale={locale} appearance="v3" consultationPath="/education#consultation" compact />
  </div>;
}
