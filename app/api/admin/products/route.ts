import { NextResponse } from "next/server";
import { fail, gate, invalidate, jsonBody } from "@/lib/products/api";
import { readFresh, writeProducts } from "@/lib/products/store";
import { buildProject } from "@/lib/products/validate";

// Create. Auth: `x-admin-password` header, checked server-side against ADMIN_PASSWORD.
export async function POST(req: Request) {
  const blocked = await gate(req);
  if (blocked) return blocked;
  const all = await readFresh();
  const built = buildProject(await jsonBody(req), all, null);
  if (!built.ok) return fail(400, "invalid", built.errors);
  await writeProducts([...all, built.project]);
  invalidate();
  return NextResponse.json({ ok: true, slug: built.project.slug }, { status: 201 });
}
