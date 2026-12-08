import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Single proxy entry (Next 16 renamed middleware → proxy). When auth arrives,
// compose it here around the intl handler (design doc §11.2).
export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, Vercel internals, files with an extension and
  // OG image routes (metadata emits /tr/…/opengraph-image; the as-needed redirect would 307 it).
  matcher: "/((?!api|_next|_vercel|.*opengraph-image|.*\\..*).*)",
};
