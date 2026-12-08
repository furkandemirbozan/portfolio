import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { Providers } from "@/components/providers/Providers";
import { brand, brandTitle } from "@/config/brand";
import { routing } from "@/i18n/routing";
import { getSite } from "@/lib/content";
import { localePath, ogLocale, pageAlternates, siteUrl } from "@/lib/seo";
import { mono, sans } from "../fonts";
import "@/styles/tokens.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const candidate = await rootLocale();
  const locale = hasLocale(routing.locales, candidate) ? candidate : routing.defaultLocale;
  const site = getSite();
  const defaultTitle = `${brandTitle} — ${brand.role}`;
  const description = site.seo.description[locale];
  return {
    // T23: absolute base for canonical/hreflang/OG URLs (deploy sets NEXT_PUBLIC_SITE_URL).
    metadataBase: new URL(siteUrl),
    title: { template: `%s — ${brandTitle}`, default: defaultTitle },
    description,
    applicationName: brandTitle,
    authors: [{ name: brand.personName, url: siteUrl }],
    creator: brand.personName,
    // Home canonical + hreflang. Child pages override with pageAlternates() from lib/seo.ts.
    alternates: pageAlternates("/", locale),
    openGraph: {
      type: "website",
      url: localePath("/", locale),
      siteName: brandTitle,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      title: defaultTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: defaultTitle, description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  // v2: the theme follows the OS until the visitor picks one; the boot script and ThemeToggle keep
  // theme-color on the resolved theme's --bg.
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0e" },
    { media: "(prefers-color-scheme: light)", color: "#eef0f3" },
  ],
  // lets env(safe-area-inset-*) report real values (fixed nav, landscape notch).
  viewportFit: "cover",
};

/**
 * Runs before paint (inline in <head>, no hydration dependency):
 * 1. theme-color = the SITE theme's background (localStorage "theme" from next-themes).
 * 2. `html.m-enter` arms the hero's one-time entrance (CSS only, transform only — tokens.css §7).
 *    Without script the class is never set, so the hero simply stands.
 */
const bootScript = `(function(){var d=document.documentElement;
function tc(){try{var t=localStorage.getItem('theme');if(!t||t==='system')return;var ms=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<ms.length;i++)ms[i].setAttribute('content',t==='dark'?'#0b0c0e':'#eef0f3')}catch(e){}}
tc();document.addEventListener('DOMContentLoaded',tc);
d.classList.add('m-enter');setTimeout(function(){d.classList.add('m-enter-done')},900);
})();`;

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      data-type="software"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
      </head>
      <body>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
