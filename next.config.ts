import type { NextConfig } from "next";

// cacheComponents is off on purpose: the demo shows classic SSG/SSR/ISR route config.
const nextConfig: NextConfig = {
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
