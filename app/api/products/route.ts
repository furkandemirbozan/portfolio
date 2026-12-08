import { NextResponse } from "next/server";
import { readFresh } from "@/lib/products/store";

// Public site data (same content the pages render); used by the lazy admin dialog.
export async function GET() {
  return NextResponse.json(await readFresh(), { headers: { "Cache-Control": "no-store" } });
}
