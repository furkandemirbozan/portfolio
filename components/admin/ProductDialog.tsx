"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { usePathname } from "@/i18n/navigation";
import type { Project } from "@/content/projects";
import { ICONS } from "@/lib/products/validate";
import type { AdminRequest } from "./events";

const L = {
  tr: {
    create: "Yeni ürün", edit: "Ürünü düzenle", del: "Ürünü kaldır", close: "Kapat", save: "Kaydet", remove: "Kaldır", cancel: "Vazgeç",
    confirm: "bu ürünü kalıcı olarak kaldırmak üzeresin. Onaylıyor musun?", password: "Yönetici parolası", title: "Ad", slug: "Slug (adres)",
    taglineTr: "Kısa açıklama (TR)", taglineEn: "Kısa açıklama (EN, isteğe bağlı)", descTr: "Açıklama (TR)", descEn: "Açıklama (EN, isteğe bağlı)",
    hlTr: "Öne çıkanlar (TR, satır başına bir)", hlEn: "Öne çıkanlar (EN, isteğe bağlı)", tags: "Etiketler (virgülle)", stack: "Teknolojiler (virgülle)",
    year: "Yıl", catTr: "Alan (TR)", catEn: "Alan (EN, isteğe bağlı)", accent: "Vurgu rengi", icon: "İkon", status: "Durum", parent: "Üst ürün",
    none: "Yok (ana ürün)", featured: "Öne çıkanlara eklensin mi?", featuredHint: "Evet: yan menüde ve ana sayfadaki kaydırmalı öne çıkanlarda görünür (görsel zorunlu). Hayır: Projeler listesinde görünür.", yes: "Evet", no: "Hayır", order: "Sıra", live: "Canlı link", repo: "Repo linki",
    priv: "Private / İstek üzerine demo (linkleri gizler)", image: "Görsel (isteğe bağlı, ≤4 MB)", imageReq: "Görsel (zorunlu — öne çıkanlar animasyonu için, ≤4 MB)", eImgReq: "Öne çıkanlara eklenecek ürün için görsel yüklemelisin.", eFeatQ: "“Öne çıkanlara eklensin mi?” sorusunu Evet ya da Hayır olarak yanıtla.", rmImage: "Mevcut görseli kaldır",
    live_: "Canlı", public_: "Açık kaynak", internal_: "Kurum içi", loading: "Yükleniyor…", saving: "Kaydediliyor…",
    e401: "Parola yanlış.", e429: "Çok fazla deneme. Biraz sonra tekrar dene.", e503: "Yönetim kapalı ya da depolama ayarlanmamış (ADMIN_PASSWORD / Blob).",
    e409: "Önce bu ürünün alt ürünlerini kaldır ya da başka ürüne taşı.", e404: "Ürün bulunamadı.", e400: "Alanları kontrol et", eNet: "Bağlantı hatası.",
  },
  en: {
    create: "New product", edit: "Edit product", del: "Remove product", close: "Close", save: "Save", remove: "Remove", cancel: "Cancel",
    confirm: "you are about to permanently remove this product. Confirm?", password: "Admin password", title: "Name", slug: "Slug (URL)",
    taglineTr: "Tagline (TR)", taglineEn: "Tagline (EN, optional)", descTr: "Description (TR)", descEn: "Description (EN, optional)",
    hlTr: "Highlights (TR, one per line)", hlEn: "Highlights (EN, optional)", tags: "Tags (comma-separated)", stack: "Stack (comma-separated)",
    year: "Year", catTr: "Category (TR)", catEn: "Category (EN, optional)", accent: "Accent colour", icon: "Icon", status: "Status", parent: "Parent product",
    none: "None (top-level)", featured: "Add to featured?", featuredHint: "Yes: shown in the sidebar and the home scroll showcase (image required). No: shown in the Projects list.", yes: "Yes", no: "No", order: "Order", live: "Live URL", repo: "Repo URL",
    priv: "Private / Demo on request (hides links)", image: "Image (optional, ≤4 MB)", imageReq: "Image (required for the featured showcase, ≤4 MB)", eImgReq: "Upload an image to add this product to featured.", eFeatQ: "Answer “Add to featured?” with Yes or No.", rmImage: "Remove current image",
    live_: "Live", public_: "Open source", internal_: "Internal", loading: "Loading…", saving: "Saving…",
    e401: "Wrong password.", e429: "Too many attempts. Try again later.", e503: "Admin disabled or storage not configured (ADMIN_PASSWORD / Blob).",
    e409: "Remove or move this product's sub-products first.", e404: "Product not found.", e400: "Check the fields", eNet: "Network error.",
  },
};

