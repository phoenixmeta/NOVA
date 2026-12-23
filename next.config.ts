import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [{ source: "/:locale(zh|en)/education/academy", destination: "/:locale/education/nova-hall", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default config;
