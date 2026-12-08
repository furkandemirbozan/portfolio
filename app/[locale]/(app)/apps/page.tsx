import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AppGrid, AppGridSkeleton } from "@/components/portal/AppGrid";
import { logout } from "@/lib/portal/actions";
import { hasSession } from "@/lib/portal/session";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Uygulamalar",
  robots: { index: false, follow: false },
};

async function Dashboard() {
  if (!(await hasSession())) redirect("/giris");
  return (
    <>
      <AppGrid />
      <form action={logout} className="mt-10">
        <Button type="submit" variant="ghost" size="sm">
          Çıkış yap
        </Button>
      </form>
    </>
  );
}

export default function AppsPage() {
  return (
    <div className="py-10 sm:py-14">
      <header className="mb-8 max-w-text">
        <p className="text-eyebrow mb-2 text-accent-text">Süper app</p>
        <h1 className="text-page-title">Uygulamalar</h1>
        <p className="text-page-desc mt-2 text-fg-muted">
          Tüm uygulamalar tek yerden. Durum noktaları her dakika yenilenir.
        </p>
      </header>
      <Suspense fallback={<AppGridSkeleton />}>
        <Dashboard />
      </Suspense>
    </div>
  );
}
