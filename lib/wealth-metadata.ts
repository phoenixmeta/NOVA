import { HOME_ORIGIN as MAIN_ORIGIN } from "./site-origin";
import type { Metadata } from "next";
const wealthPublicPath = (locale: string, section: string, slug: string) =>
  `/${[locale, "wealth", section, slug].filter(Boolean).join("/")}`;
export function wealthMetadata(
  locale: "zh" | "en",
  title: string,
  description: string,
  section = "",
  slug = "",
): Metadata {
  const path = wealthPublicPath(locale, section, slug),
    url = MAIN_ORIGIN + path;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": MAIN_ORIGIN + wealthPublicPath("zh", section, slug),
        en: MAIN_ORIGIN + wealthPublicPath("en", section, slug),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Phoenix Nova™ Wealth Compass",
      type: section === "guides" ? "article" : "website",
      locale: locale === "zh" ? "zh_CN" : "en_GB",
      images: [{ url: MAIN_ORIGIN + "/images/wealth-v3/family-harbour.png" }],
    },
    robots: { index: false, follow: false, nocache: true },
  };
}
export function wealthJsonLd(
  locale: "zh" | "en",
  title: string,
  section = "",
  slug = "",
) {
  const url = MAIN_ORIGIN + wealthPublicPath(locale, section, slug);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": section === "guides" ? "Article" : "WebPage",
    name: title,
    ...(section === "guides"
      ? {
          headline: title,
          author: { "@type": "Organization", name: "Phoenix Nova™" },
        }
      : {}),
    url,
    inLanguage: locale === "zh" ? "zh-CN" : "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": MAIN_ORIGIN + "/#website",
      url: MAIN_ORIGIN,
      name: "Phoenix Nova™ Wealth Compass",
    },
    publisher: {
      "@type": "Organization",
      name: "Phoenix Nova™",
      url: "https://phoenixnova.com.cn",
    },
  }).replace(/</g, "\\u003c");
}
