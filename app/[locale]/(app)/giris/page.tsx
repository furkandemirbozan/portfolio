import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

/**
 * Showcase → private portal sign-in. This page only renders a plain HTML form that POSTs to the
 * separate private portal (NEXT_PUBLIC_PORTAL_URL/api/login); credentials are checked there.
 * Nothing secret lives in this public repo.
 */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Giriş",
  robots: { index: false, follow: false },
};

const messages: Record<string, string> = {
  wrong: "E-posta veya şifre yanlış.",
  locked: "Çok fazla deneme. 15 dakika sonra tekrar dene.",
  disabled: "Giriş şu an kapalı.",
  empty: "E-posta ve şifreyi gir.",
  origin: "Bu formdan giriş kabul edilmiyor.",
};

const field =
  "h-11 rounded-control border border-border-strong bg-surface px-3.5 text-[15px] text-fg outline-none transition-[border-color,box-shadow] duration-150 ease-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30";

async function ErrorLine({ searchParams }: { searchParams: Promise<{ hata?: string | string[] }> }) {
  const { hata } = await searchParams;
  const code = Array.isArray(hata) ? hata[0] : hata;
  const msg = code ? (messages[code] ?? messages.wrong) : null;
  return msg ? <>{msg}</> : null;
}

export default function ShowcaseLoginPage({ searchParams }: PageProps<"/[locale]/giris">) {
  if (!PORTAL_URL) notFound();
  return (
    <div className="mx-auto flex min-h-[70dvh] w-full max-w-sm flex-col justify-center py-16">
      <p className="text-eyebrow mb-2 text-accent-text">Özel alan</p>
      <h1 className="text-page-title mb-2">Giriş</h1>
      <p className="text-page-desc mb-8 text-fg-muted">Uygulamalarım yalnız bana açık.</p>
      <form action={`${PORTAL_URL}/api/login`} method="post" className="flex flex-col gap-3">
        <label htmlFor="login-email" className="text-meta text-fg-muted">
          E-posta
        </label>
        <input id="login-email" name="email" type="email" autoComplete="username" required className={field} />
        <label htmlFor="login-password" className="text-meta mt-1 text-fg-muted">
          Şifre
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby="login-error"
          className={field}
        />
        <p id="login-error" role="alert" className="min-h-5 text-[13px] text-neg-text">
          <Suspense fallback={null}>
            <ErrorLine searchParams={searchParams as Promise<{ hata?: string | string[] }>} />
          </Suspense>
        </p>
        <Button type="submit">
          <Lock aria-hidden />
          Giriş yap
        </Button>
      </form>
    </div>
  );
}
