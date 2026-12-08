import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { Link } from "@/i18n/navigation";
import { projectTitle, type Locale, type Project } from "@/lib/content";
import { cn, tone } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";
import { projectStatus } from "./strings";

/**
 * Product card (05 §6 ProductCard in the 05b frame). The whole card is one link; hover only
 * changes the border colour (ease-hover) + press scale — no lift/tilt in grids (05 §7.7 #9).
 */
export function ProjectCard({
  project,
  locale,
  size = "md",
  priority = false,
}: {
  project: Project;
  locale: Locale;
  size?: "lg" | "md";
  priority?: boolean;
}) {
  const copy = project.i18n[locale];
  const st = projectStatus(project, locale);
  const chips = project.stack.slice(0, size === "lg" ? 5 : 4);
  const extra = project.stack.length - chips.length;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group card pressable flex h-full flex-col overflow-hidden hover:border-border-strong"
    >
      <div aria-hidden className="pointer-events-none relative overflow-hidden border-b border-border bg-elevated">
        <div
          className={cn(
            "aspect-[16/10] overflow-hidden p-3 sm:p-4",
            project.images.length === 0 && "flex flex-col justify-center",
          )}
        >
          <ProjectVisual project={project} locale={locale} variant="thumb" priority={priority} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start gap-2">
          <span aria-hidden className="tone-dot mt-[0.3em] size-2 shrink-0 rounded-full" style={tone(project.accent)} />
          <span className="text-eyebrow text-fg-muted">{project.category[locale]}</span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <h3 className={cn(size === "lg" ? "text-[1.25rem] font-semibold tracking-[-0.02em]" : "text-h3")}>
            {projectTitle(project, locale)}
          </h3>
          <ArrowUpRight
            aria-hidden
            className="mt-1 size-4 shrink-0 text-fg-subtle transition-colors duration-200 ease-hover group-hover:text-fg"
          />
        </div>
        <p className="text-page-desc line-clamp-3 text-fg-muted">{copy.pitch}</p>
        <div className="mt-auto flex flex-col gap-3 pt-1">
          <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
            {chips.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
            {extra > 0 ? (
              <li>
                <Chip className="text-fg-muted">+{extra}</Chip>
              </li>
            ) : null}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {st.isLive ? <Badge status="live">{st.labels.live}</Badge> : null}
            {st.isOpen ? <Badge status="open">{st.labels.open}</Badge> : null}
            {st.isPrivate ? <Badge status="private">{st.labels.private}</Badge> : null}
          </div>
        </div>
      </div>
    </Link>
  );
}
