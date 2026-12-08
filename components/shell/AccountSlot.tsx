import { Lock } from "lucide-react";

/**
 * Small, unobtrusive link to the private super-app portal (separate private app/repo).
 * Shown only when NEXT_PUBLIC_PORTAL_URL is set; the portal does its own auth.
 */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL;

export function AccountSlot() {
  if (!PORTAL_URL) return null;
  return (
    <a
      href={PORTAL_URL}
      rel="nofollow"
      className="pressable inline-flex size-11 items-center justify-center rounded-control text-fg-muted hover:bg-overlay hover:text-fg lg:size-9"
    >
      <Lock aria-hidden className="size-4" />
      <span className="sr-only">Giriş</span>
    </a>
  );
}
