import { getLocale } from "next-intl/server";
import { getChildProjects, getFeatured, type Locale } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

/** Featured products (lotlist, shorts-factory, deskling, sinema) — large cards, 2 columns. */
export async function FeaturedProjects() {
  const locale = (await getLocale()) as Locale;
  const featured = await getFeatured();
  const families = await Promise.all(featured.map((p) => getChildProjects(p.slug)));
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {featured.map((p, i) => (
        <li key={p.slug}>
          {/* First card's image can be the LCP element on tall desktop viewports. */}
          <ProjectCard project={p} locale={locale} size="lg" priority={i === 0} family={families[i]} />
        </li>
      ))}
    </ul>
  );
}
