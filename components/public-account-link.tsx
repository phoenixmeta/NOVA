export function PublicAccountLink({ locale }: { locale: "zh" | "en" }) {
  const entry = process.env.NOVA_PRIVATE_ACCOUNT_ENTRY_URL;
  if (!entry) return null;
  let url: URL;
  try { url = new URL(entry); } catch { return null; }
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
      !url.hostname.endsWith(".phoenixnova.com.cn")) return null;
  return <a href={url.href} referrerPolicy="no-referrer">{locale === "zh" ? "账户登录" : "Sign in"}</a>;
}
