import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FamilyCenterPublicShell } from "@/components/family-center-public-shell";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Family Center | Family OS" : "家庭中心 | Family OS",
    robots: { index: false, follow: false, nocache: true, noarchive: true },
  };
}

export default async function FamilyCenterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  return <FamilyCenterPublicShell locale={locale} />;
}
