// Local UI strings for the T22 project module (messages/*.json belongs to T21).
// Keys that already exist in messages (status.*, actions.*) are read from there instead.
import type { Locale, Project } from "@/lib/content";

export const projectStrings = {
  tr: {
    allProjects: "Tüm projeler",
    overview: "Genel bakış",
    problem: "Problem",
    solution: "Çözüm",
    tech: "Teknoloji",
    highlights: "Öne çıkanlar",
    gallery: "Görseller",
    links: "Linkler",
    onThisPage: "Bu sayfada",
    year: "Yıl",
    status: "Durum",
    category: "Alan",
    loginRequired: "Giriş gerekli",
    privateNote: "Kaynak kod paylaşılmıyor; istek üzerine demo yapılabilir.",
    internalNote: "Kurum içi çalışma: kod ve gerçek ekran görüntüsü paylaşılmıyor. Görseller temsilîdir, gerçek veri içermez.",
    mockupNote: "Temsilî arayüz — gerçek ekran görüntüsü değildir.",
    mockupLabel: "Temsilî arayüz",
    openImage: "Görseli tam boyutta aç",
    requestDemo: "Demo iste",
    demoSubject: "Demo talebi",
    prev: "Önceki proje",
    next: "Sonraki proje",
    notice: "Not",
    external: "(yeni sekmede açılır)",
    family: "{name} ailesi",
    breadcrumb: "Konum",
    parentProduct: "Ana ürün",
    childProduct: "Alt ürün",
    tmdb: "Bu ürün TMDB API’sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.",
  },
  en: {
    allProjects: "All projects",
    overview: "Overview",
    problem: "Problem",
    solution: "Solution",
    tech: "Technology",
    highlights: "Highlights",
    gallery: "Gallery",
    links: "Links",
    onThisPage: "On this page",
    year: "Year",
    status: "Status",
    category: "Field",
    loginRequired: "Login required",
    privateNote: "The source code is not shared; a demo is available on request.",
    internalNote: "Internal company work: code and real screenshots are not shared. Visuals are illustrative and contain no real data.",
    mockupNote: "Illustrative interface — not a real screenshot.",
    mockupLabel: "Illustrative interface",
    openImage: "Open image at full size",
    requestDemo: "Request a demo",
    demoSubject: "Demo request",
    prev: "Previous project",
    next: "Next project",
    notice: "Note",
    external: "(opens in a new tab)",
    family: "{name} family",
    breadcrumb: "Breadcrumb",
    parentProduct: "Main product",
    childProduct: "Sub-product",
    tmdb: "This product uses the TMDB API but is not endorsed or certified by TMDB.",
  },
} satisfies Record<Locale, Record<string, string>>;

/** Status label + Badge variant. Private / internal work never gets a repo link. */
export function projectStatus(project: Project, locale: Locale) {
  const isPrivate = project.status === "private" || project.status === "internal" || !project.links.repo;
  const labels = {
    tr: { live: "Canlı", private: "Private / İstek üzerine demo", open: "Açık kaynak" },
    en: { live: "Live", private: "Private / Demo on request", open: "Open source" },
  }[locale];
  return {
    isPrivate: project.status !== "public" && isPrivate,
    isLive: project.status === "live",
    isOpen: project.status === "public",
    labels,
  };
}

/** Attribution lines shown in the detail page notice (brief requirement, not content). */
export const attributionBySlug: Partial<Record<string, keyof (typeof projectStrings)["tr"]>> = {
  sinema: "tmdb",
};
