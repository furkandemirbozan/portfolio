import { defineRouting } from "next-intl/routing";

/**
 * Locale routing (ADR in tasks/06-build-log.md → T20):
 * - `tr` is the default and has NO prefix:   /            /projects/lotlist
 * - `en` is always prefixed:                 /en          /en/projects/lotlist
 * - `/tr/...` redirects to the prefix-less URL (next-intl "as-needed").
 */
export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  localePrefix: "as-needed",
  // The site is TR-first; do not auto-redirect visitors based on Accept-Language
  // so that `/` is always the canonical Turkish page (shareable / QR-stable).
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