const slugify = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const csv = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

const input = "h-11 w-full rounded-control border border-border-strong bg-elevated px-3 text-base text-fg placeholder:text-fg-subtle";
const area = "w-full rounded-control border border-border-strong bg-elevated px-3 py-2.5 text-base text-fg";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] font-medium text-fg-muted">
      {label}
      {children}
    </label>
  );
}
function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-11 items-center gap-3 text-[14px] text-fg">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[var(--accent)]" />
      {label}
    </label>
  );
}

type Form = Record<string, string>;

export default function ProductDialog({ request, onClose }: { request: AdminRequest; onClose: () => void }) {
  const useTr = useLocale() !== "en";
  const t = L[useTr ? "tr" : "en"];
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const [all, setAll] = useState<Project[] | null>(null);
  const [pw, setPw] = useState(""); // memory only: never persisted
  const [f, setF] = useState<Form>({});
  // featured: null until the owner answers the question (new products) — no silent default.
  const [flags, setFlags] = useState<{ featured: boolean | null; isPrivate: boolean; rmImage: boolean }>({ featured: null, isPrivate: false, rmImage: false });
  const [file, setFile] = useState<File | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const editing = request.mode !== "create" ? (all?.find((p) => p.slug === request.slug) ?? null) : null;
  const isFeatured = Boolean(flags.featured) && !f.parent;
  const legacyMockup = Boolean(editing?.featured && !editing.images.length);
  const hasImage = Boolean(file) || (Boolean(editing?.images.length) && !flags.rmImage);
  const needImage = isFeatured && !hasImage && !legacyMockup;
  const set = (k: string) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  useEffect(() => {
    ref.current?.showModal();
    fetch("/api/products", { cache: "no-store" })
      .then((r) => r.json() as Promise<Project[]>)
      .then((list) => {
        setAll(list);
        if (request.mode === "create") {
          const next = Math.max(0, ...list.map((p) => p.order)) + 1;
          setF({ accent: "#c6d84b", icon: "Box", status: "live", order: String(next) });
          return;
        }
        const p = list.find((x) => x.slug === request.slug);
        if (!p) return setErr(t.e404);
        setSlugTouched(true);
        setFlags({ featured: p.featured, isPrivate: p.status === "private", rmImage: false });
        setF({
          title: p.title, slug: p.slug, taglineTr: p.i18n.tr.pitch, taglineEn: p.i18n.en.pitch === p.i18n.tr.pitch ? "" : p.i18n.en.pitch,
          descTr: p.i18n.tr.summary, descEn: p.i18n.en.summary === p.i18n.tr.summary ? "" : p.i18n.en.summary,
          hlTr: p.i18n.tr.highlights.join("\n"), hlEn: p.i18n.en.highlights.join("\n") === p.i18n.tr.highlights.join("\n") ? "" : p.i18n.en.highlights.join("\n"),
          tags: p.tags.join(", "), stack: p.stack.join(", "), year: p.year ? String(p.year) : "", categoryTr: p.category.tr,
          categoryEn: p.category.en === p.category.tr ? "" : p.category.en, accent: /^#[0-9a-f]{6}$/i.test(p.accent) ? p.accent : "#c6d84b",
          icon: p.icon && (ICONS as readonly string[]).includes(p.icon) ? p.icon : "Box", status: p.status === "private" ? "public" : p.status,
          parent: p.parent ?? "", order: String(p.order), live: p.links.live ?? "", repo: p.links.repo ?? "",
        });
      })
      .catch(() => setErr(t.eNet));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function send(method: string, url: string, body?: unknown): Promise<Response | null> {
    try {
      return await fetch(url, {
        method,
        headers: { "x-admin-password": pw, ...(body ? { "content-type": "application/json" } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      setErr(t.eNet);
      return null;
    }
  }
  async function explain(res: Response) {
    const j = (await res.json().catch(() => ({}))) as { errors?: string[] };
    const m: Record<number, string> = { 401: t.e401, 429: t.e429, 503: t.e503, 409: t.e409, 404: t.e404 };
    const tr = useTr;
    const human: Record<string, [string, string]> = {
      "slug: taken": ["Bu slug ile bir ürün zaten var; başka bir slug yaz.", "A product with this slug already exists; pick another."],
      "slug: invalid": ["Slug yalnız küçük harf, rakam ve tire içerebilir (ör. benim-urunum).", "Slug may only contain lowercase letters, digits and hyphens."],
      "slug: reserved": ["Bu slug ayrılmış; başka bir slug yaz.", "This slug is reserved; pick another."],
      "image: required-for-featured": [t.eImgReq, t.eImgReq],
    };
    const msgs = (j.errors ?? []).map((e) => human[e]?.[tr ? 0 : 1] ?? e);
    setErr(res.status === 400 ? `${t.e400}: ${msgs.join(" ")}` : (m[res.status] ?? t.eNet));
  }
  /**
   * Blob takes a few seconds to serve the new products.json everywhere. Wait until the public list
   * (same read path as the pages) reflects the change twice in a row, then navigate — otherwise the
   * next page render still sees the old list (new product 404s, deleted one stays in the sidebar).
   */
  async function settled(ok: (list: Project[]) => boolean) {
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    let hits = 0;
    for (let i = 0; i < 40 && hits < 2; i++) {
      const list = await fetch(`/api/products?t=${Date.now()}`, { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<Project[]>) : null))
        .catch(() => null);
      hits = list && ok(list) ? hits + 1 : 0;
      if (hits < 2) await sleep(400);
    }
  }
  const done = async (goHome?: boolean, slug?: string) => {
    if (request.mode === "delete") await settled((l) => !l.some((p) => p.slug === request.slug));
    else if (slug) {
      const featured = Boolean(flags.featured) && !f.parent;
      await settled((l) => l.some((p) => p.slug === slug && p.title === f.title?.trim() && p.featured === featured));
    }
    ref.current?.close();
    // Full navigation: the shell (sidebar) is a shared layout the client router keeps, so a soft
    // push/refresh right after a route-handler mutation can keep showing the old product list.
    const prefix = window.location.pathname.startsWith("/en") ? "/en" : "";
    const renamed = request.mode === "edit" && slug && slug !== request.slug && pathname === `/projects/${request.slug}`;
    if (goHome) window.location.replace(prefix || "/");
    else if (slug && (request.mode === "create" || renamed)) window.location.assign(`${prefix}/projects/${slug}`);
    else window.location.reload();
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    if (request.mode !== "delete" && !f.parent && flags.featured === null) return setErr(t.eFeatQ);
    if (request.mode !== "delete" && needImage) return setErr(t.eImgReq);
    setBusy(true);
    try {
      if (request.mode === "delete") {
        const res = await send("DELETE", `/api/admin/products/${request.slug}`);
        if (!res) return;
        if (!res.ok) return await explain(res);
        return await done(pathname === `/projects/${request.slug}` || pathname.startsWith("/projects/"));
      }
      let image: { src: string; width: number; height: number } | null | undefined = flags.rmImage ? null : undefined;
      if (file) {
        const bmp = await createImageBitmap(file).catch(() => null);
        const fd = new FormData();
        fd.set("file", file);
        const up = await fetch("/api/admin/upload", { method: "POST", headers: { "x-admin-password": pw }, body: fd }).catch(() => null);
        if (!up) return setErr(t.eNet);
        if (!up.ok) return await explain(up);
        image = { src: ((await up.json()) as { url: string }).url, width: bmp?.width ?? 1200, height: bmp?.height ?? 800 };
      }
      const payload = {
        title: f.title, slug: f.slug, taglineTr: f.taglineTr, taglineEn: f.taglineEn, descTr: f.descTr, descEn: f.descEn,
        highlightsTr: lines(f.hlTr ?? ""), highlightsEn: lines(f.hlEn ?? ""), tags: csv(f.tags ?? ""), stack: csv(f.stack ?? ""),
        year: f.year ? Number(f.year) : null, categoryTr: f.categoryTr, categoryEn: f.categoryEn, accent: f.accent, icon: f.icon,
        status: f.status, parent: f.parent || null, featured: Boolean(flags.featured), order: f.order ? Number(f.order) : undefined,
        live: f.live, repo: f.repo, isPrivate: flags.isPrivate, ...(image !== undefined ? { image } : {}),
      };
      const res = editing
        ? await send("PUT", `/api/admin/products/${editing.slug}`, payload)
        : await send("POST", "/api/admin/products", payload);
      if (!res) return;
      if (!res.ok) return await explain(res);
      await done(false, f.slug);
    } finally {
      setBusy(false);
    }
  }

  const isDel = request.mode === "delete";
  const heading = request.mode === "create" ? t.create : isDel ? t.del : t.edit;
  const parents = (all ?? []).filter((p) => !p.parent && p.slug !== editing?.slug && !(all ?? []).some((c) => c.parent === editing?.slug));
  const ready = request.mode === "create" ? all !== null : editing !== null;

  return (
    <dialog
      ref={ref}
      aria-label={heading}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto max-h-[92dvh] w-[min(94vw,42rem)] max-w-none rounded-card border border-border bg-surface p-0 text-fg backdrop:bg-black/60"
    >
      <form onSubmit={submit} className="flex max-h-[92dvh] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
          <h2 className="text-h3">{heading}</h2>
          <button type="button" onClick={() => ref.current?.close()} className={buttonClasses({ variant: "ghost", size: "sm", className: "min-h-11 lg:min-h-9" })}>
            {t.close}
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto overscroll-contain px-5 py-4">
          {!ready && !err ? <p className="text-fg-muted">{t.loading}</p> : null}
          {isDel && editing ? (
            <p className="text-[15px] text-fg-muted">
              <strong className="text-fg">{editing.title}</strong> — {t.confirm}
            </p>
          ) : null}

          {!isDel && ready ? (
            <>
              <Field label={t.title}>
                <input required maxLength={80} className={input} value={f.title ?? ""}
                  onChange={(e) => setF((s) => ({ ...s, title: e.target.value, ...(slugTouched ? {} : { slug: slugify(e.target.value) }) }))} />
              </Field>
              <Field label={t.slug}>
                <input required readOnly={Boolean(editing)} maxLength={60} pattern="[a-z0-9]+(-[a-z0-9]+)*" title={useTr ? "Yalnız küçük harf, rakam ve tire (ör. benim-urunum)" : "Lowercase letters, digits and hyphens only"} className={input} value={f.slug ?? ""}
                  onChange={(e) => { setSlugTouched(true); set("slug")(e); }} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t.taglineTr}><input required maxLength={160} className={input} value={f.taglineTr ?? ""} onChange={set("taglineTr")} /></Field>
                <Field label={t.taglineEn}><input maxLength={160} className={input} value={f.taglineEn ?? ""} onChange={set("taglineEn")} /></Field>
                <Field label={t.descTr}><textarea required rows={4} maxLength={1500} className={area} value={f.descTr ?? ""} onChange={set("descTr")} /></Field>
                <Field label={t.descEn}><textarea rows={4} maxLength={1500} className={area} value={f.descEn ?? ""} onChange={set("descEn")} /></Field>
                <Field label={t.hlTr}><textarea rows={3} className={area} value={f.hlTr ?? ""} onChange={set("hlTr")} /></Field>
                <Field label={t.hlEn}><textarea rows={3} className={area} value={f.hlEn ?? ""} onChange={set("hlEn")} /></Field>
                <Field label={t.catTr}><input required maxLength={100} className={input} value={f.categoryTr ?? ""} onChange={set("categoryTr")} /></Field>
                <Field label={t.catEn}><input maxLength={100} className={input} value={f.categoryEn ?? ""} onChange={set("categoryEn")} /></Field>
                <Field label={t.tags}><input className={input} value={f.tags ?? ""} onChange={set("tags")} /></Field>
                <Field label={t.stack}><input className={input} value={f.stack ?? ""} onChange={set("stack")} /></Field>
                <Field label={t.year}><input type="number" min={1990} max={2100} className={input} value={f.year ?? ""} onChange={set("year")} /></Field>
                <Field label={t.order}><input type="number" step="0.1" min={0} className={input} value={f.order ?? ""} onChange={set("order")} /></Field>
                <Field label={t.accent}><input type="color" className="h-11 w-full rounded-control border border-border-strong bg-elevated p-1" value={f.accent ?? "#c6d84b"} onChange={set("accent")} /></Field>
                <Field label={t.icon}>
                  <select className={input} value={f.icon ?? "Box"} onChange={set("icon")}>{ICONS.map((i) => <option key={i}>{i}</option>)}</select>
                </Field>
                <Field label={t.status}>
                  <select className={input} value={f.status ?? "live"} onChange={set("status")}>
                    <option value="live">{t.live_}</option><option value="public">{t.public_}</option><option value="internal">{t.internal_}</option>
                  </select>
                </Field>
                <Field label={t.parent}>
                  <select className={input} value={f.parent ?? ""} onChange={set("parent")}>
                    <option value="">{t.none}</option>
                    {parents.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
                  </select>
                </Field>
              </div>
              <div className="flex flex-col">
                {!f.parent ? (
                  <fieldset className="flex flex-col gap-1 py-2">
                    <legend className="text-[14px] font-medium text-fg">{t.featured}</legend>
                    <p className="text-[12.5px] text-fg-muted">{t.featuredHint}</p>
                    <div className="mt-1 flex gap-5">
                      {[true, false].map((v) => (
                        <label key={String(v)} className="flex min-h-11 items-center gap-2 text-[14px] text-fg">
                          <input type="radio" name="featured" required checked={flags.featured === v} onChange={() => setFlags((s) => ({ ...s, featured: v }))} className="size-5 accent-[var(--accent)]" />
                          {v ? t.yes : t.no}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ) : null}
                <Check label={t.priv} checked={flags.isPrivate} onChange={(v) => setFlags((s) => ({ ...s, isPrivate: v }))} />
              </div>
              {!flags.isPrivate ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t.live}><input type="url" placeholder="https://" className={input} value={f.live ?? ""} onChange={set("live")} /></Field>
                  <Field label={t.repo}><input type="url" placeholder="https://" className={input} value={f.repo ?? ""} onChange={set("repo")} /></Field>
                </div>
              ) : null}
              <Field label={isFeatured && !legacyMockup ? t.imageReq : t.image}>
                <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" required={needImage} onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="min-h-11 text-base text-fg file:mr-3 file:h-9 file:rounded-control file:border file:border-border-strong file:bg-surface file:px-3 file:text-[13px] file:text-fg" />
              </Field>
              {editing?.images.length ? <Check label={t.rmImage} checked={flags.rmImage} onChange={(v) => setFlags((s) => ({ ...s, rmImage: v }))} /> : null}
            </>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-5 py-4">
          <Field label={t.password}>
            <input type="password" required autoComplete="off" className={input} value={pw} onChange={(e) => setPw(e.target.value)} />
          </Field>
          {err ? <p role="alert" className="text-[14px] text-[var(--danger,#f87171)]">{err}</p> : null}
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => ref.current?.close()} className={buttonClasses({ variant: "secondary" })}>{t.cancel}</button>
            <button type="submit" disabled={busy || !ready} className={buttonClasses({ variant: "primary" })}>
              {busy ? t.saving : isDel ? t.remove : t.save}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
