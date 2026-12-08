import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { renderOgCard, ogSize } from "@/components/share/og-template";
import { brand } from "@/config/brand";
import { routing } from "@/i18n/routing";
import { getProject, getProjectSlugs, projectTitle } from "@/lib/content";
import { localePath } from "@/lib/seo";

// Project OG card (T23 owns only this file in the route).
export const alt = `Project — ${brand.personName}`;
export const size = ogSize;
export const contentType = "image/png";

// Emit locale × slug so every card is prerendered at build time. With slug only, the route
// rendered on request and the font readFile tripped Cache Components' uncached-IO check (500 on cold start).
export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const project = await getProject(slug);
  if (!project) notFound();
  return renderOgCard({
    eyebrow: project.category[locale].toLocaleUpperCase(locale),
    title: projectTitle(project, locale),
    body: project.i18n[locale].pitch,
    path: localePath(`/projects/${slug}`, locale),
    meta: project.stack.slice(0, 4).join(" · "),
    tone: project.accent,
    byline: true,
  });
}
