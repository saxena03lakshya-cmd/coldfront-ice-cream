import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isPages ? "/coldfront-ice-cream" : "",
  assetPrefix: isPages ? "/coldfront-ice-cream/" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? "/coldfront-ice-cream" : "",
  },
  images: {
    unoptimized: true,
  },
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
