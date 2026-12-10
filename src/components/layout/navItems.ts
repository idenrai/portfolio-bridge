import {
  LayoutDashboard,
  Wallet,
  Users,
  Flame,
  Settings,
  Info,
  type LucideIcon,
} from "lucide-react";
import type { Translations } from "@/i18n";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

export function getNavItems(t: Translations): NavItem[] {
  return [
    { to: "/", label: t.nav_dashboard, icon: LayoutDashboard },
    { to: "/assets", label: t.nav_assets, icon: Wallet },
    { to: "/gurus", label: t.nav_gurus, icon: Users },
    { to: "/fire", label: t.nav_fire, icon: Flame },
    { to: "/settings", label: t.nav_settings, icon: Settings },
    { to: "/about", label: t.nav_about, icon: Info },
  ];
}
