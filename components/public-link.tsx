import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";

import { isNovaPage } from "@/lib/public-route-policy";

type Props = LinkProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

export default function PublicLink({ href, children, className, id, ...props }: Props) {
  if (typeof href === "string" && /^https:\/\/(?:www\.)?phoenixnova\.com\.cn\//.test(href)) {
    const url = new URL(href);
    if (isNovaPage(url.pathname)) href = url.pathname + url.search + url.hash;
  }
  if (typeof href === "string" && (href.startsWith("#") ||
      (href.startsWith("/") && !href.startsWith("//") && isNovaPage(href.split(/[?#]/, 1)[0] ?? "")) ||
      /^https:\/\//.test(href))) {
    return <Link href={href} className={className} id={id} {...props}>{children}</Link>;
  }
  return <span className={className} id={id}>{children}</span>;
}
