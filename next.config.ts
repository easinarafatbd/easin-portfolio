import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // static site: `next build` writes plain files to out/, which Cloudflare serves as-is
  output: "export",
  images: { unoptimized: true },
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
