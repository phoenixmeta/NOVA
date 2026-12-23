import Link from "@/components/public-link";
import { localizedHref, type SiteLocale } from "@/lib/locale-navigation";
import { directoryGroups, directoryText } from "@/lib/site-directory";
import { wealthEntryHref } from "@/lib/wealth-surface";
import styles from "./site-chrome-v3.module.css";

export async function SiteDirectory({ locale, consultationPath, mainOrigin }: { locale: SiteLocale; consultationPath: string; mainOrigin?: string }) {
  const wealthHref = await wealthEntryHref(locale, Boolean(mainOrigin));
  function destination(path: string) {
    if (path === "/wealth") return wealthHref;
    const target = path === "/about#contact" ? consultationPath : path;
    if (target.startsWith("#")) return target;
    return `${mainOrigin ?? ""}${localizedHref(locale, target)}`;
  }

  return (
    <nav className={styles.directory} aria-label={locale === "zh" ? "页脚导航" : "Footer navigation"}>
      {directoryGroups.map(group => (
        <section className={styles.group} key={group.title[1]}>
          <h2>{directoryText(group.title, locale)}</h2>
          <ul>
            {group.items.map(item => (
              <li key={item.label[1]}>
                {item.path ? (
                  <Link href={destination(item.path)} prefetch={false}>{directoryText(item.label, locale)}</Link>
                ) : (
                  <span className={styles.pending}>
                    {directoryText(item.label, locale)}
                    <small>{locale === "zh" ? "待完善" : "Pending"}</small>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
