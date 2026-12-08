import { useLocale } from "next-intl";
import { getChildProjects, getFeatured, type Locale } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

/** Featured products (lotlist, shorts-factory, deskling, sinema) — large cards, 2 columns. */
export function FeaturedProjects() {
  const locale = useLocale() as Locale;
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {getFeatured().map((p, i) => (
        <li key={p.slug}>
          {/* First card's image can be the LCP element on tall desktop viewports. */}
          <ProjectCard project={p} locale={locale} size="lg" priority={i === 0} family={getChildProjects(p.slug)} />
        </li>
      ))}
    </ul>
  );
}
