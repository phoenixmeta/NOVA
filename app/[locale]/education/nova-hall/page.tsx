import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/public-link";
import { SiteHeader, SiteFooter } from "@/components/v5-site";
import { educationAlternates } from "@/lib/education-publication";
import styles from "@/components/education-knowledge.module.css";

type Props = { params: Promise<{ locale: string }> };

const notice = {
  zh: {
    title: "启明堂 NOVA HALL 迁移说明",
    description: "启明堂已归属 PHOENIX META → SP08 鳌鱼｜问思洲。正式页面开放后，本入口将接通。",
    back: "返回教育",
  },
  en: {
    title: "Nova Hall relocation notice",
    description: "Nova Hall now belongs to PHOENIX META → SP08 Aoyu | Wensizhou. This entry will connect once the official page is available.",
    back: "Back to Education",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") return {};
  const { title, description } = notice[locale];
  return {
    title,
    description,
    alternates: educationAlternates(locale, "nova-hall"),
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function NovaHallPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  const copy = notice[locale];
  return (
    <>
      <SiteHeader locale={locale} page="education" />
      <main className={styles.page} data-testid="nova-hall-migration">
        <section id="nova-hall-access" aria-labelledby="nova-hall-title">
          <h1 id="nova-hall-title">{copy.title}</h1>
          <p id="entry-title">{copy.description}</p>
          <Link href={`/${locale}/education`}>{copy.back}</Link>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
