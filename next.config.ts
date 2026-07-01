import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Case study art in /public is replaced in place; avoid long-lived optimizer cache.
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
