import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones/laptops on the local network load the dev server (e.g. http://192.168.0.250:3000).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*", "*.local"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
