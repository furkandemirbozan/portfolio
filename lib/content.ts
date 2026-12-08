// Typed accessors over content/ (written by the content agent — do not edit content/ from here).
// Sections and pages read data ONLY through this module so the source can move later
// (CMS, packages/content) without touching components.
import { projects, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { experience, education, timelineLabels } from "@/content/experience";
import { skillGroups, skillNameEn } from "@/content/skills";
import type { Locale, Localized } from "@/content/types";

export type { Project } from "@/content/projects";
export type { Locale, Localized } from "@/content/types";
export { isTodo } from "@/content/types";

const byOrder = (a: Project, b: Project) => a.order - b.order;

/** All projects, ordered by `order` (importance, not alphabetical). */
export function getProjects(): Project[] {
  return [...projects].sort(byOrder);
}

/** Featured projects (hero shelf / featured section), ordered. */
export function getFeatured(): Project[] {
  return getProjects().filter((p) => p.featured);
}

/** Non-featured projects, ordered. */
export function getOtherProjects(): Project[] {
  return getProjects().filter((p) => !p.featured);
}

/** Project title in the active locale (EN falls back to the TR/brand title). */
export function projectTitle(p: Project, locale: Locale): string {
  return locale === "en" ? (p.titleEn ?? p.title) : p.title;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return getProjects().map((p) => p.slug);
}

/**
 * Previous / next project (wraps around) for the detail page footer.
 * With exactly 2 projects prev === next → only `next` is returned (no duplicate card);
 * with 1 project there is nothing to link to.
 */
export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project } | null {
  const list = getProjects();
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
