// Product storage. Source of truth at runtime: one `products.json` document in Vercel Blob.
// Fallbacks (never throw at build time):
//   - no BLOB_READ_WRITE_TOKEN → local `.data/products.json` if it exists, else content/projects.ts
//   - writes without a token only go to `.data/` in dev (or when LOCAL_PRODUCTS_FILE=1 for local tests)
import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { list, put } from "@vercel/blob";
import { cacheLife, cacheTag } from "next/cache";
import { projects as seed, type Project } from "@/content/projects";

export const PRODUCTS_TAG = "products";
const BLOB_PATH = "products.json";
const LOCAL_FILE = path.join(process.cwd(), ".data", "products.json");

const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
export const canWriteLocally = () =>
  !hasBlob() && (process.env.NODE_ENV !== "production" || process.env.LOCAL_PRODUCTS_FILE === "1");
export const canWrite = () => hasBlob() || canWriteLocally();

async function readLocal(): Promise<Project[] | null> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8")) as Project[];
  } catch {
    return null;
  }
}

async function readBlob(): Promise<Project[] | null> {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH, limit: 5 });
    const hit = blobs.find((b) => b.pathname === BLOB_PATH);
    if (!hit) return null;
    // Unique query → never a CDN hit: right after a write, `list()`'s uploadedAt can still be the
    // previous one, so a timestamp-keyed URL could serve the old document.
    const res = await fetch(`${hit.url}?r=${Date.now()}-${Math.random().toString(36).slice(2)}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as Project[]) : null;
  } catch {
    return null;
  }
}

/** Cached read (tag `products`); invalidated by every mutation. */
export async function getAllProducts(): Promise<Project[]> {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("max");
  const stored = hasBlob() ? await readBlob() : await readLocal();
  return stored ?? seed;
}

/** Uncached read used by mutations (must see the latest document, not a cache entry). */
export async function readFresh(): Promise<Project[]> {
  const stored = hasBlob() ? await readBlob() : await readLocal();
  return stored ?? seed;
}

export async function writeProducts(all: Project[]): Promise<void> {
  const body = JSON.stringify(all, null, 2);
  if (hasBlob()) {
    await put(BLOB_PATH, body, {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });
    return;
  }
  if (!canWriteLocally()) throw new Error("storage-not-configured");
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  const tmp = `${LOCAL_FILE}.tmp`;
  await fs.writeFile(tmp, body);
  await fs.rename(tmp, LOCAL_FILE);
}

export async function putImage(file: File): Promise<string> {
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : file.type === "image/avif" ? "avif" : "jpg";
  const res = await put(`products/img.${ext}`, file, { access: "public", addRandomSuffix: true, contentType: file.type });
  return res.url;
}

export const hasBlobStore = hasBlob;
