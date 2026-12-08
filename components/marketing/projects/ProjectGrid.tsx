import { getLocale } from "next-intl/server";
import { getChildProjects, getOtherProjects, type Locale } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

/**
 * Remaining products/projects (featured ones live in #featured above, so they are not
 * repeated here). Filter bar (05 §6) deferred — see 06-build-log "Faz 5 tamamlama".
 */
export async function ProjectGrid() {
  const locale = (await getLocale()) as Locale;
  const others = await getOtherProjects();
  const families = await Promise.all(others.map((p) => getChildProjects(p.slug)));
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {others.map((p, i) => (
        <li key={p.slug}>
          <ProjectCard project={p} locale={locale} family={families[i]} />
        </li>
      ))}
    </ul>
  );
}
