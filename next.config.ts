import type { NextConfig } from "next";

// GitHub Pages / Cloudflare Pages builds set EXPORT_STATIC=1. The app has no
// server-only routes, so the same code works as a purely static export.
const isStaticExport = process.env.EXPORT_STATIC === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true } : {}),
  cacheComponents: !isStaticExport,
  partialPrefetching: !isStaticExport,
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
