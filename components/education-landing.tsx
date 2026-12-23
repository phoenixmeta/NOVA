import Image from "next/image";
import Link from "@/components/public-link";
import { ArrowUpRight, BookOpen, Globe2, UsersRound, Gem, TrendingUp, Route, GraduationCap, Landmark, Building2, School, BrainCircuit, CalendarDays, ShieldCheck, Layers, Check, LockKeyhole } from "lucide-react";
import { SiteHeader, SiteFooter, type Locale } from "./v5-site";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { EducationConsultation } from "./education-consultation";
import { EducationAskwiseIsland } from "./education-askwise-island";
import { EducationQuoteEntry } from "./education-quote-entry";
import { educationServices, educationValues, compassPresentation, learningSteps, type EducationCopy } from "@/lib/education-content";
import { educationUniversityProfiles } from "@/lib/education-university-profiles";
import { UGC_FUNDED_INSTITUTIONS } from "@/lib/education-knowledge";
import styles from "./education-landing.module.css";
import { SIGNATURE, priceText } from "@/lib/education-product-catalog.mjs";

const schoolCards = [
  { id: "ugc", cn: "香港八大", en: "Eight UGC-funded universities", cnBody: "浏览香港八大双语档案与官方招生入口。", enBody: "Browse bilingual profiles and official admissions links for the eight UGC-funded universities.", href: "hong-kong-universities", icon: Landmark },
  { id: "other", cn: "香港其他专上院校", en: "Other Hong Kong institutions", cnBody: "院校类别与课程认可各有不同；请在教育局官方专上教育资料中逐项核对。", enBody: "Institution types and programme recognition vary. Check each entry in the Education Bureau’s official post-secondary information.", href: "https://www.edb.gov.hk/en/edu-system/postsecondary/index.html", icon: Building2 },
  { id: "schools", cn: "香港名校与中小学", en: "Hong Kong schools", cnBody: "按教育阶段、地区及来源已核实字段检索；本站不自行生成名校排名。", enBody: "Search by stage, district and source-verified fields; this site does not create school rankings.", href: "schools", icon: School },
  { id: "international", cn: "香港国际学校", en: "Hong Kong international schools", cnBody: "进入学校检索，选择「国际课程」标签；具体课程与学位须向校方确认。", enBody: "Choose the international curriculum filter in school search; confirm programmes and places with each school.", href: "schools?curriculum=international", icon: BookOpen },
] as const;

