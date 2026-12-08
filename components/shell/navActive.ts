import type { ShellNavItem } from "./nav";
import { sectionToAnchor } from "./useScrollSpy";

/**
 * Active state. Real paths: locale-less pathname equals the item path.
 * Home anchors (`/#id`): scroll-spy — the section in view, mapped via sectionToAnchor.
 */
export function isActive(item: ShellNavItem, pathname: string, section: string | null = null) {
  if (item.disabled) return false;
  const anchor = section === null ? "" : (sectionToAnchor[section] ?? section);
  const hash = item.href.split("#")[1];
  if (hash !== undefined) return pathname === "/" && section !== null && anchor === hash;
  if (item.href === "/" && pathname === "/") return anchor === "";
  return item.href === pathname;
}
