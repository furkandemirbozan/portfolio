// Private portal session (super-app gate). Server-only.
// The password lives ONLY in the PORTAL_PASSWORD env var (Vercel project settings) — never in the
// repo or the client. The session cookie is an HMAC-signed expiry; no user data is stored.
import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

export const PORTAL_COOKIE = "fd_portal";
const MAX_AGE_S = 60 * 60 * 24 * 30; // 30 days
const MAX_FAILS = 10;
const WINDOW_MS = 15 * 60 * 1000;
const fails = new Map<string, { n: number; reset: number }>();

const sha = (s: string) => createHash("sha256").update(s).digest();

/** Signing key: PORTAL_SECRET if set, else derived from the password (rotating it logs everyone out). */
function key(): Buffer | null {
  const pw = process.env.PORTAL_PASSWORD;
  if (!pw) return null;
  return sha(`fd-portal:v1:${process.env.PORTAL_SECRET ?? ""}:${pw}`);
}

function sign(payload: string, k: Buffer) {
  return createHmac("sha256", k).update(payload).digest("base64url");
}

export function portalEnabled() {
  return Boolean(process.env.PORTAL_PASSWORD);
}

export function createToken(now = Date.now()): string | null {
  const k = key();
  if (!k) return null;
  const exp = String(Math.floor(now / 1000) + MAX_AGE_S);
  return `${exp}.${sign(exp, k)}`;
}

export function verifyToken(token: string | undefined, now = Date.now()): boolean {
  const k = key();
  if (!k || !token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp)) return false;
  if (Number(exp) * 1000 < now) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(exp, k));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function hasSession(): Promise<boolean> {
  return verifyToken((await cookies()).get(PORTAL_COOKIE)?.value);
}

export type LoginResult = { ok: true } | { ok: false; error: "wrong" | "locked" | "disabled" };

export async function checkPassword(given: string): Promise<LoginResult> {
  const expected = process.env.PORTAL_PASSWORD;
  if (!expected) return { ok: false, error: "disabled" };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const rec = fails.get(ip);
  if (rec && rec.reset > now && rec.n >= MAX_FAILS) return { ok: false, error: "locked" };
  if (timingSafeEqual(sha(given), sha(expected))) {
    fails.delete(ip);
    return { ok: true };
  }
  const cur = rec && rec.reset > now ? rec : { n: 0, reset: now + WINDOW_MS };
  cur.n += 1;
  fails.set(ip, cur);
  await new Promise((r) => setTimeout(r, 500));
  return { ok: false, error: "wrong" };
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE_S,
};
