import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Width wrapper. The shell's <main> already caps at 1320px with page padding,
 * so inside sections use `size="text"` / `size="read"` for reading columns.
 */
export function Container({
  as: Tag = "div",
  size = "full",
  className,
  children,
}: {
  as?: ElementType;
  size?: "full" | "text" | "read";
  className?: string;
  children: ReactNode;
}) {
  const width = { full: "max-w-content", text: "max-w-text", read: "max-w-read" }[size];
  return <Tag className={cn("mx-auto w-full", width, className)}>{children}</Tag>;
}
