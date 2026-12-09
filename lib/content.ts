// Typed accessors over content/ (written by the content agent — do not edit content/ from here).
// Sections and pages read data ONLY through this module so the source can move later
// (CMS, packages/content) without touching components.
import type { Project } from "@/content/projects";
import { getAllProducts, readFresh } from "@/lib/products/store";
import { site } from "@/content/site";
import { experience, education, timelineLabels } from "@/content/experience";
import { skillGroups, skillNameEn } from "@/content/skills";
import type { Locale, Localized } from "@/content/types";

export type { Project } from "@/content/projects";
export type { Locale, Localized } from "@/content/types";
export { isTodo } from "@/content/types";

const byOrder = (a: Project, b: Project) => a.order - b.order;

/** All projects, ordered by `order` (importance, not alphabetical). */
export async function getProjects(): Promise<Project[]> {
  return [...(await getAllProducts())].sort(byOrder);
}

/** Featured projects (hero shelf / featured section), ordered. */
export async function getFeatured(): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.featured);
}

/**
 * Non-featured, top-level projects, ordered. Children (`parent` set, T41) are not listed on
 * their own — they appear under their parent (sidebar, parent card, parent detail page).
 */
export async function getOtherProjects(): Promise<Project[]> {
  return (await getProjects()).filter((p) => !p.featured && !p.parent);
}

/** Products that belong to `slug` (its family), ordered. */
export async function getChildProjects(slug: string): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.parent === slug);
}

/** The parent product of a child project, if any. */
export async function getParentProject(p: Project): Promise<Project | undefined> {
  return p.parent ? getProject(p.parent) : undefined;
}

/** Project title in the active locale (EN falls back to the TR/brand title). */
export function projectTitle(p: Project, locale: Locale): string {
  return locale === "en" ? (p.titleEn ?? p.title) : p.title;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getAllProducts()).find((p) => p.slug === slug);
}

/** Build-time only (generateStaticParams): plain read, no request APIs. */
export async function getProjectSlugs(): Promise<string[]> {
  return (await readFresh()).map((p) => p.slug);
}

/**
 * Previous / next project (wraps around) for the detail page footer.
 * Children are NOT skipped: their `order` places them right after their parent
 * (Lotlist → FD Portföy → Shorts Factory …), so the family reads as one run (T41).
 * With exactly 2 projects prev === next → only `next` is returned (no duplicate card);
 * with 1 project there is nothing to link to.
 */
export async function getAdjacentProjects(slug: string): Promise<{ prev: Project | null; next: Project } | null> {
  const list = await getProjects();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1 || list.length < 2) return null;
  const next = list[(i + 1) % list.length];
  const prev = list[(i - 1 + list.length) % list.length];
  return { prev: prev.slug === next.slug ? null : prev, next };
}

export function getSite() {
  return site;
}

export function getExperience() {
  return { experience, education, labels: timelineLabels };
}

export function getSkills() {
  return { groups: skillGroups, nameEn: skillNameEn };
}

/** Pick the value for the active locale from a `{ tr, en }` pair. */
export function t<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}
