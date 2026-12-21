import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The opportunities database used to be a static site of .html pages. Keep its old links working.
  async redirects() {
    return [
      { source: "/opportunities/index.html", destination: "/opportunities", permanent: true },
      { source: "/opportunities/soon.html", destination: "/opportunities", permanent: true },
      { source: "/opportunities/:page.html", destination: "/opportunities/:page", permanent: true },
    ];
  },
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
