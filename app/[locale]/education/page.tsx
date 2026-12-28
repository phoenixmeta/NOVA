import { askPhoenixBrand } from "@/lib/askphoenix-brand";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { EducationPortal } from "@/components/education-portal";
import { educationAlternates } from "@/lib/education-publication";
import { normalizeSignatureQuoteSelection } from "@/lib/education-product-catalog.mjs";

type Props = { params: Promise<{ locale: string }>; searchParams?: Promise<{ signature?: string | string[] }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") return {};
  const title = locale === "zh" ? "全球教育规划与智能学习" : "Global Education Planning & Intelligent Learning";
  const description = locale === "zh" ? `让每个孩子看见更大的世界。了解 Education Compass、全球升学规划、启明堂与${askPhoenixBrand.zh}，连接课程、导师及家庭长期成长。` : `A world of opportunities. Explore Education Compass, global admissions, NOVA HALL and ${askPhoenixBrand.en} for learning, tutor support and long-term family growth.`;
  return { title, description, alternates: educationAlternates(locale), robots: { index: false, follow: false, nocache: true }, openGraph: { title: `${title}｜Phoenix Nova™`, description, type: "website", siteName: "Phoenix Nova™", locale: locale === "zh" ? "zh_CN" : "en_GB", images: [{ url: "/images/education-v3/education-hero.png", alt: title }] }, twitter: { card: "summary_large_image", title, description, images: ["/images/education-v3/education-hero.png"] } };
}
export default async function EducationPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  const signature = normalizeSignatureQuoteSelection((await searchParams)?.signature);
  // Preserve previous public SKU links; never forward unvalidated query data.
  if (signature) redirect(`/${locale}/education/consultation?signature=${signature}#education-quote-entry`);
  return <EducationPortal locale={locale} />;
}
