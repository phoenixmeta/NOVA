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

export const pageIds = ["about", "insights"] as const;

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
  { id: "insights", page: "insights" },
] as const;

function pick(locale: Locale, zh: string, en: string) {
  return locale === "zh" ? zh : en;
}

type SitePage = PageId | "health" | "health/family" | "identity" | "education" | "wealth";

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
  const localeHref = explicitLocaleHref ?? (localePath !== undefined ? localizedHref(otherLocale, localePath) : hrefFor(otherLocale, page));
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


export function V5Site({ locale }: { locale: Locale; page: PageId }) { return <AboutPage locale={locale} />; }
