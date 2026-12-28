import Link from "@/components/public-link";
import { askPhoenixBrand } from "@/lib/askphoenix-brand";
import styles from "./askphoenix-services.module.css";

type Locale = "zh" | "en";
export function AskPhoenixServices({ locale, heading: Heading = "h2" }: { locale: Locale; heading?: "h1" | "h2" }) {
  const zh = locale === "zh";
  const t = (cn: string, en: string) => zh ? cn : en;
  const planned = [
    ["AI 升学资格评估", "AI admissions eligibility"],
    ["香港身份规划", "Hong Kong identity planning"],
    ["家庭健康规划", "Family health planning"],
    ["家庭财富规划", "Family wealth planning"],
  ];
  return <section className={styles.section} aria-labelledby="askphoenix-heading" data-testid="askphoenix-services">
    <div className={styles.container}>
      <p className={styles.eyebrow}>{askPhoenixBrand.mark}</p>
      <Heading id="askphoenix-heading">{t(askPhoenixBrand.taglineZh, askPhoenixBrand.taglineEn)}</Heading>
      <p>{t("教育 · 身份 · 健康 · 财富。有问题，问凤。", "Education · Identity · Health · Wealth.")}</p>
      <p>{t("学校资料可免费查询；AI 服务尚未开放。", "School information is free to search; AI services are not open yet.")}</p>
      <ul className={styles.grid}>
        <li><Link href={`/${locale}/education/schools`}>{t("免费学校搜索", "Free school search")} ↗</Link></li>
        {planned.map(([cn, en]) => <li key={en}><span>{t(cn, en)}</span><small>{t("暂未开放", "Not yet available")}</small></li>)}
        <li><Link href={`/${locale}/family-center`}>{t("家庭中心", "Family Center")} ↗</Link><small>{t("账户服务待开放", "Account services pending")}</small></li>
        <li><Link href={`/${locale}/about#contact`}>{t("联系专业顾问", "Contact a professional adviser")} ↗</Link></li>
      </ul>
    </div>
  </section>;
}
