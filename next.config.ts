import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "1";

const turbopack = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css" as const,
    },
  },
};

const nextConfig: NextConfig = pages
  ? {
      output: "export",
      basePath: "/written-practice",
      trailingSlash: true,
      images: { unoptimized: true },
      turbopack,
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      turbopack,
    };

export default nextConfig;
