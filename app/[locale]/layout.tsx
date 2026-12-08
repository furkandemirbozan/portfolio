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
  // T33 (ux M5): the site theme is dark by default and does NOT follow the OS
  // (next-themes enableSystem=false), so the static value is the dark bg. The boot script and
  // ThemeToggle rewrite it to the chosen theme's --bg.
  themeColor: "#0c0d0f",
  // T33 (ux m1): lets env(safe-area-inset-*) report real values (bottom nav, landscape notch).
  viewportFit: "cover",
};

/**
 * Runs before paint (inline in <head>, no hydration dependency):
 * 1. Restores the sidebar collapse preference from its cookie (no layout shift).
 * 2. theme-color = the SITE theme's background (localStorage "theme" from next-themes).
 * 3. Reveal (05 §7.5, T33 motion M4): one vanilla IntersectionObserver for every [data-reveal],
 *    including ones added later by client navigation (MutationObserver). `html.js` — which is
 *    what hides unrevealed content (tokens.css) — is set only after the observer exists, so a
 *    script failure leaves everything visible. Failsafe: if the observer has not started
 *    within 3s, everything is shown.
 */
const bootScript = `(function(){var d=document.documentElement;
if(/(?:^|; )sf_sidebar=collapsed/.test(document.cookie))d.setAttribute('data-sidebar','collapsed');
function tc(){try{var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',localStorage.getItem('theme')==='light'?'#f6f6f3':'#0c0d0f')}catch(e){}}
tc();
var ok=false;
function all(){var n=document.querySelectorAll('[data-reveal]');for(var i=0;i<n.length;i++)n[i].setAttribute('data-revealed','')}
try{if('IntersectionObserver' in window&&'MutationObserver' in window){
var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting){es[i].target.setAttribute('data-revealed','');io.unobserve(es[i].target)}}});
var watch=function(r){if(r.nodeType!==1)return;if(r.hasAttribute('data-reveal')&&!r.hasAttribute('data-revealed'))io.observe(r);var n=r.querySelectorAll('[data-reveal]:not([data-revealed])');for(var i=0;i<n.length;i++)io.observe(n[i])};
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)watch(a[j])}}).observe(d,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',function(){tc();watch(document.body);ok=true});
d.classList.add('js');}}catch(e){d.classList.remove('js')}
setTimeout(function(){if(!ok)all()},3000);
})();`;

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
