import { NextResponse } from "next/server";
import { fail, gate, invalidate, jsonBody } from "@/lib/products/api";
import { readFresh, writeProducts } from "@/lib/products/store";
import { buildProject, childrenOf } from "@/lib/products/validate";

type Ctx = { params: Promise<{ slug: string }> };

// Update (slug is immutable: it is the URL).
export async function PUT(req: Request, { params }: Ctx) {
  const blocked = await gate(req);
  if (blocked) return blocked;
  const { slug } = await params;
  const all = await readFresh();
  const existing = all.find((p) => p.slug === slug);
  if (!existing) return fail(404, "not-found");
  const built = buildProject(await jsonBody(req), all, existing);
  if (!built.ok) return fail(400, "invalid", built.errors);
  await writeProducts(all.map((p) => (p.slug === slug ? built.project : p)));
  invalidate();
  return NextResponse.json({ ok: true, slug });
}

// Remove. Refused while the product still has sub-products (delete or re-parent them first).
export async function DELETE(req: Request, { params }: Ctx) {
  const blocked = await gate(req);
  if (blocked) return blocked;
  const { slug } = await params;
  const all = await readFresh();
  if (!all.some((p) => p.slug === slug)) return fail(404, "not-found");
  if (childrenOf(all, slug).length) return fail(409, "has-children");
  await writeProducts(all.filter((p) => p.slug !== slug));
  invalidate();
  return NextResponse.json({ ok: true });
}
