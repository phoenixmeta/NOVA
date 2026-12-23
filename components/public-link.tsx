import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";

const publicPage = /^\/(?:zh|en)(?:\/(?:education|identity|health|wealth|insights(?:\/[a-z0-9-]+(?:\/[a-z0-9-]+)?)?|about))?\/?$/;

type Props = LinkProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

export default function PublicLink({ href, children, className, id, ...props }: Props) {
  if (typeof href === "string" && (href.startsWith("#") ||
      (href.startsWith("/") && !href.startsWith("//") && publicPage.test(href.split(/[?#]/, 1)[0] ?? "")) ||
      /^https:\/\//.test(href))) {
    return <Link href={href} className={className} id={id} {...props}>{children}</Link>;
  }
  return <span className={className} id={id}>{children}</span>;
}
