import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { checkAdmin } from "./auth";
import { PRODUCTS_TAG, canWrite } from "./store";

export const fail = (status: number, error: string, errors?: string[]) =>
  NextResponse.json({ error, errors }, { status, headers: { "Cache-Control": "no-store" } });

/** Auth + storage gate shared by every mutation. Returns a Response when the request must stop. */
export async function gate(req: Request): Promise<Response | null> {
  const auth = await checkAdmin(req);
  if (!auth.ok) return fail(auth.status, auth.error);
  if (!canWrite()) return fail(503, "storage-not-configured");
  return null;
}

export function invalidate() {
  revalidateTag(PRODUCTS_TAG, { expire: 0 });
  revalidatePath("/", "layout");
}

export async function jsonBody(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
