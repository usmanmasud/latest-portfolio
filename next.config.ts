import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/noor", destination: "/noor.html" }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
