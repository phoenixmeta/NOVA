import { askPhoenixBrand } from "@/lib/askphoenix-brand";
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
    ? `了解启明堂课程、导师服务与${askPhoenixBrand.zh}学习支持入口。`
    : `Explore NOVA HALL courses, tutor support and the ${askPhoenixBrand.en} learning entry.`;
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
