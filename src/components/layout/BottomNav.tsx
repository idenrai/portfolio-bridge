import { NavLink } from "react-router-dom";
import { LayoutDashboard, Briefcase, Users, Target, Settings, Info } from "lucide-react";
import { useT } from "@/hooks";
import { cn } from "@/utils/cn";

export function BottomNav() {
  const t = useT();

  const NAV_ITEMS = [
    { to: "/", label: t.nav_dashboard, icon: <LayoutDashboard className="size-4 shrink-0" aria-hidden="true" /> },
    { to: "/assets", label: t.nav_assets, icon: <Briefcase className="size-4 shrink-0" aria-hidden="true" /> },
    { to: "/gurus", label: t.nav_gurus, icon: <Users className="size-4 shrink-0" aria-hidden="true" /> },
    { to: "/fire", label: t.nav_fire, icon: <Target className="size-4 shrink-0" aria-hidden="true" /> },
    { to: "/settings", label: t.nav_settings, icon: <Settings className="size-4 shrink-0" aria-hidden="true" /> },
    { to: "/about", label: t.nav_about, icon: <Info className="size-4 shrink-0" aria-hidden="true" /> },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-800 bg-black safe-bottom font-sans md:hidden"
    >
      <div className="flex h-14 items-center px-0">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            title={item.label}
            className={({ isActive }) =>
              cn(
                "flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-0.5 border-r border-zinc-800 px-0.5 py-1 text-xs-plus tracking-tight transition-colors last:border-r-0 focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none focus-visible:ring-inset",
                isActive
                  ? "bg-zinc-200 font-bold text-black"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              )
            }
          >
            {item.icon}
            <span className="w-full truncate text-center leading-none">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

