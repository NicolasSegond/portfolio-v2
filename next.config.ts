import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The three GSB projects became one page: keep their old links working
  async redirects() {
    return [
      { source: "/projets/:slug(gsb-extranet|gsb-mobile|gsb-lourd)", destination: "/projets/gsb", permanent: true },
    ];
  },
};

export default nextConfig;
