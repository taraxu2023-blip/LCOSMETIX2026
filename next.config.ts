import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  redirects() {
    return [
      { source: "/Resource", destination: "/single-dose-technology", permanent: true },
      { source: "/Contact-Us", destination: "/#contact", permanent: true },
    ];
  },
};
export default nextConfig;
