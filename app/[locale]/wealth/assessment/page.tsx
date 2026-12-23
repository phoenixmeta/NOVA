import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WealthFrame } from "@/components/wealth-landing";
import { WealthLiveAssessment } from "@/components/wealth-live-assessment";
import { isWealthSurface } from "@/lib/wealth-surface";
import { wealthMetadata } from "@/lib/wealth-metadata";
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") return {};
  return wealthMetadata(
    locale,
    locale === "zh"
      ? "家庭财富罗盘｜家庭资金情景评估"
      : "Wealth Compass | Family funding scenarios",
    locale === "zh"
      ? "以用户输入的家庭资金假设，查看生活、教育、居留和退休情景。"
      : "Use your household funding assumptions to review living, education, residency and retirement scenarios.",
    "assessment",
  );
}
export default async function AssessmentPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  const standalone = await isWealthSurface();
  return (
    <WealthFrame
      locale={locale}
      path={standalone ? "/compass" : "/assessment"}
      standalone={standalone}
    >
      <WealthLiveAssessment locale={locale} />
    </WealthFrame>
  );
}
