import type { NextConfig } from "next";

/**
 * Stage 1 (frontend only).
 *
 * Product and project photography is served from KNT Creations' existing
 * website so that the new frontend shows the company's genuine imagery.
 * In Stage 2 these images move to Firebase Storage; only `MEDIA_BASE_URL`
 * (src/lib/media.ts) and the pattern below need to change.
 */
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    /*
     * kntcreations.com serves an incomplete TLS certificate chain, which the
     * Node image optimiser rejects (UNABLE_TO_VERIFY_LEAF_SIGNATURE), so the
     * remote originals are served as-is in Stage 1. Remove this once images
     * are hosted on Firebase Storage / the project's own CDN (Stage 2).
     */
    unoptimized: true,
    qualities: [60, 75, 90],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kntcreations.com",
        pathname: "/images/**",
        search: "",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
