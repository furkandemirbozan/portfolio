import { ArrowUpRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import {
  getFeatured,
  getOtherProjects,
  getSite,
  projectTitle,
  t,
  type Locale,
} from "@/lib/content";
import { ProjectVisual } from "./ProjectVisual";
import { projectStatus } from "./strings";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Ürünler ve projeler" — the catalogue index: one linked row per remaining product (no, title,
 * field, stack, status, a small picture), numbered on after the featured ones, closed by the
 * empty "Coming soon" row. Rows lift 2px on hover; nothing enters on scroll.
 */
export async function ProjectIndex({ title }: { title: string }) {
  const locale = (await getLocale()) as Locale;
  const site = getSite();
  const offset = getFeatured().length;
  const projects = getOtherProjects();

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="wrap">
        <h2 id="projects-title" className="text-h2">
          {title}
        </h2>
        <ul className="mt-8 flex flex-col gap-2">
          {projects.map((p, i) => {
            const st = projectStatus(p, locale);
            return (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="lift group grid grid-cols-[minmax(0,1fr)_6rem] items-start gap-4 rounded-card border border-border bg-elevated p-4 sm:grid-cols-[3rem_minmax(0,1fr)_9rem] sm:items-center lg:grid-cols-[3rem_minmax(0,5fr)_minmax(0,5fr)_8rem] lg:gap-6 lg:py-3"
                >
                  <span className="text-index hidden text-fg-muted sm:block">
                    {pad(offset + i + 1)}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="flex items-baseline gap-2 text-[20px] font-semibold tracking-[-0.02em]">
                      <span className="text-index font-normal text-fg-muted sm:hidden">
                        {pad(offset + i + 1)}
                      </span>
                      {projectTitle(p, locale)}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 self-center text-fg-subtle transition-[color,transform] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                      />
                    </span>
                    <span className="text-meta text-fg-muted">
                      {p.category[locale]}
                    </span>
                    <span className="mt-1 text-[14.5px] leading-relaxed text-fg-muted lg:hidden">
                      {p.i18n[locale].pitch}
                    </span>
                  </span>
                  <span className="hidden min-w-0 flex-col gap-3 lg:flex">
                    <span className="line-clamp-2 text-[14.5px] leading-relaxed text-fg-muted">
                      {p.i18n[locale].pitch}
                    </span>
                    <span className="flex flex-wrap gap-2">
                      {st.isPrivate ? (
                        <Badge status="private">{st.labels.private}</Badge>
                      ) : null}
                      {st.isOpen ? (
                        <Badge status="open">{st.labels.open}</Badge>
                      ) : null}
                    </span>
                  </span>
                  <span aria-hidden className="pointer-events-none block">
                    <ProjectVisual
                      project={p}
                      locale={locale}
                      variant="thumb"
                    />
                  </span>
                  <span className="col-span-2 flex flex-wrap gap-2 sm:col-span-1 sm:col-start-2 sm:row-start-2 lg:hidden">
                    {st.isPrivate ? (
                      <Badge status="private">{st.labels.private}</Badge>
                    ) : null}
                    {st.isOpen ? (
                      <Badge status="open">{st.labels.open}</Badge>
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })}
          {site.comingSoon.enabled ? (
            <li className="grid items-start gap-4 rounded-card border border-dashed border-border-strong bg-surface p-4 sm:grid-cols-[3rem_minmax(0,1fr)] lg:gap-6 lg:py-3">
              <span className="text-index hidden text-fg-muted sm:block sm:pt-1.5">
                {pad(offset + projects.length + 1)}
              </span>
              <span className="flex flex-col gap-1">
                <span className="flex items-baseline gap-2 text-[20px] font-semibold tracking-[-0.02em]">
                  <span className="text-index font-normal text-fg-muted sm:hidden">
                    {pad(offset + projects.length + 1)}
                  </span>
                  {t(site.comingSoon.title, locale)}
                </span>
                <span className="text-[14.5px] text-fg-muted">
                  {t(site.comingSoon.body, locale)}
                </span>
              </span>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
