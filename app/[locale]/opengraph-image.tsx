import { hasLocale } from "next-intl";
import { renderOgCard, ogSize } from "@/components/share/og-template";
import { brand } from "@/config/brand";
import { routing } from "@/i18n/routing";
import { getSite } from "@/lib/content";
import { localePath } from "@/lib/seo";

// Home OG card per locale (also the fallback for every page below [locale]).
export const alt = `${brand.personName} — ${brand.role}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const site = getSite();
  return renderOgCard({
    eyebrow: site.title[locale].toLocaleUpperCase(locale),
    title: brand.personName,
    body: site.hero.headline[locale] + " " + site.seo.description[locale],
    path: localePath("/", locale),
    meta: site.location[locale],
  });
}
