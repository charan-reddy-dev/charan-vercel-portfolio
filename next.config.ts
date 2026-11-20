import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF first: the 1 MB portrait PNG ships as a ~30–60 KB responsive image.
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Note: experimental.inlineCss was measured and rejected. It embedded the stylesheet three times
  // (style tag + RSC payload) and tripled the HTML, which delayed LCP on mobile.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // Drop Next's built-in legacy polyfills (see loaders/no-polyfills.cjs).
      "**/build/polyfills/polyfill-module.js": {
        loaders: ["./loaders/no-polyfills.cjs"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
