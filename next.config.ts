import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `next build` writes a fully static site to out/.
  output: "export",
  // /about -> /about/index.html, which any static host can serve.
  trailingSlash: true,
  // The default image optimizer needs a server.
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
