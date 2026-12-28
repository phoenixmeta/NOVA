import { askPhoenixBrand } from "@/lib/askphoenix-brand";
import { headers } from "next/headers";
import { publicCounterpart } from "@/lib/public-route-policy";
import { AdmissionsContent, AdmissionsShortcut } from "./admissions-public";
import { PatternMedallion } from "./pattern-medallion";
import { compassItems } from "@/lib/compass-public-content";
import { healthPreviewEnabled } from "@/lib/health-compass-gate";
const journeyData = [
  {
    no: "01",
    zh: "下一代成长",
    en: "Next Generation",
    zhDescription: "从学习方式、课程体系到升学与职业方向，陪孩子形成可持续的成长路径。",
    enDescription: "From learning and curricula to admissions and future direction, build a path that can keep evolving.",
    zhDetail: `DSE、A-Level、IB、国际学校、大学规划、${askPhoenixBrand.zh}、面试与职业方向`,
    enDetail: `DSE, A-Level, IB, international schools, university planning, ${askPhoenixBrand.en}, interviews and career direction`,
  },
  {
    no: "02",
    zh: "来港启程",
    en: "Hong Kong Pathway",
    zhDescription: "把身份路径、家庭落地与长期居住节点放在同一张行动地图上。",
    enDescription: "Bring identity pathways, family landing and long-term residence milestones into one action map.",
    zhDetail: "高才、优才、企业家、专才、受养人、续签、永居与落地协作",
    enDetail: "Talent, entrepreneur, professional and dependant pathways, renewal, residence and landing coordination",
  },
  {
    no: "03",
    zh: "家庭保障",
    en: "Family Protection",
    zhDescription: "从真实家庭情境出发，统筹健康支持、风险保障与关键文件。",
    enDescription: "Coordinate health support, protection needs and essential records around the family's real situation.",
    zhDetail: "医疗协作、危疾与长期保障、理赔资料与医生预约",
    enDetail: "Healthcare coordination, critical and long-term protection, claims records and appointments",
  },
  {
    no: "04",
    zh: "企业发展",
    en: "Business Growth",
    zhDescription: "让来港发展、企业运营与家庭安排不再彼此割裂。",
    enDescription: "Connect Hong Kong business development, operations and family arrangements as one coherent journey.",
    zhDetail: "公司设立、银行协调、周年事项、审计税务、雇员福利与企业文件",
    enDetail: "Company setup, banking coordination, annual matters, audit and tax, employee benefits and records",
  },
  {
    no: "05",
    zh: "全球规划",
    en: "Global Planning",
    zhDescription: "围绕家庭目标，协调身份、教育、医疗与迁居选择。",
    enDescription: "Coordinate identity, education, healthcare and relocation choices around the family's goals.",
    zhDetail: "香港、大湾区与全球生活路径的综合规划",
    enDetail: "Integrated planning across Hong Kong, the Greater Bay Area and global living pathways",
  },
  {
    no: "06",
    zh: "家族传承",
    en: "Family Legacy",
    zhDescription: "把财富保护、家庭共识与代际安排放进长期视野。",
    enDescription: "Place wealth protection, family alignment and intergenerational arrangements in a long-term view.",
    zhDetail: "财富保护、家族治理、代际安排与家办协同",
    enDetail: "Wealth protection, family governance, intergenerational planning and family-office coordination",
  },
] as const;

import { PublicAccountLink } from "./public-account-link";
import { AboutTrustSections } from "./about-trust";
import Image from "next/image";
import Link from "@/components/public-link";
import { BrandMark } from "./brand-mark";
import { SiteEcosystemContent } from "./site-ecosystem-content";
import chromeStyles from "./site-chrome-v3.module.css";
import { HealthLocaleLink, HealthPartnerSectionLink } from "./health-locale-link";
import { localizedHref, localeRouteMap } from "@/lib/locale-navigation";
import { wealthEntryHref } from "@/lib/wealth-surface";

export const pageIds = ["about", "admissions", "compass", "lighthouse", "services", "oriental", "insights"] as const;

export type PageId = "home" | (typeof pageIds)[number];
export type Locale = "zh" | "en";

