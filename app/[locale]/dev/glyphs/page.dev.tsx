import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Glyph test", robots: { index: false } };

const SAMPLE = "Işığın ğüşıöç İĞŞÜÖÇ";

/** DEV ONLY: built only by `next dev` (page.dev.tsx, see pageExtensions in next.config.ts); the notFound() gate is defence in depth. Turkish glyph check for Geist / Geist Mono (05 §3, 05b §2). */
export default function GlyphTestPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const rows = [
    { name: "Geist 400", cls: "font-sans font-normal" },
    { name: "Geist 500", cls: "font-sans font-medium" },
    { name: "Geist 600 (display)", cls: "text-display" },
    { name: "Geist Mono 400", cls: "font-mono font-normal" },
    { name: "Geist Mono 500 (meta, uppercase)", cls: "text-meta" },
  ];

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 p-10">
      <h1 className="text-page-title">Glyph test — {SAMPLE}</h1>
      {rows.map((r) => (
        <section key={r.name} className="card p-6">
          <p className="text-micro mb-3 text-fg-muted">{r.name}</p>
          <p className={`${r.cls} text-4xl`}>{SAMPLE}</p>
          <p className={`${r.cls} mt-2 text-lg`}>
            Çalışmalarım · Öne çıkan ürünler · Şirket içi uygulamalar · İstanbul, Türkiye · ığüşöç
          </p>
        </section>
      ))}
    </main>
  );
}
