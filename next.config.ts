import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Response hardening for every route. The CSP is deliberately minimal (no script-src/style-src):
// a full script policy would need nonces/hashes for the inline theme/boot scripts and Next's runtime.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
];

const defaultPageExtensions = ["tsx", "ts", "jsx", "js"];

export default function config(phase: string): NextConfig {
  const nextConfig: NextConfig = {
    cacheComponents: true,
    // Owner-uploaded product images live in Vercel Blob (public store).
    images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
    partialPrefetching: true,
    // `page.dev.tsx` routes (e.g. /dev/glyphs) exist only under `next dev`; production builds skip them.
    pageExtensions:
      phase === PHASE_DEVELOPMENT_SERVER ? ["dev.tsx", ...defaultPageExtensions] : defaultPageExtensions,
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
    async headers() {
      return [{ source: "/:path*", headers: securityHeaders }];
    },
  };
  return withNextIntl(nextConfig);
}
