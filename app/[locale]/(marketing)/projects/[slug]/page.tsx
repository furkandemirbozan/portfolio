import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, Lock, Mail } from "lucide-react";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { Suspense, type ReactNode } from "react";
import { brandTitle } from "@/config/brand";
import {
  ProjectVisual,
  attributionBySlug,
  projectStatus,
  projectStrings,
} from "@/components/marketing/projects";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getAdjacentProjects,
  getChildProjects,
  getParentProject,
  getProject,
  getProjectSlugs,
  getSite,
  projectTitle,
  type Locale,
  type Project,
} from "@/lib/content";
import { cn, tone } from "@/lib/utils";
import { ogLocale, pageAlternates } from "@/lib/seo";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

async function resolveLang(): Promise<Locale> {
  const locale = await rootLocale();
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const lang = await resolveLang();
  const description = project.i18n[lang].pitch;
  const alternates = pageAlternates(`/projects/${slug}`, lang);
  const name = projectTitle(project, lang);
  const title = `${name} — ${brandTitle}`;
  return {
    title: name,
    description,
    alternates,
    // A child openGraph object replaces the parent's → repeat the shared fields.
    // The image itself comes from ./opengraph-image.tsx (file convention).
    openGraph: {
      type: "article",
      siteName: brandTitle,
      locale: ogLocale[lang],
      title,
      description,
      url: typeof alternates.canonical === "string" ? alternates.canonical : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/**
 * Product page (05 §5 "Proje detayı" in the 05b frame). `params` is read inside <Suspense>
 * (Next 16 instant navigation); every known slug is still prerendered via generateStaticParams.
 * Motion: nothing on the first screen; each body block reveals once (Reveal, CSS).
 * No lightbox — gallery images open full size in a new tab.
 */
export default function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

type Strings = (typeof projectStrings)["tr"];

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const lang = await resolveLang();
  const s = projectStrings[lang];
  const copy = project.i18n[lang];
  const st = projectStatus(project, lang);
  const adjacent = getAdjacentProjects(slug);
  const attributionKey = attributionBySlug[slug];
  const attribution = attributionKey ? s[attributionKey] : null;
  // The attribution line is shown once, as a notice — not as a "highlight".
  const highlights = attribution ? copy.highlights.filter((h) => h !== attribution) : copy.highlights;
  const hasLinks = Boolean(project.links.live || project.links.repo || st.isPrivate);
  // lotlist's notice ("Login required") sits next to its live link instead.
  const headerNotice = project.notice && !project.links.live ? project.notice[lang] : null;
  const hasGallery = project.images.length > 1;
  // Product family (T41): a child links up to its parent, a parent lists its children.
  const parent = getParentProject(project);
  const familyRoot = parent ?? project;
  const family = parent ? [parent] : getChildProjects(project.slug);
  const familyTitle = s.family.replace("{name}", projectTitle(familyRoot, lang));


  const pad = (n: number) => String(n).padStart(2, "0");
  const index = getProjectSlugs().indexOf(project.slug) + 1;

  return (
    <>
      {/* ── Head: one screen — words left, links right, then the lead visual across the wrap ── */}
      <section aria-labelledby="project-title" className="hero-ground pt-[96px] pb-16 lg:pt-[120px] lg:pb-24">
        <div className="wrap">
          {parent ? (
            <nav aria-label={s.breadcrumb}>
              <ol className="text-micro flex flex-wrap items-center gap-x-2 text-fg-muted">
                <li>
                  <Link href="/#projects" className="inline-flex min-h-11 items-center gap-1.5 hover:text-fg">
                    <ArrowLeft aria-hidden className="size-3.5" />
                    {s.allProjects}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/projects/${parent.slug}`} className="inline-flex min-h-11 items-center gap-1.5 hover:text-fg">
                    <span aria-hidden className="tone-dot size-1.5" style={tone(parent.accent)} />
                    {projectTitle(parent, lang)}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-fg">
                  {projectTitle(project, lang)}
                </li>
              </ol>
            </nav>
          ) : (
            <Link href="/#projects" className="text-micro inline-flex min-h-11 items-center gap-1.5 text-fg-muted hover:text-fg">
              <ArrowLeft aria-hidden className="size-3.5" />
              {s.allProjects}
            </Link>
          )}

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-8">
              <p className="text-index flex flex-wrap items-center gap-2 text-fg-muted">
                <span>{pad(index)}</span>
                <span aria-hidden className="tone-dot size-1.5" style={tone(project.accent)} />
                <span className="text-meta">{project.category[lang]}</span>
              </p>
              <h1 id="project-title" className="text-display mt-3">
                {projectTitle(project, lang)}
              </h1>
              <p className="text-lead mt-5 max-w-[56ch] text-fg-muted">{copy.pitch}</p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end lg:pt-8 lg:text-right">
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                {st.isLive ? <Badge status="live">{st.labels.live}</Badge> : null}
                {st.isOpen ? <Badge status="open">{st.labels.open}</Badge> : null}
                {st.isPrivate ? <Badge status="private">{st.labels.private}</Badge> : null}
                {project.year ? (
                  <span className="text-micro num text-fg-muted">
                    {s.year} {project.year}
                  </span>
                ) : null}
              </div>
              {headerNotice ? <Notice className="max-w-text text-left">{headerNotice}</Notice> : null}
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={s.tech}>
            {project.stack.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>

          <div className="mt-10 sm:mt-12">
            <ProjectVisual project={project} locale={lang} variant="hero" priority />
          </div>
        </div>
      </section>

      {/* ── Body: spec sheet — mono labels left (3 cols), reading column right ── */}
      <section aria-label={s.overview} className="pb-24">
        <div className="wrap flex flex-col">
          <Row id="overview" title={s.overview}>
            <p className="text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-[1.5] font-medium tracking-[-0.01em] text-pretty">
              {copy.summary}
            </p>
          </Row>
          <div className="grid gap-x-6 border-t border-border lg:grid-cols-12">
            <div className="py-8 lg:col-span-3">
              <h2 className="text-meta text-fg-muted">
                <span id="problem">{s.problem}</span> / <span id="solution">{s.solution}</span>
              </h2>
            </div>
            <div className="grid gap-8 pb-10 sm:grid-cols-2 lg:col-span-9 lg:py-8">
              <div>
                <h3 className="text-h3">{s.problem}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-pretty text-fg-muted">{copy.problem}</p>
              </div>
              <div>
                <h3 className="text-h3">{s.solution}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-pretty text-fg-muted">{copy.solution}</p>
              </div>
            </div>
          </div>
          <Row id="highlights" title={s.highlights}>
            <ol className="flex flex-col">
              {highlights.map((h, i) => (
                <li key={h} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-border py-3 last:border-b-0 first:pt-0">
                  <span className="text-index pt-0.5 text-accent-text">{pad(i + 1)}</span>
                  <span className="text-[16px] leading-relaxed text-pretty text-fg-muted">{h}</span>
                </li>
              ))}
            </ol>
          </Row>
          <Row id="tech" title={s.tech}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {project.stack.map((t) => (
                <li key={t} className="font-mono text-[14px]">
                  {t}
                </li>
              ))}
            </ul>
          </Row>
          {family.length ? (
            <Row id="family" title={familyTitle}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {family.map((p) => (
                  <li key={p.slug}>
                    <FamilyCard project={p} lang={lang} label={parent ? s.parentProduct : s.childProduct} />
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}
          {hasGallery ? (
            <Row id="gallery" title={s.gallery}>
              <Gallery project={project} lang={lang} s={s} />
            </Row>
          ) : null}
          {hasLinks || attribution ? (
            <Row id="links" title={s.links}>
              <div className="flex flex-col gap-6">
                {hasLinks ? <Links project={project} lang={lang} s={s} st={st} /> : null}
                {attribution ? <Notice>{attribution}</Notice> : null}
              </div>
            </Row>
          ) : null}
          {adjacent ? <AdjacentNav prev={adjacent.prev} next={adjacent.next} lang={lang} s={s} /> : null}
        </div>
      </section>
    </>
  );
}

/** One spec-sheet row: mono label (3 cols) + content (9 cols), a hairline above. */
function Row({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="grid scroll-mt-20 gap-x-6 gap-y-4 border-t border-border py-8 first:border-t-0 lg:grid-cols-12">
      <h2 className="text-meta text-fg-muted lg:col-span-3">{title}</h2>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </div>
  );
}

/** Sub-card linking to another member of the product family (Lotlist ⇄ FD Portföy). */
function FamilyCard({ project, lang, label }: { project: Project; lang: Locale; label: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="lift group card flex items-start gap-3 p-4 sm:p-5">
      <span aria-hidden className="tone-dot mt-[0.55em] size-2 shrink-0" style={tone(project.accent)} />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-micro text-fg-muted">
          {label}
          {project.tagline ? ` · ${project.tagline[lang]}` : null}
        </span>
        <span className="text-h3">{projectTitle(project, lang)}</span>
        <span className="line-clamp-2 text-[14.5px] leading-relaxed text-fg-muted">{project.i18n[lang].pitch}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="mt-1 size-4 shrink-0 text-fg-subtle transition-[color,transform] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
      />
    </Link>
  );
}

function Notice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2.5 rounded-card border border-border bg-elevated px-4 py-3 text-[14px] leading-relaxed text-fg-muted",
        className,
      )}
    >
      <Info aria-hidden className="mt-[0.2em] size-4 shrink-0 text-fg-subtle" />
      <span>{children}</span>
    </p>
  );
}

function Gallery({ project, lang, s }: { project: Project; lang: Locale; s: Strings }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {project.images.map((img) => {
        const w = img.width ?? 1200;
        const h = img.height ?? 800;
        const tall = h / w > 1.2;
        return (
          <li key={img.src}>
            <a
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${img.alt[lang]} — ${s.openImage} ${s.external}`}
              className="lift zoom-frame block rounded-frame border border-border bg-elevated"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt[lang]}
                  width={w}
                  height={h}
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
                  className={cn("zoom size-full", tall ? "object-cover object-top" : "object-contain p-3")}
                />
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Links({
  project,
  lang,
  s,
  st,
}: {
  project: Project;
  lang: Locale;
  s: Strings;
  st: ReturnType<typeof projectStatus>;
}) {
  const email = getSite().email;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(`${s.demoSubject}: ${projectTitle(project, lang)}`)}`;
  const primaryTaken = Boolean(project.links.live);
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {project.links.live ? (
          <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "primary" })}>
            {st.labels.live}
            <span className="sr-only"> {s.external}</span>
            <ArrowUpRight aria-hidden />
          </a>
        ) : null}
        {/* Repo link only when the data has one — private/internal work never does. */}
        {project.links.repo ? (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: primaryTaken ? "secondary" : "primary" })}
          >
            GitHub
            <span className="sr-only"> {s.external}</span>
            <ArrowUpRight aria-hidden />
          </a>
        ) : null}
        {st.isPrivate ? (
          <a href={mailto} className={buttonClasses({ variant: primaryTaken ? "secondary" : "primary" })}>
            <Mail aria-hidden />
            {s.requestDemo}
          </a>
        ) : null}
      </div>
      {project.links.live && project.notice ? (
        <p className="text-micro mt-3 inline-flex items-center gap-1.5 text-fg-muted">
          <Lock aria-hidden className="size-3" />
          {project.notice[lang]}
        </p>
      ) : null}
      {st.isPrivate ? (
        <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-fg-muted">
          {project.status === "internal" ? s.internalNote : s.privateNote}
        </p>
      ) : null}
    </div>
  );
}

function AdjacentNav({ prev, next, lang, s }: { prev: Project | null; next: Project; lang: Locale; s: Strings }) {
  const item = (p: Project, dir: "prev" | "next") => (
    <Link
      href={`/projects/${p.slug}`}
      className={cn("lift card flex min-w-0 flex-col gap-1.5 p-4 sm:p-5", dir === "next" && "sm:items-end sm:text-right")}
    >
      <span className="text-micro inline-flex items-center gap-1.5 text-fg-muted">
        {dir === "prev" ? <ArrowLeft aria-hidden className="size-3.5" /> : null}
        {dir === "prev" ? s.prev : s.next}
        {dir === "next" ? <ArrowRight aria-hidden className="size-3.5" /> : null}
      </span>
      <span className="text-h3 inline-flex max-w-full items-center gap-2">
        <span aria-hidden className="tone-dot size-2 shrink-0" style={tone(p.accent)} />
        <span className="truncate">{projectTitle(p, lang)}</span>
      </span>
      <span className="line-clamp-1 text-[14px] text-fg-muted">{p.category[lang]}</span>
    </Link>
  );
  return (
    <nav aria-label={prev ? `${s.prev} / ${s.next}` : s.next} className="mt-8 border-t border-border pt-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? item(prev, "prev") : <div aria-hidden className="hidden sm:block" />}
        {item(next, "next")}
      </div>
    </nav>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden className="wrap pt-[96px] lg:pt-[120px]">
      <div className="h-3 w-24 rounded bg-overlay" />
      <div className="mt-8 mb-3 h-3 w-40 rounded bg-overlay" />
      <div className="h-10 w-72 max-w-full rounded bg-overlay" />
      <div className="mt-4 h-4 w-full max-w-text rounded bg-overlay" />
      <div className="mt-10 aspect-[16/9] w-full max-w-[64rem] rounded-card bg-overlay" />
    </div>
  );
}
