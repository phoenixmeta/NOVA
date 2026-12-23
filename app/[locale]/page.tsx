import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomepageV6 } from "@/components/homepage-v6";
import { homepageMetadata, homepageStructuredData } from "@/lib/homepage-v6-seo";
import { wealthEntryHref } from "@/lib/wealth-surface";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return homepageMetadata(locale === "en" ? "en" : "zh");
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  const wealthHref = await wealthEntryHref(locale);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageStructuredData(locale, wealthHref)).replace(/</g, "\\u003c") }} />
      <HomepageV6 locale={locale} wealthHref={wealthHref} />
    </>
  );
}
