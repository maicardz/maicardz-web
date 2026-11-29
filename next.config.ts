import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Schlankes Docker-Image: .next/standalone enthält Server und nötige node_modules.
  output: "standalone",
  cacheComponents: true,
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
