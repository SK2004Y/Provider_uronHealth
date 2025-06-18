import type { NextConfig } from "next";

module.exports = {
  images: {
    domains: ["res.cloudinary.com"],
  },
};

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    reactRoot: true,
    suppressHydrationWarning: true,
  },
  typescript: {
    ignoreBuildErrors: true, // ✅ allows TS errors in build
  },
  eslint: {
    ignoreDuringBuilds: true, // ✅ ignores ESLint errors in build
  },
};

export default nextConfig;
