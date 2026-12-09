// Product storage. Source of truth at runtime: one `products.json` document in Vercel Blob.
// Fallbacks (never throw at build time):
//   - no BLOB_READ_WRITE_TOKEN → local `.data/products.json` if it exists, else content/projects.ts
//   - writes without a token only go to `.data/` in dev (or when LOCAL_PRODUCTS_FILE=1 for local tests)
import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { get, put } from "@vercel/blob";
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
    // Origin read (useCache: false): the public CDN keeps serving the previous products.json for a
    // while after an overwrite — and ignores cache-busting query strings — which made a just-created
    // product 404 and the sidebar lag until a later reload.
    const res = await get(BLOB_PATH, { access: "public", useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return null;
    const data = JSON.parse(await new Response(res.stream).text()) as unknown;
    return Array.isArray(data) ? (data as Project[]) : null;
  } catch {
    return null;
  }
}

/**
 * Cached read (tag `products`); invalidated by every mutation.
 * `use cache: remote` = one cache shared by every server instance (Vercel provides the handler).
 * Plain `use cache` is per-instance memory: a mutation only cleared the instance that handled it,
 * so other instances kept re-rendering pages (sidebar!) with the deleted/old product.
 */
export async function getAllProducts(): Promise<Project[]> {
  "use cache: remote";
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
      // Nothing reads products.json through the CDN anymore (see readBlob); keep edge copies short.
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
