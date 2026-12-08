import type { CSSProperties } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Inline style for the `tone-dot` utility (tokens.css): the project's accent as `--tone`. */
export function tone(color: string | undefined): CSSProperties {
  return { "--tone": color } as CSSProperties;
}
