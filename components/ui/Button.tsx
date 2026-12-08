import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "icon";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium select-none " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "[&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  // Lemon is a FILL only (05b §1).
  primary: "bg-accent text-accent-fg hover:brightness-[1.06]",
  secondary: "border border-border-strong bg-surface text-fg hover:bg-elevated",
  ghost: "text-fg-muted hover:bg-overlay hover:text-fg",
  link: "rounded-none px-0 font-mono transition-[text-decoration-color] duration-200 ease-hover text-accent-text underline decoration-border-strong underline-offset-4 hover:decoration-current",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 rounded-control px-3 text-[13px]",
  md: "h-11 rounded-control px-5 text-[15px]",
  // ≥44px touch target below lg (05 §10), 36px with a mouse-first layout.
  icon: "size-11 rounded-control lg:size-9",
};

/**
 * Non-link variants get `.pressable` (tokens.css @utility: press scale + colour transitions in
 * one list) — don't add transition-* classes on top.
 * Class recipe for anything that should look like a button — use it on
 * next-intl `<Link>` / `<a>` too: `<Link className={buttonClasses({ variant: "primary" })}>`.
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variant !== "link" && "pressable", variants[variant], variant === "link" ? "h-auto" : sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
