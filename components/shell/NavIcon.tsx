import {
  Box,
  BriefcaseBusiness,
  House,
  LayoutGrid,
  Mail,
  Plus,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { NavIcon as NavIconName } from "@/config/navigation";

const icons: Record<NavIconName, LucideIcon> = {
  home: House,
  projects: LayoutGrid,
  "what-i-do": Sparkles,
  experience: BriefcaseBusiness,
  about: UserRound,
  contact: Mail,
  product: Box,
  soon: Plus,
};

export function NavIcon({ name, className }: { name: NavIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}
