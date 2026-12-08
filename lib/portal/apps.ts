// Super-app registry: every private app reachable from the portal (/apps).
// URLs are not secret, but this list is only rendered behind the portal session.
// Optional env overrides let the Mac mini host (Cloudflare Tunnel) take over later without code changes.
import "server-only";
import { cacheLife } from "next/cache";

export type PortalApp = {
  id: string;
  name: string;
  description: string;
  /** Where the app opens. null = no web surface (native app). */
  url: string | null;
  /** Health probe; defaults to url. */
  probe?: string | null;
  kind: "web" | "native" | "home";
  host: string;
  stack: string[];
  tint: string;
  /** Secondary links (repo, docs). */
  extra?: { label: string; href: string }[];
  note?: string;
};

const env = (k: string) => process.env[k]?.trim() || undefined;

export function getPortalApps(): PortalApp[] {
  const sinema = env("PORTAL_SINEMA_URL");
  return [
    {
      id: "lotlist",
      name: "Lotlist",
      description: "BIST ve ABD yatırım analitiği: hisse detayı, piyasa takvimi, sektör haritası, bilanço.",
      url: env("PORTAL_LOTLIST_URL") ?? "https://lotlist.com.tr",
      kind: "web",
      host: "Ayrı sunucu (canlı)",
      stack: [".NET", "Next.js", "PostgreSQL"],
      tint: "#c8f04a",
      note: "Kendi oturumu var (/giris).",
    },
    {
      id: "fdportfoy",
      name: "FD Portföy Takip",
      description: "BIST / ABD / kripto / emtia portföy takibi, Kongre işlemleri, piyasa takvimleri.",
      url: env("PORTAL_FDPORTFOY_URL") ?? "https://fdportfoytakip.vercel.app",
      kind: "web",
      host: "Vercel",
      stack: ["Next.js", "TypeScript"],
      tint: "#6aa8ff",
    },
    {
      id: "shorts",
      name: "Shorts Fabrikası",
      description: "Çok kanallı YouTube Shorts senaryo, video üretim ve yayın paneli.",
      url: env("PORTAL_SHORTS_URL") ?? "https://shorts-fabrikasi-mocha.vercel.app",
      kind: "web",
      host: "Vercel",
      stack: ["Python", "Next.js"],
      tint: "#ff8466",
      note: "Kendi oturumu var (/login).",
    },
    {
      id: "sinema",
      name: "Sinema",
      description: "Kişisel film ve dizi kataloğu: web, macOS ve TV (Android TV / webOS).",
      url: sinema ?? null,
      kind: "home",
      host: "Mac mini (ev)",
      stack: ["Next.js", "SQLite", "Electron", "Preact TV"],
      tint: "#f2b33d",
      note: sinema
        ? undefined
        : "Mac mini'de yerel çalışıyor. Tünel kurulunca PORTAL_SINEMA_URL ile buradan açılacak.",
    },
    {
      id: "mac-bakim",
      name: "Mac Bakım",
      description: "Mac için bellek ve disk yönetimi uygulaması.",
      url: null,
      kind: "native",
      host: "macOS uygulaması",
      stack: ["Swift", "SwiftUI"],
      tint: "#3dd6b0",
      extra: [{ label: "GitHub", href: "https://github.com/furkandemirbozan/mac-bakim" }],
    },
    {
      id: "deskling",
      name: "Deskling",
      description: "Masaüstünde yaşayan macOS yardımcısı: port/Docker merkezi, pano yöneticisi ve daha fazlası.",
      url: null,
      kind: "native",
      host: "macOS uygulaması",
      stack: ["Swift"],
      tint: "#a4a8ae",
      extra: [{ label: "GitHub", href: "https://github.com/furkandemirbozan/deskling" }],
    },
    {
      id: "kamera",
      name: "Kamera",
      description: "Ev kamerası: canlı izleme, sürekli kayıt ve hareket klipleri.",
      url: null,
      kind: "home",
      host: "Mac mini (yalnız Tailscale)",
      stack: ["go2rtc", "ffmpeg", "Frigate"],
      tint: "#70747b",
      note: "Yakında — A5 aşaması. Kamera kamu internetine açılmayacak.",
    },
  ];
}

export type AppStatus = "online" | "offline" | "auth" | "none";

/** Lightweight reachability probe (redirect to a login page still counts as online). */
export async function probe(url: string | null | undefined): Promise<AppStatus> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  if (!url) return "none";
  try {
    const res = await fetch(url, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(4000) });
    if (res.status >= 300 && res.status < 400) return "auth";
    return res.status < 500 ? "online" : "offline";
  } catch {
    return "offline";
  }
}
