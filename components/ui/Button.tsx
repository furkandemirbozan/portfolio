import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "icon";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-semibold select-none " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "[&_svg]:size-4 [&_svg]:shrink-0";

/**
 * v2 button look = "tonal" (taste deal): one filled cobalt primary per view, every secondary a
 * cobalt tint with cobalt text. Hover steps the tone, press scales (.pressable).
 */
const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-fg hover:bg-[color-mix(in_oklab,var(--accent)_86%,black)] dark:hover:bg-[color-mix(in_oklab,var(--accent)_86%,white)]",
  secondary:
    "bg-accent-soft text-accent-text hover:bg-[color-mix(in_oklab,var(--accent-text)_16%,transparent)]",
  ghost: "text-fg-muted hover:bg-overlay hover:text-fg",
  link: "link h-auto rounded-none px-0 font-medium",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 rounded-control px-4 text-[14px]",
  md: "h-11 rounded-control px-6 text-[15px]",
  // ≥44px touch target everywhere.
  icon: "size-11 rounded-control",
};

/**
 * Class recipe for anything that should look like a button — use it on next-intl `<Link>` /
 * `<a>` too. Non-link variants get `.pressable` (tokens.css): don't add transition-* on top.
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variant !== "link" && "pressable", variants[variant], variant === "link" ? "" : sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
