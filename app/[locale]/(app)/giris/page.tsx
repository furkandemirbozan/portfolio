import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/portal/LoginForm";
import { hasSession, portalEnabled } from "@/lib/portal/session";

export const metadata: Metadata = {
  title: "Giriş",
  robots: { index: false, follow: false },
};

async function Gate() {
  if (await hasSession()) redirect("/apps");
  return <LoginForm disabled={!portalEnabled()} />;
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70dvh] w-full max-w-sm flex-col justify-center py-16">
      <p className="text-eyebrow mb-2 text-accent-text">Özel alan</p>
      <h1 className="text-page-title mb-2">Giriş</h1>
      <p className="text-page-desc mb-8 text-fg-muted">
        Portfolyo dışındaki uygulamalar yalnız sahibine açıktır.
      </p>
      <Suspense fallback={<div className="h-[148px]" aria-hidden />}>
        <Gate />
      </Suspense>
    </div>
  );
}
