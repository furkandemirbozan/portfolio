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
import { ProductAdminButtons } from "@/components/admin/ProductAdminButtons";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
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

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

// Product data is read per request (lib/products/store.ts): metadata and the 404 decision need it,
// so this route renders at request time (correct status for new/deleted products).
export const instant = false;

async function resolveLang(): Promise<Locale> {
  const locale = await rootLocale();
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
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
  const project = await getProject(slug);
  if (!project) notFound();

  const lang = await resolveLang();
  const s = projectStrings[lang];
  const copy = project.i18n[lang];
  const st = projectStatus(project, lang);
  const adjacent = await getAdjacentProjects(slug);
  const attributionKey = attributionBySlug[slug];
  const attribution = attributionKey ? s[attributionKey] : null;
  // The attribution line is shown once, as a notice — not as a "highlight".
  const highlights = attribution ? copy.highlights.filter((h) => h !== attribution) : copy.highlights;
  const hasLinks = Boolean(project.links.live || project.links.repo || st.isPrivate);
  // lotlist's notice ("Login required") sits next to its live link instead.
  const headerNotice = project.notice && !project.links.live ? project.notice[lang] : null;
  const hasGallery = project.images.length > 1;
  // Product family (T41): a child links up to its parent, a parent lists its children.
  const parent = await getParentProject(project);
  const familyRoot = parent ?? project;
  const family = parent ? [parent] : await getChildProjects(project.slug);
  const familyTitle = s.family.replace("{name}", projectTitle(familyRoot, lang));

  const sections: { id: string; label: string }[] = [
    { id: "overview", label: s.overview },
    ...(copy.problem ? [{ id: "problem", label: s.problem }] : []),
    ...(copy.solution ? [{ id: "solution", label: s.solution }] : []),
    { id: "tech", label: s.tech },
    ...(highlights.length ? [{ id: "highlights", label: s.highlights }] : []),
    ...(family.length ? [{ id: "family", label: familyTitle }] : []),
    ...(hasGallery ? [{ id: "gallery", label: s.gallery }] : []),
    ...(hasLinks ? [{ id: "links", label: s.links }] : []),
  ];

  return (
    <article className="pb-8">
      {/* ── Header (first screen: no reveal) ── */}
      <header className="pt-2 sm:pt-4">
        {parent ? (
          <nav aria-label={s.breadcrumb}>
            <ol className="text-meta flex flex-wrap items-center gap-x-2 text-fg-muted">
              <li>
                <Link
                  href="/#projects"
                  className="-my-3.5 inline-flex items-center gap-1.5 py-3.5 transition-colors duration-200 ease-hover hover:text-fg"
                >
                  <ArrowLeft aria-hidden className="size-3.5" />
                  {s.allProjects}
                </Link>
              </li>
              <li aria-hidden className="text-fg-subtle">
                /
              </li>
              <li>
                <Link
                  href={`/projects/${parent.slug}`}
                  className="-my-3.5 inline-flex items-center gap-1.5 py-3.5 transition-colors duration-200 ease-hover hover:text-fg"
                >
                  <span aria-hidden className="tone-dot size-1.5 rounded-full" style={tone(parent.accent)} />
                  {projectTitle(parent, lang)}
                </Link>
              </li>
              <li aria-hidden className="text-fg-subtle">
                /
              </li>
              <li aria-current="page" className="text-fg">
                {projectTitle(project, lang)}
              </li>
            </ol>
          </nav>
        ) : (
          <Link
            href="/#projects"
            className="text-meta -my-3.5 inline-flex items-center gap-1.5 py-3.5 text-fg-muted transition-colors duration-200 ease-hover hover:text-fg"
          >
            <ArrowLeft aria-hidden className="size-3.5" />
            {s.allProjects}
          </Link>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span aria-hidden className="tone-dot size-2 rounded-full" style={tone(project.accent)} />
          <p className="text-eyebrow text-accent-text">{project.category[lang]}</p>
        </div>
        <h1 className="mt-2 text-[clamp(2rem,1.4rem+2.4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
          {projectTitle(project, lang)}
        </h1>
        <p className="text-lead mt-4 max-w-text text-fg-muted">{copy.pitch}</p>
        <ProductAdminButtons slug={project.slug} />

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {st.isLive ? <Badge status="live">{st.labels.live}</Badge> : null}
          {st.isOpen ? <Badge status="open">{st.labels.open}</Badge> : null}
          {st.isPrivate ? <Badge status="private">{st.labels.private}</Badge> : null}
          {project.year ? (
            <span className="text-meta num ml-1 text-fg-muted">
              {s.year} {project.year}
            </span>
          ) : null}
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={s.tech}>
          {project.stack.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>

        {headerNotice ? <Notice className="mt-5 max-w-text">{headerNotice}</Notice> : null}
      </header>

      {/* ── Lead visual ── */}
      <figure className="mt-8 sm:mt-10">
        <ProjectVisual project={project} locale={lang} variant="hero" priority className="mx-auto max-w-[64rem]" />
        {project.images.length === 0 ? (
          <figcaption className="text-micro mt-3 text-center text-fg-muted">{s.mockupNote}</figcaption>
        ) : null}
      </figure>

      {/* ── Body: sticky TOC (lg) + reading column ── */}
      <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label={s.onThisPage} className="hidden lg:block">
          <div className="sticky top-20">
            <p className="text-eyebrow mb-3 text-fg-muted">{s.onThisPage}</p>
            <ol className="flex flex-col gap-1 border-l border-border">
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="-ml-px block border-l border-transparent py-1 pl-3 text-[13px] text-fg-muted transition-colors duration-200 ease-hover hover:border-border-strong hover:text-fg"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="flex min-w-0 max-w-read flex-col gap-12 sm:gap-14">
          <Block id="overview" title={s.overview}>
            <p className="text-lead text-fg-muted">{copy.summary}</p>
          </Block>
          {copy.problem ? (
            <Block id="problem" title={s.problem}>
              <p className="text-lead text-fg-muted">{copy.problem}</p>
            </Block>
          ) : null}
          {copy.solution ? (
            <Block id="solution" title={s.solution}>
              <p className="text-lead text-fg-muted">{copy.solution}</p>
            </Block>
          ) : null}
          <Block id="tech" title={s.tech}>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t}>
                  <Chip className="h-7 px-2.5 text-[12px]">{t}</Chip>
                </li>
              ))}
            </ul>
          </Block>
          {highlights.length ? (
            <Block id="highlights" title={s.highlights}>
              <ul className="flex flex-col gap-3">
                {highlights.map((h) => (
                  <li key={h} className="relative pl-5 text-[15px] leading-relaxed text-pretty text-fg-muted">
                    <span
                      aria-hidden
                      className="tone-dot absolute top-[0.62em] left-0 size-1.5 rounded-full"
                      style={tone(project.accent)}
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}
          {family.length ? (
            <Block id="family" title={familyTitle}>
              <ul className="flex flex-col gap-3">
                {family.map((p) => (
                  <li key={p.slug}>
                    <FamilyCard project={p} lang={lang} label={parent ? s.parentProduct : s.childProduct} />
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}
        </div>
      </div>

      {hasGallery ? <Gallery project={project} lang={lang} s={s} /> : null}

      {hasLinks || attribution ? (
        <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
          <div aria-hidden className="hidden lg:block" />
          <div className="flex min-w-0 max-w-read flex-col gap-8">
            {hasLinks ? <Links project={project} lang={lang} s={s} st={st} /> : null}
            {attribution ? <Notice>{attribution}</Notice> : null}
          </div>
        </div>
      ) : null}

      {adjacent ? <AdjacentNav prev={adjacent.prev} next={adjacent.next} lang={lang} s={s} /> : null}
    </article>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
        <h2 id={`${id}-title`} className="text-eyebrow mb-3 text-fg-muted">
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}

/** Sub-card linking to another member of the product family (T41). */
function FamilyCard({ project, lang, label }: { project: Project; lang: Locale; label: string }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group card pressable flex items-start gap-3 p-4 hover:border-border-strong sm:p-5"
    >
      <span aria-hidden className="tone-dot mt-[0.55em] size-2 shrink-0 rounded-full" style={tone(project.accent)} />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-eyebrow text-fg-muted">
          {label}
          {project.tagline ? ` · ${project.tagline[lang]}` : null}
        </span>
        <span className="text-h3">{projectTitle(project, lang)}</span>
        <span className="line-clamp-2 text-[14px] leading-relaxed text-fg-muted">{project.i18n[lang].pitch}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="mt-1 size-4 shrink-0 text-fg-subtle transition-colors duration-200 ease-hover group-hover:text-fg"
      />
    </Link>
  );
}

function Notice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2.5 rounded-control border border-border bg-elevated px-3.5 py-3 text-[13.5px] leading-relaxed text-fg-muted",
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
    <Reveal className="mt-14 sm:mt-16">
      <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20">
        <h2 id="gallery-title" className="text-eyebrow mb-4 text-fg-muted">
          {s.gallery}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {project.images.map((img) => {
            const w = img.width ?? 1200;
            const h = img.height ?? 800;
            const tall = h / w > 1.2;
            return (
              <li key={img.src}>
                <figure className="flex h-full flex-col gap-2">
                  <a
                    href={img.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${img.alt[lang]} — ${s.openImage} ${s.external}`}
                    className="block overflow-hidden rounded-card border border-border bg-elevated transition-colors duration-200 ease-hover hover:border-border-strong"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt[lang]}
                        width={w}
                        height={h}
                        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                        className={cn("size-full", tall ? "object-cover object-top" : "object-contain p-3")}
                      />
                    </div>
                  </a>
                  <figcaption className="text-[12.5px] leading-snug text-fg-muted">{img.alt[lang]}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </section>
    </Reveal>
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
    <Reveal>
      <section id="links" aria-labelledby="links-title" className="scroll-mt-20">
        <h2 id="links-title" className="text-eyebrow mb-3 text-fg-muted">
          {s.links}
        </h2>
        <div className="flex flex-wrap items-center gap-3">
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
          <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
            {project.status === "internal" ? s.internalNote : s.privateNote}
          </p>
        ) : null}
      </section>
    </Reveal>
  );
}

function AdjacentNav({ prev, next, lang, s }: { prev: Project | null; next: Project; lang: Locale; s: Strings }) {
  const item = (p: Project, dir: "prev" | "next") => (
    <Link
      href={`/projects/${p.slug}`}
      className={cn(
        "card pressable flex min-w-0 flex-col gap-1.5 p-4 hover:border-border-strong sm:p-5",
        dir === "next" && "sm:items-end sm:text-right",
      )}
    >
      <span className="text-meta inline-flex items-center gap-1.5 text-fg-muted">
        {dir === "prev" ? <ArrowLeft aria-hidden className="size-3.5" /> : null}
        {dir === "prev" ? s.prev : s.next}
        {dir === "next" ? <ArrowRight aria-hidden className="size-3.5" /> : null}
      </span>
      <span className="text-h3 inline-flex max-w-full items-center gap-2">
        <span aria-hidden className="tone-dot size-2 shrink-0 rounded-full" style={tone(p.accent)} />
        <span className="truncate">{projectTitle(p, lang)}</span>
      </span>
      <span className="line-clamp-1 text-[13px] text-fg-muted">{p.category[lang]}</span>
    </Link>
  );
  return (
    <nav aria-label={prev ? `${s.prev} / ${s.next}` : s.next} className="mt-16 border-t border-border pt-8 sm:mt-20">
      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? item(prev, "prev") : <div aria-hidden className="hidden sm:block" />}
        {item(next, "next")}
      </div>
    </nav>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden className="pt-2 sm:pt-4">
      <div className="h-3 w-24 rounded bg-overlay" />
      <div className="mt-8 mb-3 h-3 w-40 rounded bg-overlay" />
      <div className="h-10 w-72 max-w-full rounded bg-overlay" />
      <div className="mt-4 h-4 w-full max-w-text rounded bg-overlay" />
      <div className="mt-10 aspect-[16/9] w-full max-w-[64rem] rounded-card bg-overlay" />
    </div>
  );
}
