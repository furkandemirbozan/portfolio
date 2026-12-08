import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getProjectSlugs } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

// Home + every project, each in tr (no prefix) and en (/en), with hreflang alternates.
// No lastModified: `new Date()` would make the route dynamic under Cache Components.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["/", ...(await getProjectSlugs()).map((slug) => `/projects/${slug}`)];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(path, l)]));
    return routing.locales.map((locale) => ({
      url: absoluteUrl(path, locale),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? (locale === routing.defaultLocale ? 1 : 0.9) : 0.7,
      alternates: { languages: { ...languages, "x-default": absoluteUrl(path, routing.defaultLocale) } },
    }));
  });
}
