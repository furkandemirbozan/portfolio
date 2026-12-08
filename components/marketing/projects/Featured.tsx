import { ArrowRight, CornerDownRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { getChildProjects, getFeatured, getSite, projectTitle, t, type Locale, type Project } from "@/lib/content";
import { tone } from "@/lib/utils";
import { PinnedChapters, type Chapter } from "./PinnedChapters";
import { ProjectVisual } from "./ProjectVisual";
import { projectStatus } from "./strings";

const pad = (n: number) => String(n).padStart(2, "0");

/** "Öne çıkanlar" — the four featured products as the page's moment (pinned chapters). */
export async function Featured() {
  const locale = (await getLocale()) as Locale;
  const ta = await getTranslations("actions");
  const site = getSite();
  const featured = getFeatured();

  const chapters: Chapter[] = featured.map((p, i) => ({
    id: p.slug,
    head: <Head project={p} index={i + 1} locale={locale} />,
    body: <Body project={p} locale={locale} inspect={ta("inspect")} family={getChildProjects(p.slug)} />,
    // Lotlist's first screen is already the hero's picture: the chapter shows its second one.
    visual: (
      <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden className="group block">
        <ProjectVisual project={p} locale={locale} variant="thumb" imageIndex={p.slug === "lotlist" ? 1 : 0} />
      </Link>
    ),
  }));

  return (
    <PinnedChapters
      heading={
        <h2 id="featured-title" className="text-h2">
          {t(site.sections.featured, locale)}
        </h2>
      }
      chapters={chapters}
    />
  );
}

function Head({ project, index, locale }: { project: Project; index: number; locale: Locale }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-index flex items-center gap-2 text-fg-muted">
        <span>{pad(index)}</span>
        <span aria-hidden className="tone-dot size-1.5" style={tone(project.accent)} />
        <span className="text-meta">{project.category[locale]}</span>
      </p>
      <h3 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-medium tracking-[-0.03em]">
        <Link href={`/projects/${project.slug}`} className="hover:text-accent-text">
          {projectTitle(project, locale)}
        </Link>
      </h3>
    </div>
  );
}

function Body({
  project,
  locale,
  inspect,
  family,
}: {
  project: Project;
  locale: Locale;
  inspect: string;
  family: Project[];
}) {
  const st = projectStatus(project, locale);
  return (
    <div className="flex flex-col gap-4 pt-3">
      <p className="max-w-[46ch] text-[16px] leading-relaxed text-pretty text-fg-muted">{project.i18n[locale].pitch}</p>
      <div className="flex flex-wrap items-center gap-2">
        {st.isLive ? <Badge status="live">{st.labels.live}</Badge> : null}
        {st.isOpen ? <Badge status="open">{st.labels.open}</Badge> : null}
        {st.isPrivate ? <Badge status="private">{st.labels.private}</Badge> : null}
      </div>
      <div className="flex flex-wrap items-center gap-x-6">
        <Link href={`/projects/${project.slug}`} className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent-text">
          <span className="link">{inspect}</span>
          <span className="sr-only">: {projectTitle(project, locale)}</span>
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
        </Link>
        {family.map((c) => (
          <Link
            key={c.slug}
            href={`/projects/${c.slug}`}
            className="inline-flex min-h-11 items-center gap-2 text-[14px] text-fg-muted hover:text-fg"
          >
            <CornerDownRight aria-hidden className="size-3.5 text-fg-subtle" />
            <span className="font-medium text-fg">+ {projectTitle(c, locale)}</span>
            {c.tagline ? <span>— {c.tagline[locale]}</span> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
