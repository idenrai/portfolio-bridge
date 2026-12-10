import { NavLink } from "react-router-dom";
import { useT } from "@/hooks";
import { cn } from "@/utils/cn";
import { getNavItems } from "./navItems";

export function BottomNav() {
  const t = useT();
  const navItems = getNavItems(t);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-800 bg-black safe-bottom font-sans md:hidden"
    >
      <div className="flex h-14 items-center px-0">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              cn(
                "flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-0.5 border-t-2 border-r border-r-zinc-800 px-0.5 py-1 text-xs-plus tracking-tight transition-colors last:border-r-0 focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none focus-visible:ring-inset",
                isActive
                  ? "border-t-amber-400 bg-zinc-200 font-bold text-black"
                  : "border-t-transparent text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200",
              )
            }
          >
            <Icon className="size-5 shrink-0 sm:size-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only sm:w-full sm:truncate sm:text-center sm:leading-none">
              {label}
            </span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
