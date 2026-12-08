"use client";
import { useActionState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { login, type LoginState } from "@/lib/portal/actions";

const messages: Record<NonNullable<LoginState["error"]>, string> = {
  wrong: "Parola yanlış.",
  locked: "Çok fazla deneme. 15 dakika sonra tekrar dene.",
  disabled: "Giriş şu an kapalı (sunucuda parola tanımlı değil).",
  empty: "Parolayı gir.",
};

export function LoginForm({ disabled }: { disabled?: boolean }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const error = disabled ? "disabled" : state.error;
  return (
    <form action={action} className="flex flex-col gap-3" noValidate>
      <label htmlFor="portal-password" className="text-meta text-fg-muted">
        Parola
      </label>
      <input
        id="portal-password"
        name="password"
        type="password"
        autoComplete="current-password"
        autoFocus
        required
        disabled={disabled || pending}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? "portal-error" : undefined}
        className="h-11 rounded-control border border-border-strong bg-surface px-3.5 text-[15px] text-fg outline-none transition-[border-color,box-shadow] duration-150 ease-hover placeholder:text-fg-subtle focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-60"
      />
      <p id="portal-error" role="alert" aria-live="polite" className="min-h-5 text-[13px] text-neg-text">
        {error ? messages[error] : null}
      </p>
      <Button type="submit" disabled={disabled || pending}>
        <Lock aria-hidden />
        {pending ? "Kontrol ediliyor…" : "Giriş yap"}
      </Button>
    </form>
  );
}
