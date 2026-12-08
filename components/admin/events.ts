export type AdminRequest = { mode: "create" } | { mode: "edit" | "delete"; slug: string };
const EVENT = "product-admin";

/** Opens the (lazily loaded) product dialog from anywhere — sidebar, drawer, detail page. */
export function openProductAdmin(detail: AdminRequest) {
  window.dispatchEvent(new CustomEvent<AdminRequest>(EVENT, { detail }));
}
export const ADMIN_EVENT = EVENT;