const icons = { globe: Globe2, book: BookOpen, users: UsersRound, gem: Gem, growth: TrendingUp };
const Arrow = () => <ArrowUpRight aria-hidden="true" size={17} />;
type EducationStage = { href: string; cn: string; en: string; cnBody: string; enBody: string; cnAction: string; enAction: string; price?: EducationCopy; tone?: "featured" | "signature" };
const educationStages: readonly EducationStage[] = [
  { href: "education/kindergarten", cn: "幼儿园教育规划", en: "Kindergarten planning", cnBody: "香港幼儿园 · 国际幼儿园 · 启蒙教育", enBody: "Hong Kong and international kindergartens · Early learning", cnAction: "个性化咨询", enAction: "Individual guidance" },
  { href: "education/primary-schools", cn: "小学入学与插班", en: "Primary entry & transfer", cnBody: "香港小一入学 · 直资私立 · 国际学校", enBody: "Primary One · DSS/private · International schools", cnAction: "个性化咨询", enAction: "Individual guidance" },
  { href: "education/secondary-schools", cn: "中学入学与插班", en: "Secondary entry & transfer", cnBody: "香港中学 · 国际学校 · DSE／IB／A-Level", enBody: "Hong Kong and international schools · DSE/IB/A-Level", cnAction: "个性化申请方案", enAction: "Tailored applications" },
  { href: "#education-package-gaokao-hk-undergraduate", cn: "本科多元升学", en: "Undergraduate pathways", cnBody: "香港 · 澳门 · 内地综评 · 全球本科", enBody: "Hong Kong · Macao · Mainland comprehensive evaluation · Global admissions", cnAction: "查看本科收费套餐", enAction: "View undergraduate packages", price: ["¥38,000 起", "From RMB 38,000"], tone: "featured" },
  { href: "education/subdegrees", cn: "副学士及高等文凭", en: "Sub-degree pathways", cnBody: "香港副学士 · 高等文凭 · 本科衔接", enBody: "Associate degrees · Higher diplomas · Degree progression", cnAction: "专项升学规划", enAction: "Pathway guidance" },
  { href: "#education-package-masters-launch", cn: "硕士升学计划", en: "Master’s admissions", cnBody: "常规申请 · 名校冲刺 · 分级风险共担", enBody: "Standard applications · Selective universities · Tiered refund protection", cnAction: "查看硕士收费套餐", enAction: "View master’s packages", price: ["¥19,800 起", "From RMB 19,800"], tone: "featured" },
  { href: "#education-package-research", cn: "博士及高阶学术规划", en: "Doctoral & advanced academic planning", cnBody: "PhD · DBA · 研究方向 · 学术发展", enBody: "PhD · DBA · Research interests · Academic development", cnAction: "专项定制服务", enAction: "Individual specialist guidance" },
  { href: "#education-package-tailored", cn: "名校定制服务", en: "Bespoke selective admissions", cnBody: "本科及硕士 · 特殊招生路径 · 复杂背景", enBody: "Undergraduate & master’s · Recognised alternative routes · Complex profiles", cnAction: "一人一策 · 专属顾问", enAction: "Individual strategy & dedicated adviser", price: ["¥100,000 起", "From RMB 100,000"], tone: "signature" },
];
const educationPricingPackages = [
  {
    id: "primary",
    name: ["香港小学入学／插班标准套餐", "Hong Kong Primary School · Standard"],
    price: ["评估后书面报价", "Written quote after assessment"],
    description: ["适合拟赴港读小一或申请小学插班的家庭；按子女资格、学校类别和年级规划。", "For families considering Primary One entry or a transfer; eligibility, school type and year level are reviewed first."],
    features: [
      ["资格、校网及学校类别评估", "Eligibility, school-net and school-type review"],
      ["选校比较；按适用机制指导申请", "School comparison; application guidance follows each applicable route"],
      ["官津小一派位按教育局制度办理；直资／私立申请按校方规定", "Government/aided Primary One allocation follows EDB rules; DSS/private applications follow individual schools"],
    ],
  },
  {
    id: "research",
    name: ["博士 PhD／DBA 进阶规划", "PhD / DBA · Research Pathways"],
    price: ["评估后书面报价", "Written quote after assessment"],
    description: ["按照研究方向、申请类型及实际交付范围确定服务。", "Fees are tailored to research interests, programme type and deliverables."],
    features: [
      ["研究定位、学术背景与申请路径评估", "Research positioning, academic profile and admissions review"],
      ["导师沟通和材料支持按合同范围执行", "Supervisor outreach and materials support as contracted"],
    ],
  },
] as const;
export const EDUCATION_DETAIL_TITLES = {
  pathways: ["全龄段教育与升学路径", "Education pathways for every stage"],
  fees: ["升学服务与参考收费", "Admissions services and indicative fees"],
  "two-year-support": ["香港本科两年升学陪跑", "Two-year Hong Kong undergraduate support"],
  planning: ["教育罗盘", "Education Compass"],
  "learning-support": ["启明堂与智能学习", "NOVA HALL and learning support"],
  resources: ["香港学校及院校资料", "Hong Kong school and university resources"],
  consultation: ["教育咨询与参考报价", "Education consultation and indicative quote"],
  guide: ["完整教育服务指南", "Complete education service guide"],
} as const;
export type EducationDetailView = keyof typeof EDUCATION_DETAIL_TITLES;
export function isEducationDetailView(value: string): value is EducationDetailView {
  return Object.hasOwn(EDUCATION_DETAIL_TITLES, value);
}
export function EducationLanding({ locale, initialSignature = "", view = "guide" }: { locale: Locale; initialSignature?: keyof typeof SIGNATURE | ""; view?: EducationDetailView }) {
  const zh = locale === "zh";
  const t = (cn: string, en: string) => zh ? cn : en;
  const copy = (value: EducationCopy) => value[zh ? 0 : 1];
  const schoolPath = (path: string) => `/${locale}/education/${path}`;
  const show = (part: EducationDetailView) => view === "guide" || view === part;
  const sectionHref = (anchor: string) => {
    const part = anchor.startsWith("#education-package") || anchor === "#education-application-fees" || anchor === "#education-masters-pricing" ? "fees"
      : anchor === "#education-compass" ? "planning"
      : anchor === "#education-two-year-support" ? "two-year-support"
      : ["#academy", "#askwise", "#family-growth", "#academy-booking"].includes(anchor) ? "learning-support"
      : ["#consultation", "#education-quote-entry"].includes(anchor) ? "consultation"
      : anchor === "#hong-kong-schools" ? "resources" : "pathways";
    return view === "guide" || view === part ? anchor : schoolPath(part) + anchor;
  };
  const universities = educationUniversityProfiles.filter(profile => UGC_FUNDED_INSTITUTIONS.some(item => item.entityId === profile.entityId));
  return <div className={styles.page} lang={zh ? "zh-CN" : "en"} data-education-landing data-education-detail={view}>
    <a className={styles.skipLink} href="#education-main">{t("跳至正文", "Skip to content")}</a>
    <SiteHeader locale={locale} page="education" appearance="v3" localePath={`/education/${view}`} />
    <main id="education-main">
      {view !== "guide" && <header className={styles.detailIntro}><div className={styles.container}>
        <nav aria-label={t("当前位置", "Breadcrumb")}><Link href={`/${locale}/education`}>{t("凤启教育", "Phoenix Education")}</Link> <span aria-hidden="true">/</span> {copy(EDUCATION_DETAIL_TITLES[view])}</nav>
        <p className={styles.eyebrow}>PHOENIX NOVA™ · EDUCATION</p>
        <h1>{copy(EDUCATION_DETAIL_TITLES[view])}</h1>
      </div></header>}
      {show("guide") && <section className={styles.hero} aria-labelledby="education-title">
        <Image src="/images/education-v3/education-hero.png" alt={t("国际校园中带着书本探索未来的学生示意场景", "An illustrative student exploring an international campus with her books")} className={styles.heroImage} fill priority unoptimized sizes="100vw" />
        <div className={styles.heroInner}><div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{t("PHOENIX NOVA™ · 教育规划", "EDUCATION")}</p>
          <p className={styles.columnLabel}>{t("全球教育规划", "GLOBAL EDUCATION PLANNING")}</p>
          <h1 id="education-title">{t("全球教育规划", "Global Education Planning")}</h1>
          <p className={styles.heroSubtitle}>{t("不止于申请，更专注于成长。", "Beyond admissions. Dedicated to growth.")}</p>
          <p className={styles.heroBody}>{t("从启蒙到升学，陪伴每一步成长。教育罗盘连接幼儿园、小学、中学、K12、CAT4、升中、DSE、IB、A-Level、副学士、高年级入学、本科与硕士规划；结合真人教学、学术提升与长期陪跑。", "From early learning to admissions, support every step of growth. Education Compass connects kindergarten, primary and secondary school, K12, CAT4, school transitions, DSE, IB, A-Level, associate degrees, senior-year entry, undergraduate and master’s planning with live teaching, academic development and long-term support.")}</p>
          <div className={styles.actions}><Button asChild className={styles.primaryButton}><a href={sectionHref("#education-packages")}>{t("本科 ¥38,000 起 · 硕士 ¥19,800 起 · 查看套餐", "Undergraduate from RMB 38,000 · master's from RMB 19,800 · View packages")}<Arrow /></a></Button><Button asChild variant="outline" className={styles.secondaryButton}><Link href={`/${locale}/education/schools`}>{t("浏览学校与课程", "Browse schools and curricula")}<Arrow /></Link></Button><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#consultation")}>{t("预约专业顾问", "Prepare an advisor consultation")}<Arrow /></a></Button></div>
        </div></div>
        <span className={styles.imageCaption}>{t("品牌场景示意 · 非真实学生或院校合作案例", "Illustrative scene · Not a student case or institutional partnership")}</span>
      </section>}

      {show("resources") && <section className={`${styles.section} ${styles.schoolSection}`} id="hong-kong-schools" aria-labelledby="schools-title"><div className={styles.container}>
        <header className={styles.sectionHeading}><div><p className={styles.eyebrow}>{t("香港学校资源", "HONG KONG EDUCATION RESOURCES")}</p><h2 id="schools-title">{t("从香港出发，获得更优质的教育资源。", "Start in Hong Kong and connect with quality education resources.")}</h2><p>{t("汇聚香港优质学校与教育网络，提供升学信息、学校申请与成长支持。院校事实以官方来源核实。", "Explore Hong Kong schools and education resources, with admissions information and planning support. Institution facts are checked against official sources.")}</p></div></header>
        <form className={styles.educationSearch} method="get" action={`/${locale}/education/schools`} data-testid="education-home-search">
          <label>{t("搜索香港学校", "Search Hong Kong schools")}<input name="q" type="search" maxLength={120} placeholder={t("输入学校名称", "Enter a school name")} /></label>
          <label>{t("教育阶段", "Stage")}<select name="stage" defaultValue=""><option value="">{t("所有阶段", "All stages")}</option><option value="kindergarten">{t("幼儿园", "Kindergarten")}</option><option value="primary-schools">{t("小学", "Primary")}</option><option value="secondary-schools">{t("中学", "Secondary")}</option></select></label>
          <Button type="submit" className={styles.searchButton}>{t("搜索学校", "Search schools")}</Button>
        </form>
        <div className={styles.schoolGrid}>{schoolCards.map((card) => { const Icon = card.icon; return <article key={card.id} className={`${styles.schoolCard} ${styles[`schoolCard_${card.id}`]}`} data-testid={`school-resource-${card.id}`}>
          <div className={styles.schoolCardMark}><Icon size={25} strokeWidth={1.35} aria-hidden="true" /></div><div className={styles.schoolCardCopy}><h3>{t(card.cn, card.en)}</h3><p>{t(card.cnBody, card.enBody)}</p>
            {card.id === "ugc" && <ul className={styles.universityList}>{universities.map(profile => <li key={profile.slug}><Link href={schoolPath(`universities/${profile.slug}`)}>{profile.names[locale]}</Link></li>)}</ul>}
            <div className={styles.resourceLinks}>{card.id === "other" ? <a className={styles.textLink} href={card.href} target="_blank" rel="noopener noreferrer">{t("查看教育局官方资料","View official EDB information")} ↗</a> : <Link className={styles.textLink} href={schoolPath(card.href)}>{t(card.id === "schools" || card.id === "international" ? "检索学校资料" : "查看院校资料", card.id === "schools" || card.id === "international" ? "Search school records" : "View institution information")} ↗</Link>}</div>
          </div></article>; })}</div>
      </div></section>}

      {show("pathways") && <section className={styles.stageSection} id="education-pathways" aria-labelledby="pathways-title"><div className={styles.container}>
        <header className={styles.stageHeader}><div><p className={styles.eyebrow}>{t("教育成长路径与专业服务", "EDUCATION PATHWAYS & SERVICES")}</p><h2 id="pathways-title">{t("每一个成长阶段，都有适合的教育方案。", "Education pathways for every stage of growth.")}</h2><p className={styles.small}>{t("从启蒙教育到全球升学，专业规划，透明收费。已确认套餐以人民币计价。", "From early learning to global admissions: professional planning and transparent fees. Published package prices are in RMB.")}</p></div></header>
        <div className={styles.stageGrid}>{educationStages.map((stage, index) => {
          const className = [styles.stageCard, stage.tone === "featured" ? styles.stageFeatured : stage.tone === "signature" ? styles.stageSignature : ""].filter(Boolean).join(" ");
          const content = <><span className={styles.stageNumber}>0{index + 1}</span><h3>{t(stage.cn, stage.en)}</h3><p>{t(stage.cnBody, stage.enBody)}</p><div className={styles.stageCardBottom}>{stage.price && <strong className={styles.stagePrice}>{copy(stage.price)}</strong>}<span className={styles.stageCardAction}>{t(stage.cnAction, stage.enAction)}<Arrow /></span></div></>;
          return stage.href.startsWith("#") ? <a key={stage.href} className={className} data-testid="education-stage-card" href={sectionHref(stage.href)}>{content}</a> : <Link key={stage.href} className={className} data-testid="education-stage-card" href={`/${locale}/${stage.href}`}>{content}</Link>;
        })}</div>
        <div className={`${styles.actions} ${styles.stageActions}`}><Button type="button" disabled className={styles.primaryButton} aria-describedby="education-assessment-status">{t("开始教育规划评估", "Start Education Assessment")}<Arrow /></Button><Button asChild variant="outline" className={styles.secondaryButton}><Link href={`/${locale}/education/schools`}>{t("浏览学校方向", "Browse school pathways")}<Arrow /></Link></Button><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#consultation")}>{t("准备本地教育咨询", "Prepare a local consultation")}<Arrow /></a></Button></div>
        <p id="education-assessment-status" className={styles.small}>{t("正式教育评估入口尚未开放。您可以浏览教育方向或直接准备咨询，无需先完成评估。", "The official education assessment entry is not open yet. Browse education pathways or prepare a consultation directly without completing an assessment first.")}</p>
      </div></section>}

      {show("pathways") && <section className={styles.valuesSection} aria-labelledby="values-title"><div className={styles.container}><h2 id="values-title" className={styles.srOnly}>{t("让教育规划与成长同行。", "Planning that grows with the learner.")}</h2><div className={styles.values}>{educationValues.map(value => { const Icon = icons[value.icon]; return <article key={value.icon} data-testid="education-value"><Icon aria-hidden="true" strokeWidth={1.2} /><div><h3>{copy(value.title)}</h3><p>{copy(value.body)}</p></div></article>; })}</div></div></section>}

      {show("pathways") && <section className={styles.section} id="education-services" aria-labelledby="services-title"><div className={styles.container}>
        <header className={styles.sectionHeading}><div><p className={styles.eyebrow}>{t("全球教育专业服务", "OUR EDUCATION SERVICES")}</p><h2 id="services-title">{t("一站式全球教育规划服务", "Connected global education planning")}</h2><p>{t("从启蒙到升学，从学业到未来发展，为每个家庭提供全周期教育支持。", "From early learning to admissions and future development, support shaped around each family’s education journey.")}</p></div><a className={styles.textLink} href={sectionHref("#education-compass")}>{t("先看清方向", "Find your direction")}<Arrow /></a></header>
        <div className={styles.serviceGrid}>{educationServices.map((service, index) => <Card key={service.id} className={styles.serviceCard} data-testid="education-service"><div className={styles.serviceImage}><Image src={service.image} alt={copy(service.alt)} fill unoptimized sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" /></div><CardContent className={styles.serviceContent}><span className={styles.number}>0{index + 1}</span><h3>{copy(service.title)}</h3><p>{copy(service.body)}</p><details><summary>{t("了解更多", "Learn more")}<Arrow /></summary><div><p>{copy(service.detail)}</p><a href={sectionHref("#consultation")}>{t("准备教育咨询", "Prepare a consultation")} ↗</a></div></details></CardContent></Card>)}</div>
        <p className={styles.small}>{t("实际服务以约定范围为准，不承诺学校录取、考试成绩或升学结果。", "Actual services depend on agreed scope. Admission, examination scores and education outcomes are not guaranteed.")}</p>
      </div></section>}

      {show("two-year-support") && <section className={`${styles.section} ${styles.pricingSection}`} id="education-two-year-support" aria-labelledby="two-year-title"><div className={styles.container}>
        <header className={styles.pricingIntro}><p className={styles.eyebrow}>{t("本科旗舰 · 两年成长陪跑", "FLAGSHIP · TWO-YEAR UNDERGRADUATE SUPPORT")}</p><h2 id="two-year-title">{t("从入学衔接到下一次升学，持续同行。", "From academic transition to the next admission, grow with continuity.")}</h2><p>{t("来港求学及已在港就读的学生均可按学段开启定制陪跑。副学士／高级文凭2+2、本科直录，以及八大以外院校学生申请城大、理大等高年级入学，先评估身份、本地／非本地生资格、学历、课程、GPA、学分及院校专业规则。香港身份证不自动等于本地生资格。", "Students planning to study in Hong Kong or already studying there can explore tailored support by stage. Associate degree/higher diploma 2+2, direct undergraduate entry and senior-year applications to institutions such as CityU or PolyU from outside the eight universities require individual assessment of identity, local/non-local eligibility, qualifications, curriculum, GPA, credits and programme rules. A Hong Kong identity card does not automatically establish local-student status.")}</p></header>
        <div className={styles.gaokaoChoices}>{Object.entries(SIGNATURE).map(([sku,plan])=><article className={styles.gaokaoPlan} key={sku} id={sku} data-testid={sku}><p className={styles.gaokaoLabel}>{t("两年真人教学与升学陪跑", "TWO YEARS OF LIVE TEACHING AND ADMISSIONS SUPPORT")}</p><h3>{sku==="SIG-FOUNDATION"?t("优才培养计划","Phoenix Foundation"):t("菁英培养计划","Phoenix Elite")}</h3><p>{t(plan.cn,plan.en)}</p><p className={styles.pricingPrice}>{priceText(plan.amount,locale)}</p><p className={styles.gaokaoCount}>{t(`${plan.offlineHours}线下 + ${plan.onlineHours}线上 = ${plan.totalHours}真人教学学时`,`${plan.offlineHours} in-person + ${plan.onlineHours} online = ${plan.totalHours} live teaching hours`)}</p><a className={styles.pricingAction} href={`/${locale}/education/consultation?signature=${sku}#education-quote-entry`} data-testid={`signature-select-${sku}`}>{t("选配此计划 · 参考报价", "Select this plan · Indicative quote")}<Arrow /></a><a className={styles.textLink} href={sectionHref("#consultation")}>{t("咨询适用资格", "Enquire about eligibility")}<Arrow /></a></article>)}</div>
        <p>{t("专属顾问、英语与专业课小班、作业／项目／考试指导、GPA管理、学业风险预警、阶段报告、升学申请及家校协同。", "Dedicated adviser, English and small-group subject teaching, assignment/project/exam guidance, GPA management, academic risk alerts, progress reports, admissions support and family–school coordination.")}</p>
        <p>{t("K12及其他学段可定制阶段陪跑，启明堂课程经评估后书面报价，不适用上述本科旗舰固定价格。额外学时待报价；AI 使用不扣真人教学学时。", "K12 and other stages can receive tailored support; NOVA HALL courses are quoted in writing after assessment. The undergraduate flagship prices do not apply. Extra hours require a quote; AI use does not consume live teaching hours.")}</p>
        <div className={styles.actions}><Button asChild className={styles.primaryButton}><a href={sectionHref("#education-quote-entry")} data-testid="signature-quote-entry">{t("配置两年陪跑参考报价","Configure a two-year support quote")}<Arrow /></a></Button><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#consultation")}>{t("预约专业顾问","Prepare an adviser consultation")}<Arrow /></a></Button></div>
        <p className={styles.small}>{t("上述两档不同于¥38,000起的常规本科申请服务。保障目标的适用资格、院校范围、退款及补救责任须书面合同确认；大学独立决定录取，不承诺无条件转学或录取。", "These two plans are distinct from standard undergraduate applications from RMB 38,000. Eligibility, covered institutions, refunds and remedies must be agreed in writing; universities independently decide admissions, with no unconditional transfer or admission promise.")}</p>
        <p className={styles.small}>{t("我的灵境 MY REALM（学生个人成长工作台）、问思洲 ASKWISE LAND（学习空间）、启明堂 NOVA HALL、问思门 ASKWISE、鳌鱼 AOYU 与凤启家序 Family OS 按实际功能及授权衔接，未验收入口不视为已开通。", "MY REALM (student growth workspace), ASKWISE LAND (learning space), NOVA HALL, ASKWISE, AOYU and Family OS connect according to actual enabled features and authorisation; unaccepted entry points are not open.")}</p>
      </div></section>}

      {show("fees") && <section className={`${styles.section} ${styles.pricingSection}`} id="education-packages" aria-labelledby="education-packages-title"><div className={styles.container}>
        <header className={styles.pricingIntro}>
          <p className={styles.eyebrow}>{t("透明服务收费", "TRANSPARENT SERVICE PRICING")}</p>
          <h2 id="education-packages-title">{t("升学服务套餐与参考价格", "Education service packages & reference fees")}</h2>
          <p>{t("先了解不同服务层级，再根据学业背景、目标院校与实际需求确定方案。统一标准价格对应不同阶段的服务范围，具体以书面方案为准。价格以人民币计。", "Compare service levels first, then select a suitable proposal based on your background, university goals and actual needs. All amounts are in CNY (RMB).")}</p>
        </header>
        <details className={styles.pricingDisclosure} data-testid="undergraduate-pricing-disclosure"><summary><span>{t("本科多元升学 · 模块化收费", "Undergraduate pathways · Modular fees")}</span><strong>{t("¥38,000 起", "From RMB 38,000")}</strong></summary>
        <section className={styles.gaokaoSection} aria-labelledby="gaokao-pricing-title" data-testid="gaokao-pricing">
          <div className={styles.gaokaoHero} id="education-package-gaokao-hk-undergraduate" data-testid="education-pricing-package">
            <div><p className={styles.gaokaoKicker}>{t("2027 本科多元升学 · 全国统一收费", "2027 undergraduate pathways · Nationwide standard fees")}</p>
              <h3 id="gaokao-pricing-title">{t("高考之后，不止一条升学路。", "More than one path after Gaokao.")}</h3>
              <p>{t("香港或其他单一地区申请 · 每地区4所院校", "Hong Kong or another single-region application · 4 institutions per region")}</p>
              <a className={styles.gaokaoHeroAction} href={sectionHref("#consultation")}>{t("了解香港升学方案", "Explore Hong Kong admissions")}<Arrow /></a>
            </div>
            <div className={styles.gaokaoHeroPrice}><span>{t("人民币服务费", "Service fee in RMB")}</span><strong>{t("¥38,000", "RMB 38,000")}</strong><span>{t("起 · 单一地区4所院校", "From · 4 institutions in one region")}</span></div>
          </div>
          <div className={styles.gaokaoChoices}>
            <article className={styles.gaokaoPlan} id="education-package-gaokao-dual" data-testid="gaokao-plan-b">
              <p className={styles.gaokaoLabel}>{t("PLAN B · 标准方案", "PLAN B · STANDARD")}</p>
              <h3>{t("单一地区＋内地综评", "One region + mainland evaluation")}</h3><p className={styles.pricingPrice}>{t("¥53,000", "RMB 53,000")}</p>
              <p className={styles.gaokaoCount}>{t("6所院校", "6 institutions")}</p>
              <ul className={styles.pricingFeatures}><li><Check size={16} aria-hidden="true" />{t("香港本科4所", "4 Hong Kong institutions")}</li><li><Check size={16} aria-hidden="true" />{t("内地综合评价招生2所", "2 mainland comprehensive-evaluation institutions")}</li></ul>
              <p>{t("兼顾香港与内地升学机会。", "Combine Hong Kong and mainland admissions pathways.")}</p>
              <a className={styles.pricingAction} href={sectionHref("#consultation")}>{t("了解双轨方案", "Explore dual pathways")}<Arrow /></a>
            </article>
            <article className={`${styles.gaokaoPlan} ${styles.gaokaoRecommended}`} id="education-package-gaokao-gba" data-testid="gaokao-plan-c">
              <p className={styles.gaokaoLabel}>{t("PLAN C · 重点推荐", "PLAN C · RECOMMENDED")}</p>
              <h3>{t("港澳＋内地综评", "Hong Kong, Macao + mainland evaluation")}</h3><p className={styles.pricingPrice}>{t("¥58,000", "RMB 58,000")}</p>
              <p className={styles.gaokaoCount}>{t("10所院校", "10 institutions")}</p>
              <ul className={styles.pricingFeatures}><li><Check size={16} aria-hidden="true" />{t("香港本科4所", "4 Hong Kong institutions")}</li><li><Check size={16} aria-hidden="true" />{t("澳门本科4所", "4 Macao institutions")}</li><li><Check size={16} aria-hidden="true" />{t("内地综合评价招生2所", "2 mainland comprehensive-evaluation institutions")}</li></ul>
              <p>{t("港澳与内地三轨并行。", "Three pathways across Hong Kong, Macao and mainland China.")}</p>
              <a className={styles.pricingAction} href={sectionHref("#consultation")}>{t("了解港澳菁英方案", "Explore the Elite plan")}<Arrow /></a>
            </article>
          </div>
          <article className={styles.gaokaoReference} id="education-package-gaokao-global" data-testid="gaokao-plan-d">
            <div><p className={styles.gaokaoLabel}>{t("本科 · 国际申请组合", "UNDERGRADUATE · INTERNATIONAL PACKAGE")}</p><h3>{t("全球菁英计划", "Global Elite")}</h3><p>{t("16所院校：香港4所、澳门4所、英国／美国／澳大利亚任选两国，每国4所；不含内地综评。", "16 institutions: 4 Hong Kong, 4 Macao, plus 4 each in any two of the UK, US and Australia; no mainland comprehensive evaluation.")}</p></div>
            <div className={styles.gaokaoReferencePrice}><span>{t("四个地区组合服务费", "Four-region package fee")}</span><strong>{t("¥53,000", "RMB 53,000")}</strong></div>
          </article>
          <a className={styles.textLink} href={sectionHref("#education-package-tailored")}>{t("本科名校定制及特殊招生路径 · ¥100,000起", "Undergraduate bespoke and alternative admissions routes · From RMB 100,000")}<Arrow /></a>
          <p className={styles.small}>{t("单一地区基础服务费为¥38,000，每增加一个地区（增加4所院校）加¥5,000；内地综合评价专项加¥15,000。服务包括升学定位、材料及文书指导、申请进度、面试及择校指导；按适用情况提供签证与入学指导。具体专业数量与服务范围以书面合同为准。内地综评及各境外院校须先核对报考资格、申请时间及官方招生规则；不保证录取。", "The base fee is RMB 38,000 for one region, plus RMB 5,000 for each additional region (four more institutions), and RMB 15,000 for mainland comprehensive evaluation. Services include admissions planning, document and essay guidance, application tracking, interview and offer selection guidance, plus visa and enrolment guidance where applicable. Programme limits and deliverables are defined in writing. Eligibility, deadlines and official admissions rules must be checked. Admission is not guaranteed.")}</p>
          <Link prefetch={false} className={styles.textLink} href={`/${locale}/education/hong-kong-universities`}>{t("浏览香港高校资料", "Browse Hong Kong universities")}<Arrow /></Link>
        </section></details>
        <details className={styles.pricingDisclosure} data-testid="masters-pricing-disclosure"><summary><span>{t("硕士升学 · 完整套餐与风险共担", "Master’s admissions · Full packages & refund protection")}</span><strong>{t("¥19,800 起", "From RMB 19,800")}</strong></summary>
        <section className={styles.gaokaoSection} id="education-masters-pricing" aria-labelledby="masters-pricing-title" data-testid="masters-pricing">
          <div className={styles.gaokaoHero} id="education-package-masters-launch" data-testid="masters-plan-a">
            <div><p className={styles.gaokaoKicker}>{t("2027 硕士升学 · 全国统一收费", "2027 master's admissions · Nationwide standard fees")}</p>
              <h3 id="masters-pricing-title">{t("硕士启航计划", "Master's Launch")}</h3>
              <p>{t("本科双证 · 常规硕士申请 · 最多4所院校、8个专业申请项目", "Standard master's applications for eligible degree holders · up to 4 institutions and 8 programme applications")}</p>
              <div className={styles.mastersRefund} data-testid="masters-refund-a"><span>{t("未获合同约定录取，扣除8,000元服务费", "If no contract-agreed admission is obtained, RMB 8,000 is retained")}</span><b>{t("退还 ¥11,800", "Refund RMB 11,800")}</b></div>
              <a className={styles.gaokaoHeroAction} href={sectionHref("#consultation")}>{t("了解硕士申请方案", "Explore master's applications")}<Arrow /></a>
            </div>
            <div className={styles.gaokaoHeroPrice}><span>{t("人民币服务费", "Service fee in RMB")}</span><strong>{t("¥19,800", "RMB 19,800")}</strong><span>{t("4所院校 · 8个专业以内", "Up to 4 institutions · 8 programmes")}</span></div>
          </div>
          <div className={styles.gaokaoChoices}>
            <article className={`${styles.gaokaoPlan} ${styles.gaokaoRecommended}`} id="education-package-masters-standard" data-testid="masters-plan-b">
              <p className={styles.gaokaoLabel}>{t("PLAN B · 重点推荐", "PLAN B · RECOMMENDED")}</p>
              <h3>{t("硕士优才计划", "Master's Premium")}</h3><p className={styles.pricingPrice}>{t("¥39,800", "RMB 39,800")}</p>
              <p className={styles.gaokaoCount}>{t("最多6所院校、12个专业申请项目", "Up to 6 institutions and 12 programme applications")}</p>
              <ul className={styles.pricingFeatures}>{[["个性化院校与专业定位", "Tailored institution and programme shortlist"], ["多院校组合申请及定制文书", "Multi-institution applications and tailored documents"], ["专项面试指导与全程申请跟进", "Focused interview guidance and application tracking"], ["录取分析及入学指导", "Offer analysis and enrolment guidance"]].map(([cn,en])=><li key={en}><Check size={16} aria-hidden="true" />{t(cn,en)}</li>)}</ul>
              <div className={styles.mastersRefund} data-testid="masters-refund-b"><span>{t("未获合同约定录取，仅扣除3,000元服务费", "If no contract-agreed admission is obtained, only RMB 3,000 is retained")}</span><b>{t("退还 ¥36,800", "Refund RMB 36,800")}</b></div>
              <a className={styles.pricingAction} href={sectionHref("#consultation")}>{t("了解优才方案", "Explore the Premium plan")}<Arrow /></a>
            </article>
            <article className={styles.gaokaoPlan} id="education-package-masters-vip" data-testid="masters-plan-c">
              <p className={styles.gaokaoLabel}>{t("PLAN C · 高端进阶", "PLAN C · ELITE")}</p>
              <h3>{t("硕士菁英计划", "Master's Elite")}</h3><p className={styles.pricingPrice}>{t("¥80,000", "RMB 80,000")}</p>
              <p className={styles.gaokaoCount}>{t("高竞争力院校申请", "Competitive university applications")}</p>
              <ul className={styles.pricingFeatures}>{[["名校冲刺策略与深度背景规划", "Competitive admissions strategy and in-depth profile planning"], ["高阶申请文书定制", "Advanced tailored application documents"], ["强化面试辅导与资深顾问跟进", "Enhanced interview guidance and senior adviser follow-up"]].map(([cn,en])=><li key={en}><Check size={16} aria-hidden="true" />{t(cn,en)}</li>)}</ul>
              <div className={styles.mastersRefund} data-testid="masters-refund-c"><span>{t("未获合同约定录取", "If no contract-agreed admission is obtained")}</span><b>{t("服务费全额退还", "Full service-fee refund")}</b></div>
              <a className={styles.pricingAction} href={sectionHref("#consultation")}>{t("了解菁英方案", "Explore the Elite plan")}<Arrow /></a>
            </article>
          </div>
          <aside className={styles.mastersRiskNote} aria-label={t("凤启升学风险共担机制", "Phoenix Nova admissions risk-sharing")} data-testid="masters-risk-sharing"><h3>{t("凤启升学风险共担机制", "Phoenix Nova admissions risk-sharing")}</h3><p>{t("与家庭共同承担升学申请的不确定性。退款保障仅适用于符合书面合同条件且未获合同约定录取的硕士申请；目标院校、专业、申请周期、条件录取认定、双方配合义务及退款期限须在签约前明确。院校报名费等第三方费用不属于上述服务费退款。退款保障不等于保证录取。", "We share the uncertainty of admissions with families. Refund protection applies to master's applications meeting the written contract terms where no contract-agreed admission is obtained. Agree target institutions and programmes, cycle, treatment of conditional offers, cooperation obligations and refund timelines before signing. Third-party charges such as institutional application fees are outside these service-fee refunds. Refund protection is not a guarantee of admission.")}</p></aside>
          <a className={styles.textLink} href={sectionHref("#education-package-tailored")}>{t("硕士名校定制及复杂背景申请 · ¥100,000起", "Master’s bespoke and complex applications · From RMB 100,000")}<Arrow /></a>
          <p className={styles.small}>{t("本科双证指毕业证及学位证；境外学历按院校认可的等效资格核验。高端套餐具体专业数量、背景规划范围、交付及退款条款以书面合同为准；实际科研、培训及第三方费用不默认包含。不保证录取。", "Eligibility is checked against each institution's requirements, including equivalent overseas qualifications. Programme counts, profile planning, deliverables and refunds for specialist plans are specified in writing. Research, training and third-party costs are not included by default. Admission is not guaranteed.")}</p>
          <Link prefetch={false} className={styles.textLink} href={`/${locale}/education/postgraduate`}>{t("浏览研究生与专业资料", "Browse postgraduate pathways")}<Arrow /></Link>
        </section></details>
        <section className={styles.gaokaoSection} aria-label={t("本科与硕士名校定制服务", "Shared undergraduate and master's bespoke admissions")} data-testid="shared-signature-pricing">
          <article className={styles.gaokaoReference} id="education-package-tailored" data-testid="masters-plan-d">
            <div><p className={styles.gaokaoLabel}>{t("PLAN D · 本科与硕士共用高端定制", "PLAN D · SHARED UNDERGRADUATE & MASTER’S SIGNATURE")}</p><h3>{t("名校定制服务", "Bespoke Selective Admissions")}</h3><p>{t("本科与硕士全国统一10万元起。适用于顶尖名校、特殊招生路径、高难度跨专业、本科单证及其他复杂学历背景。仅限院校官方认可的申请途径；先核实资格，再制定个案方案及书面报价。不保证录取。", "Nationwide fees from RMB 100,000 for both undergraduate and master’s admissions. For highly selective universities, officially recognised alternative admissions routes, complex subject transitions and non-standard credentials. Eligibility is verified before a tailored written proposal; admission is not guaranteed.")}</p><div className={styles.mastersRefund} data-testid="masters-refund-d"><span>{t("仅硕士：未获合同约定录取且符合合同退款条件", "Master’s only: no contract-agreed admission and written refund conditions met")}</span><b>{t("服务费全额退还", "Full service-fee refund")}</b></div><p className={styles.small}>{t("本科定制退款条款另行书面约定。", "Undergraduate bespoke refund terms are agreed separately in writing.")}</p><a className={styles.textLink} href={sectionHref("#consultation")}>{t("了解名校定制服务", "Explore bespoke admissions")}<Arrow /></a></div>
            <div className={styles.gaokaoReferencePrice}><span>{t("专项服务参考价", "Indicative specialist fee")}</span><strong>{t("¥100,000起", "From RMB 100,000")}</strong></div>
          </article>
        </section>
        <h3 className={styles.otherPricingTitle}>{t("其他阶段升学服务", "Other education stages")}</h3>
        <div className={styles.pricingGrid}>{educationPricingPackages.map(plan => <article className={styles.pricingCard} key={plan.id} id={`education-package-${plan.id}`} data-testid="education-pricing-package">
          <h3>{copy(plan.name)}</h3>
          <p className={styles.pricingPrice}>{copy(plan.price)}</p>
          <p className={styles.pricingDescription}>{copy(plan.description)}</p>
          <ul className={styles.pricingFeatures}>{plan.features.map(feature => <li key={feature[1]}><Check size={16} aria-hidden="true" />{copy(feature)}</li>)}</ul>
          <a className={styles.pricingAction} href={sectionHref("#consultation")}>{t("了解适用条件与书面报价", "Ask about eligibility & a written quote")}<Arrow /></a>
        </article>)}</div>
        <section className={styles.feeJourney} id="education-application-fees" aria-labelledby="application-fees-title" data-testid="application-fee-journey">
          <h3 id="application-fees-title">{t("申请窗口 · 前期评估与正式服务", "Application journey · Assessment and admissions services")}</h3>
          <div className={styles.feeJourneyGrid}>
            {[
              ["01 · COMPASS", t("教育罗盘免费初步评估", "Free Compass assessment"), t("免费", "Free"), t("初步 Growth Snapshot，不是付费报告。", "Initial Growth Snapshot, not a paid report.")],
              ["02 · DISCOVERY", t("教育成长探索", "Education Growth Discovery"), t("¥39.9", "RMB 39.9"), t("独立数字化服务，不计入后续申请费。", "Independent digital service; not credited towards application services.")],
              ["03 · REVIEW", t("专业升学评估", "Professional Decision Review"), t("¥980", "RMB 980"), t("授权顾问交付；交付后7天内签约符合条件的申请服务，已付评估费可计入服务费。", "Delivered by an authorised adviser; the paid review fee may count towards an eligible service signed within seven days after delivery.")],
              ["04 · ADMISSIONS", t("正式升学申请服务", "Admissions services"), t("本科¥38,000起 · 硕士¥19,800起", "Undergraduate from RMB 38,000 · master's from RMB 19,800"), t("本科及硕士按上述套餐，签署书面合同后执行。", "Undergraduate and master's packages above; services follow a written contract.")],
            ].map(([step,title,price,body])=><article key={step}><p className={styles.gaokaoLabel}>{step}</p><h4>{title}</h4><strong>{price}</strong><p>{body}</p></article>)}
          </div>
          <p className={styles.small}>{t("以上并非强制逐项购买。目标明确的家庭也可直接咨询套餐。本页为收费说明，不提供在线购买或支付；院校申请费等第三方费用另计。", "These are not mandatory sequential purchases. Families with clear goals may enquire about a package directly. This page explains fees and does not provide checkout or payment. Institutional application fees and other third-party costs are separate.")}</p>
          <a className={styles.textLink} href={sectionHref("#education-compass")}>{t("了解教育罗盘", "Explore Education Compass")}<Arrow /></a>
        </section>
        <div className={styles.pricingTerms} aria-label={t("服务收费规则", "Service pricing rules")} data-testid="education-pricing-terms">
          <article><h3>{t("标准服务范围", "Standard service scope")}</h3><p>{t("以1名学生、约定申请周期为单位。K–12服务范围按书面约定；硕士启航最多4所院校、8个专业申请项目，优才最多6所院校、12个专业申请项目；本科及硕士高端定制按书面约定，高考标准组合按上述院校额度计。具体专业及项目计数以合同为准。", "Standard applications cover one student and one agreed application cycle: K–12 scope is agreed in writing; up to 4 institutions and 8 programme applications for Master's Launch, or 6 institutions and 12 programme applications for Master's Premium; specialist undergraduate and master's scope is agreed in writing; standard Gaokao packages follow the institution quotas above. The contract defines programme limits and counting rules.")}</p></article>
          <article><h3>{t("评估费用与抵扣", "Assessment fees and credits")}</h3><p>{t("¥39.9教育成长探索为独立服务费，不抵扣。¥980专业评估由授权教育顾问交付；交付后7天内签约符合条件的申请服务，已付评估费可计入后续服务费。", "The RMB 39.9 Education Growth Discovery fee is not credited. A RMB 980 professional review is delivered by an authorised adviser; if an eligible application service is signed within seven days after delivery, the paid review fee may be credited to that service.")}</p></article>
          <article><h3>{t("第三方费用", "Third-party costs")}</h3><p>{t("院校报名及注册费、考试、成绩寄送、翻译公证、签证、留位费、学费和住宿等通常另计；除非正式合同明确约定包含。", "School and university fees, examinations, score reports, translation, notarisation, visas, deposits, tuition and accommodation are generally separate unless the signed contract expressly includes them.")}</p></article>
        </div>
        <p className={styles.pricingDisclaimer}>{t("以上为公开参考服务费及套餐介绍，非自动生成的合同报价。具体院校／专业、申请数量、交付内容、付款与退款条件以书面方案和合同为准。院校申请费、考试费、学费、签证及其他第三方费用通常另计。Phoenix Nova 为独立升学规划服务机构，并非香港院校的官方招生代理；院校自主决定录取结果，本服务不保证录取。", "These are indicative service fees and package descriptions, not an automatically binding quotation. Programme choices, application counts, deliverables, payment and refund terms are defined in the written proposal and contract. University fees, examinations, tuition, visas and other third-party charges are generally separate. Phoenix Nova provides independent admissions guidance and is not an official admissions representative of Hong Kong universities. Institutions decide admissions; admission is not guaranteed.")}</p>
      </div></section>}

      {show("planning") && <section className={`${styles.section} ${styles.compassSection}`} id="education-compass" aria-labelledby="compass-title"><div className={styles.container}>
        <div className={styles.compassGrid}><div className={styles.compassCopy}><p className={styles.eyebrow}>{t("教育罗盘", "EDUCATION COMPASS")}</p><h2 id="compass-title">{t("先看清方向，再规划成长。", "Understand First. Plan for Growth.")}</h2><p className={styles.lead}>{t("每个孩子的背景、兴趣与成长目标都不同。", "Every learner has a different background, interests and ambitions.")}</p><p>{t("通过教育罗盘，我们帮助家庭梳理学生的学业背景、升学目标、学习需求及未来发展方向，初步识别适合的教育规划路径。", "Education Compass helps families organise academic context, education goals, learning needs and future direction to identify initial planning pathways.")}</p><p>{t("从了解现状到明确目标，让每一步教育选择更加清晰。", "From understanding the present to clarifying goals, make each education choice more considered.")}</p><span className={styles.status} data-testid="education-compass-controlled">{t("教育评估暂未开放", "Education assessment is not open yet")}</span></div>
          <div className={styles.compassArtwork}><Image src="/images/education-v3/compass-champagne.png" alt={t("香槟金教育罗盘", "Champagne-gold Education Compass illustration")} width={640} height={640} sizes="(max-width: 700px) 62vw, 320px" unoptimized data-testid="education-compass-art" /></div>
          <div className={styles.compassFeatures} aria-label={t("教育需求展示归纳，不是正式问卷维度", "Presentation themes, not formal questionnaire dimensions")}><ol>{compassPresentation.map((dimension, index) => <li key={dimension[1]}><span className={styles.compassFeatureIcon} aria-hidden="true">{index === 0 ? <GraduationCap /> : index === 1 ? <Landmark /> : index === 2 ? <BookOpen /> : <ShieldCheck />}</span><strong>{copy(dimension)}</strong></li>)}</ol><p>{t("页面展示归纳 · 不改变正式问卷维度与规则", "Presentation themes · Formal dimensions and rules remain unchanged")}</p></div>
        </div>
        <div className={styles.compassBottom}><div className={styles.actions}><Button type="button" disabled className={styles.primaryButton} aria-describedby="compass-availability">{t("开始教育规划评估", "Start education planning assessment")}<Arrow /></Button><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#consultation")}>{t("预约教育规划咨询", "Prepare an education consultation")}<Arrow /></a></Button></div><p id="compass-availability" className={styles.small}>{t("正式问卷已有独立实现，本官网尚未接通获准公开的评估入口。您可以直接准备咨询，无需先完成问卷。", "A separate questionnaire implementation exists; an approved public assessment entry is not connected to this website. You can prepare a consultation directly, without completing an assessment.")}</p></div>
        <p className={styles.privacy}><ShieldCheck size={22} aria-hidden="true" />{t("本评估用于了解学生及家庭的教育规划需求，提供初步方向参考，不构成学校录取保证或正式升学结果承诺。个人资料及评估信息将按照适用的隐私政策和授权范围处理。", "This assessment is intended to understand students’ and families’ education planning needs and provide initial direction. It does not guarantee school admission or formal education outcomes. Personal and assessment information will be handled under applicable privacy policies and within the scope of authorisation.")}</p>
        <div className={styles.nextSteps}><strong>{t("了解方向后，自主选择下一步", "Your direction. Your next step.")}</strong><div className={styles.actions} data-testid="education-compass-support-choices"><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#education-two-year-support")}>{t("本科／副学士／高年级升学陪跑", "Undergraduate, sub-degree and senior-year support")}<Arrow /></a></Button><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#academy")}>{t("中小学及个性化学术培养", "School-age and tailored academic development")}<Arrow /></a></Button><Button asChild variant="outline" className={styles.secondaryButton}><a href={sectionHref("#education-quote-entry")}>{t("配置服务参考报价", "Configure an indicative quote")}<Arrow /></a></Button></div><p>{t("香港升学 · 海外升学 · 学术与课程提升 · 启明堂课程与导师 · ASKWISE 学习支持 · 专业教育顾问", "Hong Kong admissions · Global admissions · Academic support · NOVA HALL courses & tutors · ASKWISE learning support · Professional consultation")}</p><small>{t("以上为服务选择示意，不是评估结果或自动推荐。评估、咨询授权及服务交接分别处理，不自动发送答案。", "These are possible service choices, not assessment results or automatic recommendations. Assessment, consultation consent and service handoff are separate; answers are not sent automatically.")}</small></div>
      </div></section>}

      {show("learning-support") && <EducationAskwiseIsland locale={locale} />}

      {show("pathways") && <section className={styles.globalSection} aria-labelledby="global-title"><Image src="/images/identity-v3/identity-world.png" alt="" fill unoptimized sizes="100vw" /><div className={styles.container}><div className={styles.globalCopy}><p className={styles.eyebrow}>{t("全球教育连接", "GLOBAL EDUCATION CONNECTIONS")}</p><h2 id="global-title">{t("连接全球优质教育资源。", "Connect with a wider world of education.")}</h2><h3>{t("为下一代打开更广阔的成长空间。", "A wider space for the next generation to grow.")}</h3><p>{t("以学生目标为起点，了解不同教育目的地、课程体系与成长路径。", "Explore destinations, curricula and growth pathways through the lens of the learner’s goals.")}</p><ul className={styles.destinations}>{[["香港", "Hong Kong"], ["英国", "United Kingdom"], ["美国", "United States"], ["加拿大", "Canada"], ["澳大利亚", "Australia"], ["新加坡", "Singapore"]].map(([cn,en]) => <li key={en}>{t(cn,en)}</li>)}</ul><p className={styles.small}>{t("目的地仅为教育规划方向，不代表当地办公室、院校合作、服务资质或录取保证。具体项目与申请信息须向官方渠道核实。", "Destinations illustrate planning directions, not local offices, institutional partnerships, service qualifications or admission guarantees. Verify programme and application details through official channels.")}</p><a className={styles.textLink} href={sectionHref("#consultation")}>{t("探索教育规划方向", "Explore education planning")}<Arrow /></a></div></div></section>}

      {show("learning-support") && <section className={`${styles.section} ${styles.familySection}`} id="family-growth" aria-labelledby="family-title"><div className={`${styles.container} ${styles.familyGrid}`}><div><p className={styles.eyebrow}>{t("学习 · 家庭 · 长期成长", "LEARNING · FAMILY · LONG-TERM GROWTH")}</p><h2 id="family-title">{t("教育不仅是一次升学，\n更是一段长期成长。", "Education is a journey,\nnot a single admission.")}</h2><p>{t("点亮每一段成长，通向更广阔的未来。", "For Every Learner. A Brighter Tomorrow.")}</p><p>{t("连接学生长期学习档案、家庭教育规划、课程记录、成长反馈与升学衔接。凤启家序｜家庭中心是统一的家庭服务端；本页展示未来服务关系，不自动接入或同步学生资料。", "Connect learner records, family education planning, courses, feedback and education transitions. Family OS is the unified family service interface. This page explains the intended relationship without connecting or synchronising learner information.")}</p><Link className={styles.textLink} href={`/${locale}/family-center`}>{t("了解家庭中心 · 受控入口", "Family Center · Controlled entry")}<Arrow /></Link></div><div className={styles.growthPlan}><Layers size={32} strokeWidth={1.2} aria-hidden="true" /><h3>{t("成长蓝图", "Growth Blueprint")}</h3><p>{t("从规划方向到行动蓝图，再连接自主选择的学习支持。", "From planning direction to an action blueprint, then to learning support you choose.")}</p><ol><li>{t("教育罗盘", "Education Compass")}</li><li>{t("成长蓝图", "Growth Blueprint")}</li><li>{t("启明堂 · ASKWISE", "NOVA HALL · ASKWISE")}</li><li>{t("凤启家序", "Family OS")}</li></ol><p className={styles.privacy}><ShieldCheck aria-hidden="true" size={22} />{t("家庭管理员身份不等于所有学生敏感数据的访问权。查看及交接须核实学生、监护人授权及服务端权限。", "Family administrator status does not grant access to all sensitive student data. Access and handoff require appropriate student or guardian authorisation and server-side permissions.")}</p></div></div></section>}

      {show("consultation") && <section className={`${styles.section} ${styles.consultationSection}`} id="consultation" aria-labelledby="consultation-title"><div className={`${styles.container} ${styles.consultationGrid}`}><div><p className={styles.eyebrow}>{t("下一段成长", "YOUR NEXT BEGINNING")}</p><h2 id="consultation-title">{t("为孩子的下一阶段，\n找到更清晰的方向。", "A clearer direction\nfor the next stage.")}</h2><p>{t("让每个家庭看清方向，让每段成长都有支持。", "Help every family find direction, and every stage of growth find support.")}</p><p>{t("您可以直接准备咨询，无需先完成评估。服务选择、咨询授权与后续交接分别处理，由您自主决定。", "Prepare a consultation directly without completing an assessment first. Service choice, consultation consent and any subsequent handoff are separate and voluntary.")}</p><p className={styles.consultationBoundary}><ShieldCheck aria-hidden="true" size={24} />{t("您可直接联系顾问。此处的准备清单只保存在当前页面。", "You can contact an adviser directly. The preparation checklist stays on this page.")}</p></div><EducationConsultation locale={locale} /></div><div className={styles.container}></div><div className={styles.container}><EducationQuoteEntry key={initialSignature} locale={locale} initialSignature={initialSignature} /></div></section>}
      {view !== "guide" && <nav className={styles.detailNav} aria-label={t("教育服务导航", "Education service navigation")}><div className={styles.container}>
        <Link href={`/${locale}/education`}>{t("返回教育首页", "Back to Education")} <Arrow /></Link>
        {(["pathways", "fees", "two-year-support", "planning", "learning-support", "resources", "consultation"] as const).filter(item => item !== view).map(item => <Link href={schoolPath(item)} key={item}>{copy(EDUCATION_DETAIL_TITLES[item])} <Arrow /></Link>)}
      </div></nav>}
      <aside className={styles.brandPromise}><div className={styles.container}><span>{t("承东方之源，启全球新程。", "Rooted in the East. Opening a global chapter.")}</span><span>For Every Beginning.</span><span>{t("每一次启程，都值得更好的未来。", "Every beginning deserves a better future.")}</span></div></aside>
    </main>
    <SiteFooter locale={locale} appearance="v3" consultationPath="/education#consultation" />
  </div>;
}
