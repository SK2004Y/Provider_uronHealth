/** @type {import('next').NextConfig} */
const nextConfig = {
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
  images: {
    domains: ["res.cloudinary.com"], // ✅ Image domain allowed
  },
};

module.exports = nextConfig;
