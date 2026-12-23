import Link from "@/components/public-link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/v5-site";
import { phoenixStories } from "@/lib/phoenix-stories";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const story = phoenixStories.find(item => item.slug === slug);
  if (!story || (locale !== "zh" && locale !== "en")) return {};
  return { title: story.title[locale], description: story.body[locale][0] };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const story = phoenixStories.find(item => item.slug === slug);
  if (!story || (locale !== "zh" && locale !== "en")) notFound();
  const zh = locale === "zh";

  return <>
    <SiteHeader page="insights" locale={locale} localePath={`/insights/stories/${slug}`} />
    <main className="editorial-section">
      <article className="shell" style={{ maxWidth: "48rem" }}>
        <nav><Link href={`/${locale}/insights#phoenix-stories`}>{zh ? "凤启洞察 · 凤启故事" : "Phoenix Insights · Phoenix Stories"}</Link></nav>
        <header className="section-intro">
          <h1>{story.title[locale]}</h1>
          <p>{slug === "from-chaozhou-to-hong-kong" ? (zh ? "方鹤潼 Fiona Fang · 改写自《初心》" : "Fiona Fang · Adapted from Phoenix Canon, Volume I") : (zh ? "凤启环球 · 改写自《初心》" : "Phoenix Nova · Adapted from Phoenix Canon, Volume I")}</p>
        </header>
        {story.body[locale].map(paragraph => <p key={paragraph} style={{ lineHeight: 1.85 }}>{paragraph}</p>)}
        <ul className="about-service-links">
          <li><Link href={`/${locale}/about`}>{zh ? "了解凤启" : "About Phoenix Nova"}</Link></li>
          <li><Link href={`/${locale}/about#contact`}>{zh ? "联系凤启" : "Contact Phoenix Nova"}</Link></li>
        </ul>
      </article>
    </main>
    <SiteFooter locale={locale} />
  </>;
}
