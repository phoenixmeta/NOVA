import Link from "@/components/public-link";
import { BrandMark } from "./brand-mark";
import { SiteDirectory } from "./site-directory";
import { type SiteLocale } from "@/lib/locale-navigation";
import { healthPreviewEnabled } from "@/lib/health-compass-gate";
import styles from "./site-chrome-v3.module.css";

type Props = {
  locale: SiteLocale;
  consultationPath: string;
  brandLocale?: SiteLocale;
  compact?: boolean;
  mainOrigin?: string;
  localeHref?: string;
};

export function SiteEcosystemContent({ locale, consultationPath, brandLocale, compact, mainOrigin, localeHref }: Props) {
  const zh = locale === "zh";
  const homeHref = `${mainOrigin ?? ""}/${locale}`;

  return (
    <div data-compact-footer={compact || undefined}>
      <div className={`${styles.inner} ${styles.candidateBrand}`}>
        <BrandMark href={homeHref} label={zh ? (brandLocale === "zh" ? "凤启环球首页" : "Phoenix Nova 首页") : "Phoenix Nova home"} />
        <p className={styles.candidateTagline}>For Every Beginning.</p>
        <div className={styles.candidateMission}>
          <small>GLOBAL FAMILY GROWTH PLATFORM</small>
          <p>{zh ? "承东方之源，启全球新程。" : "Rooted in the East. Opening a global chapter."}</p>
        </div>
        {compact && healthPreviewEnabled() && (
          <Link href={`${homeHref}/compass/health`} data-testid="health-entry">
            {zh ? "健康评估预览" : "Health assessment preview"}
          </Link>
        )}
        {compact && <Link href={localeHref ?? `${mainOrigin ?? ""}/${zh ? "en" : "zh"}`}>{zh ? "EN" : "中文"}</Link>}
      </div>
      <div className={styles.candidateLandscape}>
        <div className={styles.inner}>
          <SiteDirectory locale={locale} consultationPath={consultationPath} mainOrigin={mainOrigin} />
          <div className={styles.candidateCopyright}>
            <span>凤启环球信息科技（深圳）有限公司</span>
            <span>© 2026 Phoenix Nova™ · {zh ? "版权所有" : "All Rights Reserved."}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
