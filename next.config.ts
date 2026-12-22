import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  images: {
    // Next 16 bắt buộc khai báo; 85 dùng cho ảnh hero, còn lại mặc định 75.
    qualities: [75, 85],
    formats: ['image/avif', 'image/webp'],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
