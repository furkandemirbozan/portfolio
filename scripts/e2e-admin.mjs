#!/usr/bin/env node
// End-to-end test of owner product management against a running PRODUCTION build
// (`next build && next start`) that uses local file storage (LOCAL_PRODUCTS_FILE=1, no Blob token).
//
//   BASE=http://localhost:3078 ADMIN_PASSWORD=<test value> node scripts/e2e-admin.mjs
//
// Never point this at the live site: it creates and deletes products.
const BASE = (process.env.BASE ?? "http://localhost:3078").replace(/\/$/, "");
const PW = process.env.ADMIN_PASSWORD;
if (!PW) throw new Error("ADMIN_PASSWORD (test value) is required");
if (!/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(BASE)) throw new Error("BASE must be localhost");

let failed = 0;
const ok = (name) => console.log(`  ✓ ${name}`);
const bad = (name, detail) => {
  failed++;
  console.log(`  ✗ ${name}${detail ? ` — ${detail}` : ""}`);
};
const check = (name, cond, detail) => (cond ? ok(name) : bad(name, detail));

const H = { "content-type": "application/json", "x-admin-password": PW };
const api = (method, path, body, headers = H) =>
  fetch(`${BASE}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
const page = async (path) => {
  const r = await fetch(`${BASE}${path}`, { headers: { "cache-control": "no-cache" } });
  return { status: r.status, html: await r.text() };
};
/** Sidebar product rows: <a … title="<name>" href="/projects/…"> (cards have no title attribute). */
const navHas = (html, name) =>
  [...html.matchAll(/<a [^>]*href="\/projects\/[^"]*"[^>]*>/g)].some((m) => m[0].includes(`title="${name}"`));
/** With partial prerendering a missing product streams the not-found UI (status may stay 200). */
const isNotFound = (p) => p.status === 404 || p.html.includes("NEXT_HTTP_ERROR_FALLBACK;404");
const isFound = (p) => p.status === 200 && !isNotFound(p);
const title = (html) => html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "") ?? "";

const IMG = { src: "https://e2etest.public.blob.vercel-storage.com/products/img-test.png", width: 1600, height: 1000 };
const base = (over) => ({
  title: "E2E Ürün",
  slug: "e2e-urun",
  taglineTr: "Test için eklenen ürün.",
  descTr: "Uçtan uca test açıklaması.",
  categoryTr: "Test",
  accent: "#c6d84b",
  icon: "Box",
  status: "live",
  stack: ["Next.js"],
  featured: false,
  ...over,
});

async function cleanup() {
  for (const s of ["e2e-urun", "e2e-urun-2", "e2e-one-cikan", "e2e-alt"]) await api("DELETE", `/api/admin/products/${s}`);
}

console.log(`E2E admin @ ${BASE}`);
await cleanup();

console.log("owner controls hidden from visitors");
{
  for (const path of ["/", "/projects/lotlist"]) {
    const p = await page(path);
    check(`${path}: no edit/new/remove buttons in HTML`, !/<button[^>]*aria-label="Ürünü düzenle|>Yeni ürün<|>Düzenle<|>Kaldır</.test(p.html));
  }
}

console.log("auth");
{
  const r = await api("POST", "/api/admin/products", base(), { ...H, "x-admin-password": "wrong" });
  check("wrong password → 401", r.status === 401, `got ${r.status}`);
  const r2 = await api("POST", "/api/admin/products", base(), { "content-type": "application/json" });
  check("no password → 401", r2.status === 401, `got ${r2.status}`);
}

console.log("create (not featured)");
{
  const r = await api("POST", "/api/admin/products", base());
  check("POST → 201", r.status === 201, `got ${r.status} ${await r.clone().text()}`);
  const p = await page("/projects/e2e-urun");
  check("detail page found immediately", isFound(p), `got ${p.status}`);
  check("detail page shows title", title(p.html).includes("E2E Ürün"), title(p.html));
  const en = await page("/en/projects/e2e-urun");
  check("EN detail page found", isFound(en), `got ${en.status}`);
  const home = await page("/");
  check("home lists it (projects grid)", home.html.includes("/projects/e2e-urun"));
  check("not featured → not in sidebar", !navHas(home.html, "E2E Ürün"));
  const list = await (await fetch(`${BASE}/api/products`)).json();
  check("public list has it", list.some((p) => p.slug === "e2e-urun"));
}

console.log("validation");
{
  const dup = await api("POST", "/api/admin/products", base());
  check("duplicate slug → 400", dup.status === 400, `got ${dup.status}`);
  const r = await api("POST", "/api/admin/products", base({ slug: "e2e-one-cikan", title: "E2E Öne Çıkan", featured: true }));
  const j = await r.json().catch(() => ({}));
  check("featured without image → 400", r.status === 400, `got ${r.status}`);
  check("error says image required", (j.errors ?? []).some((e) => e.includes("required-for-featured")), JSON.stringify(j));
  const reserved = await api("POST", "/api/admin/products", base({ slug: "admin" }));
  check("reserved slug → 400", reserved.status === 400, `got ${reserved.status}`);
}

console.log("create (featured, with image)");
{
  const r = await api("POST", "/api/admin/products", base({ slug: "e2e-one-cikan", title: "E2E Öne Çıkan", featured: true, image: IMG }));
  check("POST → 201", r.status === 201, `got ${r.status} ${await r.clone().text()}`);
  const p = await page("/projects/e2e-one-cikan");
  check("detail page found immediately", isFound(p), `got ${p.status}`);
  const home = await page("/");
  check("sidebar shows it immediately", navHas(home.html, "E2E Öne Çıkan"));
  check("scroll showcase includes it", /scrub-track[\s\S]*E2E Öne Çıkan/.test(home.html));
  const other = await page("/projects/lotlist");
  check("sidebar on another page shows it", navHas(other.html, "E2E Öne Çıkan"));
}

console.log("edit");
{
  const r = await api("PUT", "/api/admin/products/e2e-one-cikan", base({ slug: "e2e-one-cikan", title: "E2E Düzenlendi", featured: true }));
  check("PUT → 200 (keeps existing image)", r.status === 200, `got ${r.status} ${await r.clone().text()}`);
  const p = await page("/projects/e2e-one-cikan");
  check("detail shows new title immediately", title(p.html).includes("E2E Düzenlendi"), title(p.html));
  const home = await page("/");
  check("sidebar shows new title immediately", navHas(home.html, "E2E Düzenlendi"));
  check("old title gone from sidebar", !navHas(home.html, "E2E Öne Çıkan"));
  const rm = await api("PUT", "/api/admin/products/e2e-one-cikan", base({ slug: "e2e-one-cikan", title: "E2E Düzenlendi", featured: true, image: null }));
  check("featured + remove image → 400", rm.status === 400, `got ${rm.status}`);
  const unf = await api("PUT", "/api/admin/products/e2e-one-cikan", base({ slug: "e2e-one-cikan", title: "E2E Düzenlendi", featured: false }));
  check("un-feature → 200", unf.status === 200, `got ${unf.status}`);
  const home2 = await page("/");
  check("un-featured → leaves sidebar immediately", !navHas(home2.html, "E2E Düzenlendi"));
}

console.log("slug is immutable");
{
  const r = await api("PUT", "/api/admin/products/e2e-urun", base({ slug: "e2e-urun-2", title: "E2E Ürün 2" }));
  check("PUT with new slug → 400", r.status === 400, `got ${r.status}`);
  const r2 = await api("PUT", "/api/admin/products/e2e-urun", base({ title: "E2E Ürün 2" }));
  check("PUT same slug → 200", r2.status === 200, `got ${r2.status}`);
  check("title updated immediately", title((await page("/projects/e2e-urun")).html).includes("E2E Ürün 2"));
}

console.log("sub-product");
{
  const r = await api("POST", "/api/admin/products", base({ slug: "e2e-alt", title: "E2E Alt", parent: "lotlist" }));
  check("child POST → 201", r.status === 201, `got ${r.status} ${await r.clone().text()}`);
  check("child page found", isFound(await page("/projects/e2e-alt")));
  check("child in sidebar under parent", navHas((await page("/")).html, "E2E Alt"));
}

console.log("delete");
{
  for (const s of ["e2e-alt", "e2e-one-cikan", "e2e-urun"]) {
    const r = await api("DELETE", `/api/admin/products/${s}`);
    check(`DELETE ${s} → 200`, r.status === 200, `got ${r.status}`);
    check(`${s} page not found immediately`, isNotFound(await page(`/projects/${s}`)));
  }
  const home = await page("/");
  check("sidebar no longer lists deleted", !["E2E Alt", "E2E Düzenlendi", "E2E Ürün 2"].some((n) => navHas(home.html, n)));
  check("home no longer lists deleted", !/e2e-(alt|one-cikan|urun)/.test(home.html));
}

await cleanup();
console.log(failed ? `\n${failed} FAILED` : "\nALL PASSED");
process.exit(failed ? 1 : 0);
