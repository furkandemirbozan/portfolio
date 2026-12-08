// Server-only password check for admin mutations. The password lives ONLY in the
// ADMIN_PASSWORD env var (Vercel project settings); it is never stored in the repo or the client.
import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

const sha = (s: string) => createHash("sha256").update(s).digest();
const MAX_FAILS = 10;
const WINDOW_MS = 15 * 60 * 1000;
// In-memory per-instance counter: friction against guessing, not a hard guarantee on serverless.
const fails = new Map<string, { n: number; reset: number }>();

function ip(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export type AuthResult = { ok: true } | { ok: false; status: 401 | 429 | 503; error: string };

export async function checkAdmin(req: Request): Promise<AuthResult> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { ok: false, status: 503, error: "admin-disabled" };
  const key = ip(req);
  const now = Date.now();
  const rec = fails.get(key);
  if (rec && rec.reset > now && rec.n >= MAX_FAILS) return { ok: false, status: 429, error: "too-many-attempts" };

  const given = req.headers.get("x-admin-password") ?? "";
  if (timingSafeEqual(sha(given), sha(expected))) {
    fails.delete(key);
    return { ok: true };
  }
  const cur = rec && rec.reset > now ? rec : { n: 0, reset: now + WINDOW_MS };
  cur.n += 1;
  fails.set(key, cur);
  await new Promise((r) => setTimeout(r, 500));
  return { ok: false, status: 401, error: "wrong-password" };
}
