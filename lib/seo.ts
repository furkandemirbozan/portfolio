// SEO helpers (T23). Site URL, locale-aware paths and hreflang alternates.
// Used by the root layout metadata, sitemap, robots, OG images and the share UI.
import type { Metadata } from "next";
import { routing, type AppLocale } from "@/i18n/routing";

/**
 * Temporary placeholder until the deploy agent sets NEXT_PUBLIC_SITE_URL.
 * Keep in sync with scripts/site-url.mjs (QR generator).
 */
export const PLACEHOLDER_SITE_URL = "https://furkandemirbozan.vercel.app";

function normalize(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return PLACEHOLDER_SITE_URL;
  try {
    const u = new URL(value);
    return `${u.origin}${u.pathname.replace(/\/+$/, "")}`;
  } catch {
    return PLACEHOLDER_SITE_URL;
  }
}

/** Absolute site origin without trailing slash, e.g. `https://example.com`. */
export const siteUrl = normalize(process.env.NEXT_PUBLIC_SITE_URL);

/** Open Graph locale codes. */
export const ogLocale: Record<AppLocale, string> = { tr: "tr_TR", en: "en_US" };

/**
 * Public path for a locale (localePrefix "as-needed": tr has no prefix).
 * `path` is locale-less and starts with "/" ("/" or "/projects/lotlist").
 */
export function localePath(path: string, locale: AppLocale): string {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  if (locale === routing.defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}

/** Absolute URL for a locale-less path in the given locale. */
export function absoluteUrl(path: string, locale: AppLocale): string {
  const p = localePath(path, locale);
  return p === "/" ? `${siteUrl}/` : `${siteUrl}${p}`;
}

/** hreflang map: { tr: "/…", en: "/en/…", "x-default": "/…" } (relative to metadataBase). */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localePath(path, l);
  languages["x-default"] = localePath(path, routing.defaultLocale);
  return languages;
}

/**
 * `alternates` for a page: canonical = this locale's URL + hreflang for every locale.
 * Pages other than the home MUST set this in their generateMetadata, otherwise they
 * inherit the root layout's home canonical. Example (project detail):
 *   alternates: pageAlternates(`/projects/${slug}`, lang)
 */
export function pageAlternates(path: string, locale: AppLocale): NonNullable<Metadata["alternates"]> {
  return { canonical: localePath(path, locale), languages: languageAlternates(path) };
}
