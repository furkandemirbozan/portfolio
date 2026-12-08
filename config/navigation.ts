// Navigation config — the shell renders ONLY from here (05 §11.3, 05b §4).
// Adding a future route (e.g. /apps) is one entry with `visible: true`.
import type { Project } from "@/content/projects";
import { projectTitle } from "@/lib/content";

export type NavIcon =
  | "home"
  | "projects"
  | "what-i-do"
  | "experience"
  | "about"
  | "contact"
  | "product";

export type NavItem = {
  id: string;
  /** Locale-less href; rendered through next-intl <Link>. Anchors are `/#section-id`. */
  href: string;
  /** Key under `nav.*` in messages/*.json; omitted when `label` is a proper name. */
  labelKey?: "home" | "projects" | "whatIDo" | "experience" | "about" | "contact";
  /** Literal label (product names are not translated). */
  label?: string;
  icon: NavIcon;
  group: "explore" | "products";
  visible: boolean;
  /** Shown in the mobile bottom nav (keep ≤5). */
  mobile?: boolean;
  /** Rendered but not a link. */
  disabled?: boolean;
  /** Product slug (edit control in the sidebar). */
  slug?: string;
  /** Product tint (data-driven colour; only used as a small dot). */
  tint?: string;
  /** Sub-product rendered nested under the previous item (T41 — e.g. FD Portföy under Lotlist). */
  child?: boolean;
  /** Literal EN label when it differs from `label` (sub-product names are translated). */
  labelEn?: string;
};

export const navGroups = [
  { id: "explore", labelKey: "explore" },
  { id: "products", labelKey: "products" },
] as const;

const explore: NavItem[] = [
  { id: "home", href: "/", labelKey: "home", icon: "home", group: "explore", visible: true, mobile: true },
  { id: "projects", href: "/#projects", labelKey: "projects", icon: "projects", group: "explore", visible: true, mobile: true },
  { id: "what-i-do", href: "/#what-i-do", labelKey: "whatIDo", icon: "what-i-do", group: "explore", visible: true, mobile: true },
  { id: "experience", href: "/#experience", labelKey: "experience", icon: "experience", group: "explore", visible: true, mobile: true },
  { id: "about", href: "/#about", labelKey: "about", icon: "about", group: "explore", visible: true },
  { id: "contact", href: "/#contact", labelKey: "contact", icon: "contact", group: "explore", visible: true, mobile: true },
];

/**
 * Product entries are data-driven (owner-editable, lib/products). Top-level products that are
 * featured — or that have sub-products — get a row; their children nest right under them.
 * The "+" (new product) row is rendered by NavLinks, not listed here.
 */
export function buildProductNav(all: Project[]): NavItem[] {
  const sorted = [...all].sort((a, b) => a.order - b.order);
  const childrenOf = (slug: string) => sorted.filter((c) => c.parent === slug);
  return sorted
    .filter((p) => !p.parent && (p.featured || childrenOf(p.slug).length > 0))
    .flatMap<NavItem>((p) => [
      {
        id: `product-${p.slug}`,
        slug: p.slug,
        href: `/projects/${p.slug}`,
        label: p.title,
        labelEn: projectTitle(p, "en"),
        icon: "product",
        group: "products",
        visible: true,
        tint: p.accent,
      },
      // Family members sit right under their parent, nested (sidebar + drawer; never bottom nav).
      ...childrenOf(p.slug).map<NavItem>((c) => ({
        id: `product-${c.slug}`,
        slug: c.slug,
        href: `/projects/${c.slug}`,
        label: projectTitle(c, "tr"),
        labelEn: projectTitle(c, "en"),
        icon: "product",
        group: "products",
        visible: true,
        tint: c.accent,
        child: true,
      })),
    ]);
}

export const exploreNav: NavItem[] = explore;
