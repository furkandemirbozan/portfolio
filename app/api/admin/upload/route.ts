import { NextResponse } from "next/server";
import { fail, gate } from "@/lib/products/api";
import { hasBlobStore, putImage } from "@/lib/products/store";

const TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/avif"]);
const MAX_BYTES = 4 * 1024 * 1024; // Vercel function body limit is 4.5 MB

export async function POST(req: Request) {
  const blocked = await gate(req);
  if (blocked) return blocked;
  if (!hasBlobStore()) return fail(503, "blob-not-configured");
  let file: unknown;
  try {
    file = (await req.formData()).get("file");
  } catch {
    return fail(400, "invalid");
  }
  if (!(file instanceof File) || !TYPES.has(file.type)) return fail(400, "invalid-type");
  if (file.size > MAX_BYTES) return fail(413, "too-large");
  return NextResponse.json({ url: await putImage(file) }, { status: 201 });
}