const routeLabels = {
  health: ["健康", "Health"],
  home: ["首页", "Home"],
  education: ["教育", "Education"],
  identity: ["身份", "Identity"],
  wealth: ["财富", "Wealth"],
  compass: ["凤启罗盘", "Compass"],
  lighthouse: ["成长灯塔", "Growth Lighthouse"],
  services: ["专业服务", "Services"],
  insights: ["洞察", "Insights"],
  askphoenix: [askPhoenixBrand.zh, askPhoenixBrand.en],
  oriental: ["凤启东方", "Phoenix Oriental"],
  about: ["关于我们", "About Us"],
  "family-center": ["家庭中心", "Family Center"],
  admissions: ["升学申请", "Admissions"],
  application: ["申请登记", "Application intake"],
} as const;

export const routeMetadata = {
  compass: { zh: "凤启罗盘", en: "Phoenix Compass" },
  lighthouse: { zh: "成长灯塔", en: "Growth Lighthouse" },
  services: { zh: "专业服务", en: "Professional Services" },
  insights: { zh: "凤启洞察", en: "Phoenix Insights" },
  oriental: { zh: "凤启东方", en: "Phoenix Oriental" },
  about: { zh: "关于凤启", en: "About Phoenix Nova" },
  "family-center": { zh: "家庭中心", en: "Family Center" },
  admissions: { zh: "本科、硕士与博士升学申请", en: "Undergraduate, Master’s & Doctoral Admissions" },
  application: { zh: "升学申请登记预览", en: "Admissions Intake Preview" },
} as const;


const professionalNavigation = [
  { id: "education", page: "education" },
  { id: "identity", page: "identity" },
  { id: "health", page: "health" },
  { id: "wealth", page: "wealth" },
] as const;

const primaryNavigation = [
  { id: "home", page: "home" },
  ...professionalNavigation,
  { id: "askphoenix", page: "askphoenix" },
] as const;

function pick(locale: Locale, zh: string, en: string) {
  return locale === "zh" ? zh : en;
}

type SitePage = PageId | "askphoenix" | "family-center" | "health" | "health/family" | "identity" | "education" | "wealth";

function hrefFor(locale: Locale, page: SitePage) {
  return localizedHref(locale, page === "home" ? "" : `/${page}`);
}

function navigationHref(locale: Locale, item: (typeof primaryNavigation)[number], wealthHref: string, mainOrigin = "") {
  return item.id === "wealth" ? wealthHref : `${mainOrigin}${hrefFor(locale, item.page)}`;
}

function navigationLabel(locale: Locale, item: (typeof primaryNavigation)[number]) {
  return routeLabels[item.id][locale === "zh" ? 0 : 1];
}

