import { Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * Small, unobtrusive entry to the private super-app portal (/giris → /apps).
 * The gate itself is server-side (lib/portal/session.ts); this is only a link.
 */
export function AccountSlot() {
  return (
    <Link
      href="/giris"
      prefetch={false}
      className="pressable inline-flex size-11 items-center justify-center rounded-control text-fg-muted hover:bg-overlay hover:text-fg lg:size-9"
    >
      <Lock aria-hidden className="size-4" />
      <span className="sr-only">Giriş</span>
    </Link>
  );
}
