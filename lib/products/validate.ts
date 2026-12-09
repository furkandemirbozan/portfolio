// Server-side validation + mapping of the admin form payload to a `Project`.
import type { Project, ProjectStatus } from "@/content/projects";

export const ICONS = ["Box", "Rocket", "Film", "Wallet", "Bot", "Globe", "Smartphone", "Database", "Wrench", "Sparkles"] as const;
const STATUSES: ProjectStatus[] = ["live", "public", "private", "internal"];
const RESERVED = new Set(["new", "edit", "admin", "api", "en", "tr", "projects"]);
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const BLOB_HOST_RE = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//;

export type ProductInput = {
  title: string;
  slug: string;
  taglineTr: string;
  taglineEn?: string;
  descTr: string;
  descEn?: string;
  highlightsTr?: string[];
  highlightsEn?: string[];
  tags?: string[];
  stack?: string[];
  year?: number | null;
  categoryTr: string;
  categoryEn?: string;
  accent: string;
  icon?: string;
  status: ProjectStatus;
  parent?: string | null;
  featured?: boolean;
  order?: number;
  live?: string;
  repo?: string;
  isPrivate?: boolean;
  /** undefined = keep, null = remove, object = replace. */
  image?: { src: string; width: number; height: number } | null;
};

const str = (v: unknown, max: number): string => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v: unknown, n: number, max: number): string[] =>
  Array.isArray(v) ? v.map((x) => str(x, max)).filter(Boolean).slice(0, n) : [];

function url(v: unknown, errors: string[], name: string): string | undefined {
  const s = str(v, 300);
  if (!s) return undefined;
  try {
    const u = new URL(s);
    if (u.protocol === "http:" || u.protocol === "https:") return u.toString();
  } catch {}
  errors.push(`${name}: invalid-url`);
  return undefined;
}

/** `existing` = the product being edited (null on create). Returns the project or error codes. */
export function buildProject(
  raw: unknown,
  all: Project[],
  existing: Project | null,
): { ok: true; project: Project } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;

  const title = str(r.title, 80);
  const slug = str(r.slug, 60);
  const taglineTr = str(r.taglineTr, 160);
  const descTr = str(r.descTr, 1500);
  const categoryTr = str(r.categoryTr, 100);
  if (!title) errors.push("title: required");
  if (!taglineTr) errors.push("tagline: required");
  if (!descTr) errors.push("description: required");
  if (!categoryTr) errors.push("category: required");
  if (!SLUG_RE.test(slug) || slug.length > 60) errors.push("slug: invalid");
  else if (RESERVED.has(slug)) errors.push("slug: reserved");
  else if (all.some((p) => p.slug === slug && p.slug !== existing?.slug)) errors.push("slug: taken");
  if (existing && slug !== existing.slug) errors.push("slug: cannot-change");

  const accent = str(r.accent, 7);
  if (!HEX_RE.test(accent)) errors.push("accent: invalid");
  const status = r.status as ProjectStatus;
  if (!STATUSES.includes(status)) errors.push("status: invalid");
  const icon = ICONS.includes(r.icon as (typeof ICONS)[number]) ? (r.icon as string) : "Box";

  let year: number | null = null;
  if (r.year !== null && r.year !== undefined && r.year !== "") {
    year = Number(r.year);
    if (!Number.isInteger(year) || year < 1990 || year > 2100) errors.push("year: invalid");
  }
  const order = r.order === undefined || r.order === "" ? Math.max(0, ...all.map((p) => p.order)) + 1 : Number(r.order);
  if (!Number.isFinite(order) || order < 0 || order > 10000) errors.push("order: invalid");

  const parent = r.parent ? str(r.parent, 60) : null;
  if (parent) {
    const p = all.find((x) => x.slug === parent);
    if (!p) errors.push("parent: not-found");
    else if (parent === slug) errors.push("parent: self");
    else if (p.parent) errors.push("parent: must-be-top-level");
    else if (all.some((x) => x.parent === slug)) errors.push("parent: product-has-children");
  }

  const isPrivate = Boolean(r.isPrivate) || status === "private";
  const live = isPrivate ? undefined : url(r.live, errors, "live");
  const repo = isPrivate ? undefined : url(r.repo, errors, "repo");

  let images = existing?.images ?? [];
  if (r.image === null) images = [];
  else if (r.image && typeof r.image === "object") {
    const im = r.image as Record<string, unknown>;
    const src = str(im.src, 400);
    const w = Number(im.width);
    const h = Number(im.height);
    if (!BLOB_HOST_RE.test(src) || !(w > 0 && w <= 8000) || !(h > 0 && h <= 8000)) errors.push("image: invalid");
    else images = [{ src, width: Math.round(w), height: Math.round(h), alt: { tr: title, en: title } }];
  }

  // Featured products run in the home scroll showcase → a real image is required there.
  // Legacy featured products that already ship a built-in mockup (featured, no image) are exempt.
  const wantsFeatured = !parent && Boolean(r.featured);
  const legacyMockup = Boolean(existing?.featured && !existing.images.length);
  if (wantsFeatured && !images.length && !legacyMockup) errors.push("image: required-for-featured");

  if (errors.length) return { ok: false, errors };

  const taglineEn = str(r.taglineEn, 160) || taglineTr;
  const descEn = str(r.descEn, 1500) || descTr;
  const hlTr = list(r.highlightsTr, 12, 240);
  const hlEn = list(r.highlightsEn, 12, 240);
  const project: Project = {
    ...(existing ?? { i18n: undefined as never }),
    slug,
    title,
    featured: parent ? false : Boolean(r.featured),
    order,
    status: isPrivate ? "private" : status,
    category: { tr: categoryTr, en: str(r.categoryEn, 100) || categoryTr },
    tags: list(r.tags, 12, 40),
    stack: list(r.stack, 20, 40),
    accent,
    year,
    links: { ...(live ? { live } : {}), ...(repo ? { repo } : {}) },
    icon,
    parent: parent ?? undefined,
    tagline: { tr: taglineTr, en: taglineEn },
    images,
    i18n: {
      tr: {
        pitch: taglineTr,
        summary: descTr,
        problem: existing?.i18n.tr.problem ?? "",
        solution: existing?.i18n.tr.solution ?? "",
        highlights: hlTr,
      },
      en: {
        pitch: taglineEn,
        summary: descEn,
        problem: existing?.i18n.en.problem ?? "",
        solution: existing?.i18n.en.solution ?? "",
        highlights: hlEn.length ? hlEn : hlTr,
      },
    },
  };
  if (!parent) delete project.parent;
  return { ok: true, project };
}

/** Slugs that cannot be deleted because other products hang under them. */
export const childrenOf = (all: Project[], slug: string) => all.filter((p) => p.parent === slug);
