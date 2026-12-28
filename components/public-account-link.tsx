export function PublicAccountLink({ locale }: { locale: "zh" | "en" }) {
  const entry = process.env.NOVA_PRIVATE_ACCOUNT_ENTRY_URL;
  const unavailable = <a href={`/${locale}/family-center#account-access`} data-testid="account-unavailable" aria-label={locale === "zh" ? "统一账户：注册及登录尚未开放" : "Unified account: sign-in and registration are not available yet"}>{locale === "zh" ? "账户" : "Account"}</a>;
  if (!entry) return unavailable;
  let url: URL;
  try { url = new URL(entry); } catch { return unavailable; }
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
      !url.hostname.endsWith(".phoenixnova.com.cn")) return unavailable;
  return <a href={url.href} referrerPolicy="no-referrer">{locale === "zh" ? "账户登录" : "Sign in"}</a>;
}
