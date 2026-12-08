import { Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * Small, unobtrusive "Giriş" link to /giris (showcase sign-in → private portal).
 * Shown only when NEXT_PUBLIC_PORTAL_URL is set; the portal does all auth.
 */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL;

export function AccountSlot() {
  if (!PORTAL_URL) return null;
  return (
    <Link
      href="/giris"
      prefetch={false}
      rel="nofollow"
      className="pressable inline-flex size-11 items-center justify-center rounded-control text-fg-muted hover:bg-overlay hover:text-fg lg:size-9"
    >
      <Lock aria-hidden className="size-4" />
      <span className="sr-only">Giriş</span>
    </Link>
  );
}
