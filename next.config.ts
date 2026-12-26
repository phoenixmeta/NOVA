import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [{ source: "/:locale(zh|en)/education/academy", destination: "/:locale/education/nova-hall", permanent: true }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/:locale(zh|en)/family-center/:path*", headers: [
        { key: "Cache-Control", value: "private, no-store, max-age=0" },
        { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Frame-Options", value: "DENY" },
      ] },
    ];
  },
};

export default config;
