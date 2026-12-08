import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware wrappers. Always import Link/redirect/usePathname/useRouter from here,
// never from "next/link" / "next/navigation", for internal links.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
