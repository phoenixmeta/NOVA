import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./admissions-public.css";
import { LocalizedDocumentLanguage } from "@/components/health-locale-link";
export const metadata: Metadata = {
  metadataBase: new URL("https://phoenixnova.com.cn"),
  title: { default: "Phoenix Nova™", template: "%s｜Phoenix Nova™" },
  description: "Phoenix Nova™ Global Family Growth Platform",
  robots: { index: false, follow: false },
};
export default async function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  const language = (await headers()).get("x-nova-language") === "en" ? "en" : "zh-Hans";
  return <html lang={language}><body className="antialiased"><LocalizedDocumentLanguage />{children}</body></html>;
}
