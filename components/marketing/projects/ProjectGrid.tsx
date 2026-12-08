import { useLocale } from "next-intl";
import { getOtherProjects, type Locale } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

/**
 * Remaining products/projects (featured ones live in #featured above, so they are not
 * repeated here). Filter bar (05 §6) deferred — see 06-build-log "Faz 5 tamamlama".
 */
export function ProjectGrid() {
  const locale = useLocale() as Locale;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {getOtherProjects().map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} locale={locale} />
        </li>
      ))}
    </ul>
  );
}
