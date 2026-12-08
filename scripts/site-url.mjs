// Shared by generate-qr.mjs and verify-qr.mjs.
// Resolves the public site URL from NEXT_PUBLIC_SITE_URL (env or .env*.local / .env files).
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

export const PLACEHOLDER_URL = "https://furkandemirbozan.vercel.app";

function fromDotenv(root) {
  // Same precedence as Next for `next build` (production): .env.production.local > .env.local > .env.production > .env
  for (const file of [".env.production.local", ".env.local", ".env.production", ".env"]) {
    const p = join(root, file);
    if (!existsSync(p)) continue;
    const m = readFileSync(p, "utf8").match(/^\s*NEXT_PUBLIC_SITE_URL\s*=\s*["']?([^"'\r\n#]*)["']?/m);
    if (m && m[1].trim()) return m[1].trim();
  }
  return "";
}

/** @returns {{ url: string, placeholder: boolean }} */
export function resolveSiteUrl(root = process.cwd()) {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim() || fromDotenv(root);
  if (!raw) return { url: PLACEHOLDER_URL, placeholder: true };
  const u = new URL(raw); // throws on garbage → fail the build loudly
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error(`NEXT_PUBLIC_SITE_URL must be http(s): ${raw}`);
  // Canonical form: origin (+ path without trailing slash). QR encodes the bare home URL.
  const path = u.pathname.replace(/\/+$/, "");
  return { url: `${u.origin}${path}`, placeholder: false };
}
