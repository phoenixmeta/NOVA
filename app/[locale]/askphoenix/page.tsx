import { askPhoenixBrand } from "@/lib/askphoenix-brand";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/v5-site";
import { AskPhoenixServices } from "@/components/askphoenix-services";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "zh" ? askPhoenixBrand.zh : askPhoenixBrand.en, robots: { index: false, follow: false } };
}
export default async function AskPhoenixPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  return <><SiteHeader locale={locale} page="askphoenix" /><main><AskPhoenixServices locale={locale} heading="h1" /></main><SiteFooter locale={locale} /></>;
}