function navigationIsActive(page: SitePage, item: (typeof primaryNavigation)[number]) {
  return page === item.page || (item.id === "health" && page === "health/family");
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionIntro({
  index,
  eyebrow,
  title,
  body,
  inverse = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  body?: string;
  inverse?: boolean;
}) {
  return (
    <header className={`section-intro ${inverse ? "section-intro--inverse" : ""}`}>
      <div className="section-intro__meta"><span>{index}</span><i /><span>{eyebrow}</span></div>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </header>
  );
}

export async function SiteHeader({ locale, page, inverse = false, appearance = "v3", localePath, localeHref: explicitLocaleHref, mainOrigin, localized = false, partnersHref = "#partners", brandLocale }: { locale: Locale; page: SitePage; inverse?: boolean; appearance?: "classic" | "v3"; localePath?: string; localeHref?: string; mainOrigin?: string; localized?: boolean; partnersHref?: string; brandLocale?: Locale }) {
  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  const wealthHref = await wealthEntryHref(locale, Boolean(mainOrigin));
  const navHref = (item: (typeof primaryNavigation)[number]) => navigationHref(locale, item, wealthHref, mainOrigin);
  const pathname = (await headers()).get("x-nova-pathname") ?? "";
  const localeHref = publicCounterpart(pathname) ?? explicitLocaleHref ?? (localePath !== undefined ? localizedHref(otherLocale, localePath) : hrefFor(otherLocale, page));
  return (
    <header className={`site-header ${inverse ? "site-header--inverse" : ""}${appearance === "v3" ? ` ${chromeStyles.header}` : ""}`}>
      <div className="site-header__inner shell">
        <BrandMark
          compact
          inverse={inverse && appearance === "classic"}
          href={`${mainOrigin ?? ""}/${locale}`}
          label={pick(locale, localized || brandLocale === "zh" ? "凤启环球首页" : "Phoenix Nova 首页", "Phoenix Nova home")}
        />
        <nav className="desktop-nav" aria-label={pick(locale, "主导航", "Primary navigation")}>
          {primaryNavigation.map((item) => (
            <Link className={navigationIsActive(page, item) ? "is-active" : ""} aria-current={navigationIsActive(page, item) ? "page" : undefined} href={navHref(item)} key={item.id}>
              {navigationLabel(locale, item)}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {localized && <a className={chromeStyles.partnerLink} href={partnersHref}>{pick(locale, "合作伙伴", "Partners")}</a>}
          {localized ? <HealthLocaleLink className="locale-switch" href={localeHref} label={pick(locale, "切换至英文", "Switch to Chinese")}>
            {locale === "zh" ? "EN" : "中文"}
          </HealthLocaleLink> : <Link className="locale-switch" href={localeHref} aria-label={pick(locale, "切换至英文", "Switch to Chinese")}>
            {locale === "zh" ? "EN" : "中文"}
          </Link>}
          <PublicAccountLink locale={locale} />
          <details className="mobile-menu">
            <summary aria-label={pick(locale, "打开导航", "Open navigation")}><span /><span /></summary>
            <nav aria-label={pick(locale, "移动端导航", "Mobile navigation")}>
              <ul className={chromeStyles.mobilePages}>
                {primaryNavigation.map((item) => (
                  <li key={item.id}>
                    <Link aria-current={navigationIsActive(page, item) ? "page" : undefined} href={navHref(item)}>
                      {navigationLabel(locale, item)}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className={chromeStyles.mobileTools}>
                <PublicAccountLink locale={locale} />
                {localized && <HealthPartnerSectionLink href={partnersHref}>{pick(locale, "合作伙伴工作台 · 受控预览", "Partner workspace · Controlled preview")}</HealthPartnerSectionLink>}
                {localized ? <HealthLocaleLink className="mobile-locale" href={localeHref}>{locale === "zh" ? "English" : "中文"}</HealthLocaleLink> : <Link className="mobile-locale" href={localeHref}>{locale === "zh" ? "English" : "中文"}</Link>}
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export async function SiteFooter({ locale, appearance = "v3", consultationPath = "/about#contact", localized = false, brandLocale, compact = false, mainOrigin, localeHref }: {
  locale: Locale;
  appearance?: "classic" | "v3";
  consultationPath?: string;
  localized?: boolean;
  brandLocale?: Locale;
  compact?: boolean;
  mainOrigin?: string;
  localeHref?: string;
  tone?: "teal";
}) {
  if (appearance === "v3") {
    return (
      <footer className={`site-footer ${chromeStyles.footer} ${chromeStyles.candidateFooter}`}>
        <SiteEcosystemContent locale={locale} consultationPath={consultationPath} brandLocale={brandLocale ?? (localized ? locale : undefined)} compact={compact} mainOrigin={mainOrigin} localeHref={localeHref} />
      </footer>
    );
  }
  const wealthHref = await wealthEntryHref(locale);
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div className="site-footer__brand">
          <BrandMark href={`/${locale}`} label={pick(locale, brandLocale === "zh" ? "凤启环球首页" : "Phoenix Nova 首页", "Phoenix Nova home")} />
          <p>For Every Beginning.</p>
          <span>{pick(locale, "每一次启程，都值得更好的未来。", "Every beginning deserves a better future.")}</span>
        </div>
        <nav aria-label={pick(locale, "页脚导航", "Footer navigation")}>
          {primaryNavigation.map((item) => (
            <Link href={navigationHref(locale, item, wealthHref)} key={item.id}>{navigationLabel(locale, item)}</Link>
          ))}
        </nav>
        <div className="site-footer__company">
          <small>{pick(locale, "公司主体", "Company")}</small>
          <strong>{pick(locale, "凤启环球信息科技（深圳）有限公司", "Phoenix Nova™")}</strong>
          <p>{pick(locale, "公开信息仅用于方向理解，不构成录取、身份、医疗、法律或收益保证。", "Public information supports understanding only and is not a guarantee of admission, immigration, medical, legal or financial outcomes.")}</p>
        </div>
      </div>
      <div className="shell site-footer__bottom"><span>© 2026 Phoenix Nova™</span><span>Phoenix Nova™</span></div>
    </footer>
  );
}

function PageHero({ locale, page, eyebrow, title, lead, image }: { locale: Locale; page: PageId; eyebrow: string; title: string; lead: string; image?: "compass" | "oriental" }) {
  const inverse = image === "oriental";
  return (
    <>
      <SiteHeader locale={locale} page={page} inverse={inverse} />
      <section className={`page-hero ${inverse ? "page-hero--inverse" : ""} ${image ? `page-hero--${image}` : ""}`}>
        {image ? <div className="page-hero__image" aria-hidden="true"><Image src={image === "compass" ? "/images/phoenix-compass-hero.png" : "/images/phoenix-departure-hero.png"} alt="" fill sizes="100vw" priority unoptimized /></div> : null}
        <div className="shell page-hero__content">
          
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </section>
    </>
  );
}

async function AboutPage({ locale }: { locale: Locale }) {
  const wealthHref = await wealthEntryHref(locale);
  const principles = [
    ["Knowledge First.", "先理解，再行动。", "Understand before acting.", "先厘清适用条件、资料来源和潜在风险，再讨论规划方向。", "Check eligibility, sources and potential risks before discussing a course of action."],
    ["AI for efficiency.", "让科技处理复杂，让人保留温度。", "Use technology to simplify complexity, with people at the centre.", "探索用数字工具整理知识、分析资料和协作。重要决策仍需要专业判断与人的参与。", "We explore digital tools for research, analysis and collaboration. Important decisions still require professional judgment and human involvement."],
    ["Continuity by design.", "让每一次服务，成为长期成长的一部分。", "Make each engagement part of long-term growth.", "把阶段性规划、重要节点和后续服务联系起来，持续关注家庭的长期目标。", "Connect plans, milestones and follow-up as the family’s needs evolve."],
  ] as const;
  return <>
    <PageHero locale={locale} page="about" eyebrow="ABOUT PHOENIX NOVA™ · GLOBAL FAMILY GROWTH PLATFORM" title={pick(locale, "以家庭为中心，连接更广阔的未来。", "Built Around Families. Connected to the World.")} lead={pick(locale, "凤启环球以家庭长期成长为核心，围绕教育、身份、健康与财富，帮助家庭理解复杂的选择，制定适合自身目标的规划，并协调相关专业服务。每一次启程，都值得更好的未来。", "Phoenix Nova is a global family growth platform. Across education, residency, health and wealth, we help families understand complex choices, make plans around their goals and coordinate professional support through different stages of life. For Every Beginning.")} />
    <AboutTrustSections locale={locale} wealthHref={wealthHref} principles={
      <section className="principles-section"><div className="shell">
        <SectionIntro index="03" eyebrow="WHY PHOENIX NOVA" title={pick(locale, "长期主义，需要一套不同的工作原则。", "Long-term thinking calls for a different way of working.")} />
        <div className="principles-grid">{principles.map(([title, cn, en, bodyCN, bodyEN]) => <article key={title}><h3>{title}</h3><p><strong>{pick(locale, cn, en)}</strong></p><p>{pick(locale, bodyCN, bodyEN)}</p></article>)}</div>
      </div></section>
    } />
    <section className="editorial-section"><div className="shell"><Link href={`/${locale}/insights#phoenix-stories`}>{pick(locale, "在凤启洞察阅读凤启故事", "Read Phoenix Stories in Insights")} <Arrow /></Link></div></section>
  </>;
}


async function CompassPage({ locale }: { locale: Locale }) {
  const healthEnabled = healthPreviewEnabled();
  const wealthHref = await wealthEntryHref(locale);
  return (
    <>

      <PageHero locale={locale} page="compass" eyebrow="Phoenix Compass™" image="compass" title={pick(locale, "先理解家庭，\n再判断方向。", "Understand the family.\nThen find direction.")} lead={pick(locale, "不是一次性答案，而是把问题放进真实家庭情境中重新看清。", "Not a one-off answer, but a clearer view of the question inside the family's real context.")} />
      <section className="editorial-section">
        <div className="shell editorial-heading"><SectionIntro index="01" eyebrow="Four compasses · One center" title={pick(locale, "四个方向，一个持续跟进的中心。", "Four perspectives. One place to follow through.")} body={pick(locale,"每类罗盘保留独立的专业判断，后续资料与服务规划在同一个家庭中心管理。","Each compass keeps its professional scope; subsequent records and services are planned within the same Family Center.")} /></div>
        <div className="shell compass-list">
          {compassItems.map((item, index) => (
            <article id={item.id} key={item.id}>
              <div className="compass-list__visual"><PatternMedallion variant={item.id} size="card" /></div>
              <span>0{index+1}</span><div><small>{item.en}</small><h2>{pick(locale, item.zh, item.en)}</h2><p>{pick(locale, item.description[0], item.description[1])}</p><div className="compass-entry-actions">
                {item.id === "wealth" ? <>
                  <span className="center-pill">Phoenix Wealth Compass™ · Wealth V3</span>
                  <a className="center-text-link" href={wealthHref}>{pick(locale, "进入 Wealth V3", "Open Wealth V3")} <Arrow /></a>
                </> : <>
                  {item.id === "health" && <Link className="center-text-link" href={`/${locale}/health`}>{pick(locale,"了解全球健康服务","Explore Global Health Services")} <Arrow /></Link>}
                  <span className="center-pill">{item.id==="health"?pick(locale,healthEnabled?"健康安排 · 候选体验":"健康安排体验 · 尚未开放",healthEnabled?"Health arrangements · candidate":"Health arrangements preview · not open"):pick(locale,"正式测评入口待接通","Live assessment entry not connected")}</span>
                  {item.id==="health"&&healthEnabled?<Link className="center-text-link" prefetch={false} data-testid="health-entry" href={`/${locale}/compass/health`}>{pick(locale,"进入健康罗盘候选体验","Try Health Compass")} <Arrow /></Link>:<Link className="center-text-link" href={hrefFor(locale,item.id==="education"?"admissions":"family-center")}>{pick(locale,item.id==="education"?"已有升学目标？查看申请登记":"查看家庭中心预览",item.id==="education"?"Have an admissions goal? View intake":"Preview Family Center")} <Arrow /></Link>}
                </>}
              </div></div>
              <em>{pick(locale,"后续关联：","Planned destination: ")}{pick(locale,item.next[0],item.next[1])}<br/>{pick(locale,"测评结果尚未同步","Assessment results are not synced")}</em>
            </article>
          ))}
        </div>
      </section>
      <AdmissionsShortcut locale={locale} /><div className="shell compass-integration-note">{pick(locale,"四罗盘介绍与导航已统一，健康安排问卷已纳入受控候选体验。真实测评接驳、结果回传与账户关联尚未完成验收。身份筛选不代表获批，财富与健康内容不替代相应专业判断。","The four compass descriptions and navigation are unified, with the health-arrangements questionnaire included as a controlled candidate. Live assessment integration, result handoff and account linking are not accepted yet. Identity screening is not approval; wealth and health information does not replace professional judgement.")}</div>

      <section className="quiet-cta"><div className="shell"><p>Knowledge First.</p><h2>{pick(locale, "先得到一张清晰的成长快照。", "Begin with a clear growth snapshot.")}</h2><Link className="button button--navy" href={hrefFor(locale, "lighthouse")}>{pick(locale, "继续了解成长蓝图", "Continue to the Growth Blueprint")} <Arrow /></Link></div></section>
    </>
  );
}

function LighthousePage({ locale }: { locale: Locale }) {
  const steps = [
    ["01", "Growth Snapshot", "看见优势、约束与当前方向", "See strengths, constraints and the current direction"],
    ["02", "Pathway Fit", "理解路径与家庭条件是否匹配", "Understand whether a pathway fits the family's conditions"],
    ["03", "Action Blueprint", "把判断转化为有先后顺序的行动", "Turn judgement into sequenced action"],
    ["04", "Family Continuity", "把结果带入 Family OS 持续更新", "Carry the result into Family OS for continued updates"],
  ] as const;
  return (
    <>
      <PageHero locale={locale} page="lighthouse" eyebrow="Growth Blueprint" title={pick(locale, "方向被看见以后，\n下一步必须能够行动。", "Once direction is visible,\nthe next step must become actionable.")} lead={pick(locale, "成长灯塔承接 Compass 的判断，把分散信息整理成家庭可以理解、讨论与执行的行动蓝图。", "The Growth Lighthouse carries Compass insight forward, turning scattered information into a blueprint a family can understand, discuss and act on.")} />
      <section className="blueprint-section"><div className="shell blueprint-layout">
        <div className="blueprint-copy"><SectionIntro index="01" eyebrow="From insight to action" title={pick(locale, "一份报告的价值，\n在于改变下一步。", "A report matters only when it changes the next step.")} body={pick(locale, "V5 用“灯塔”表达方向与行动之间的连接，不新增产品线；正式产品仍是 Growth Blueprint。", "V5 uses the lighthouse as the narrative bridge between direction and action. It does not create a new product; the product remains Growth Blueprint.")} /></div>
        <ol className="blueprint-steps">{steps.map(([no,en,zhBody,enBody]) => <li key={no}><span>{no}</span><div><strong>{en}</strong><p>{pick(locale, zhBody, enBody)}</p></div></li>)}</ol>
      </div></section>
      <section className="dark-cta"><div className="shell"><p>Phoenix Family OS™</p><h2>{pick(locale, "蓝图不是终点，而是长期成长的第一版。", "The blueprint is not the end. It is the first version of a family's long-term growth map.")}</h2><Link className="button button--gold" href={hrefFor(locale, "family-center")}>{pick(locale, "进入家庭中心预览", "Preview the Family Center")} <Arrow /></Link></div></section>
    </>
  );
}

function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageHero locale={locale} page="services" eyebrow="Professional Services" title={pick(locale, "从家庭旅程出发，\n让专业能力协同工作。", "Start with the family journey.\nLet expertise work together.")} lead={pick(locale, "V5 将“旅程”与“能力”分开表达：前台看见家庭正在经历什么，后台由教育、身份、财富、健康与全球生活能力共同支持。", "V5 separates journeys from capabilities: families see what they are living through, while Education, Identity, Wealth, Health and Global Living work together behind the experience.")} />

      <section className="services-section"><div className="shell services-list">
        {journeyData.map((item) => <article key={item.no}><span>{item.no}</span><div><small>{item.en}</small><h2>{pick(locale, item.zh, item.en)}</h2><p>{pick(locale, item.zhDescription, item.enDescription)}</p></div><em>{pick(locale, item.zhDetail, item.enDetail)}</em></article>)}
      </div></section>
      <section className="capabilities-section"><div className="shell capabilities-layout"><SectionIntro index="02" eyebrow="Shared capabilities" title={pick(locale, "五种能力，支持六段旅程。", "Five capabilities supporting six journeys.")} /><div>{["Education", "Identity", "Wealth", "Health", "Global Living"].map((item,index)=><span key={item}><b>0{index+1}</b>{item}</span>)}</div></div></section>
    </>
  );
}

function OrientalPage({ locale }: { locale: Locale }) {
  const collections = [["01","初羽","Beginning Feather"],["02","凤起","Phoenix Rising"],["03","山海","Mountains & Seas"],["04","锦羽","Brocade Feather"]] as const;
  return (
    <>
      <PageHero locale={locale} page="oriental" eyebrow="Phoenix Oriental" image="oriental" title={pick(locale, "东方，不只被看见。\n也可以被佩戴、触摸与珍藏。", "The East is not only seen.\nIt can be worn, touched and treasured.")} lead={pick(locale, "凤启东方是相对独立的文化衍生世界。它与 Phoenix Nova™ 相连，但不与教育、身份或家庭服务混写。", "Phoenix Oriental is a distinct world of contemporary cultural objects. It connects to Phoenix Nova™, but never mixes with education, identity or family services.")} />
      <section className="oriental-section"><div className="shell oriental-layout"><SectionIntro index="01" eyebrow="Contemporary Eastern objects" title={pick(locale, "把传统的精神，\n转译成今天愿意使用的作品。", "Translate enduring spirit\ninto objects people choose today.")} body={pick(locale, "本页只建立主站入口与世界观。完整作品、预约与非遗叙事，将在独立凤启东方网站展开。", "This page establishes only the main-site doorway and worldview. The complete collections, reservations and heritage narratives belong on the independent Phoenix Oriental site.")} /><div className="collection-index">{collections.map(([no,zh,en])=><div key={no}><span>{no}</span><h3>{pick(locale,zh,en)}</h3><p>{pick(locale,en,zh)}</p></div>)}</div></div></section>
    </>
  );
}


export function V5Site({ locale, page }: { locale: Locale; page: PageId }) {
  const content = page === "compass" ? <CompassPage locale={locale} />
    : page === "lighthouse" ? <LighthousePage locale={locale} />
    : page === "services" ? <ServicesPage locale={locale} />
    : page === "oriental" ? <OrientalPage locale={locale} />
    : page === "admissions" ? <><SiteHeader locale={locale} page={page} /><AdmissionsContent locale={locale} /></>
    : <AboutPage locale={locale} />;
  return <main lang={locale === "zh" ? "zh-Hans" : "en"}>{content}<SiteFooter locale={locale} /></main>;
}
