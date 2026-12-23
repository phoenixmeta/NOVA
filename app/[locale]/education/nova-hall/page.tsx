import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NovaHallEntry } from "@/components/nova-hall-entry";
import { readNovaHallDisplayCatalog } from "@/lib/nova-hall-display-catalog";
import { educationAlternates } from "@/lib/education-publication";
import { approvedAoyuArtEnabled } from "@/lib/nova-hall-art";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") return {};
  const title = locale === "zh" ? "启明堂 NOVA HALL" : "NOVA HALL · PHOENIX NOVA";
  const description = locale === "zh"
    ? "启明堂以课程、导师与 ASKWISE 学习支持，陪伴学生探索、思考与成长。"
    : "NOVA HALL brings courses, tutor support and ASKWISE together for learning, exploration and growth.";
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
  // Commercial first release: public course/service presentation only.
  // Preserve the Meta login adapter for its separately accepted release.
  // No environment variable or forwarded header activates it here.
  const settings: Record<string, unknown> = {};
  const catalog = await readNovaHallDisplayCatalog(undefined);
  return <NovaHallEntry locale={locale} approvedArt={await approvedAoyuArtEnabled(settings)} catalog={catalog} />;
}
