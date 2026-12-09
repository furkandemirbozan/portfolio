import { getLocale } from "next-intl/server";
import { getChildProjects, getFeatured, projectTitle, t, type Locale } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { ProjectVisual } from "./ProjectVisual";
import { ScrollShowcase } from "./ScrollShowcase";

const cta = { tr: "Ürünü incele", en: "View product" } as const;

/**
 * Featured products (lotlist, shorts-factory, deskling, sinema).
 * md+ with motion allowed → scroll-scrubbed sticky showcase; otherwise (mobile, reduced motion)
 * the 2-column card grid. Both are rendered; CSS (`.scrub-*` in tokens.css) shows one.
 */
export async function FeaturedProjects() {
  const locale = (await getLocale()) as Locale;
  const featured = await getFeatured();
  const families = await Promise.all(featured.map((p) => getChildProjects(p.slug)));
  return (
    <>
      <ScrollShowcase
        acts={featured.map((p) => ({
          slug: p.slug,
          title: projectTitle(p, locale),
          category: t(p.category, locale),
          pitch: t(p.i18n, locale).pitch,
          stack: p.stack,
          cta: cta[locale],
        }))}
        visuals={featured.map((p) => (
          <ProjectVisual key={p.slug} project={p} locale={locale} variant="thumb" />
        ))}
      />
      <ul className="scrub-fallback grid gap-4 md:grid-cols-2 lg:gap-5">
        {featured.map((p, i) => (
          <li key={p.slug}>
            {/* First card's image can be the LCP element on tall desktop viewports. */}
            <ProjectCard project={p} locale={locale} size="lg" priority={i === 0} family={families[i]} />
          </li>
        ))}
      </ul>
    </>
  );
}
