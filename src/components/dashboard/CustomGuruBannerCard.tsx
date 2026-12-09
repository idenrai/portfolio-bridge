import { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useT } from "@/hooks";

export const CustomGuruBannerCard = memo(function CustomGuruBannerCard() {
  const t = useT();

  return (
    <div className="rounded-none border border-amber-500/30 bg-zinc-950 p-4 font-mono">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-2.5">
          <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-none border border-amber-500/40 bg-amber-500/10 text-xs font-bold text-amber-400">
            {">"}
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-bold text-amber-300">
              {t.custom_guru_dash_banner_title}
            </p>
            <p className="font-sans text-xs leading-relaxed text-zinc-400">
              {t.custom_guru_dash_banner_desc}
            </p>
          </div>
        </div>

        <Link
          to="/gurus?guru=custom"
          className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1 self-start rounded-none border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold whitespace-nowrap text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-400 hover:text-black focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none sm:self-center"
        >
          <span className="opacity-50">{"["}</span>
          <span>{t.custom_guru_dash_banner_action}</span>
          <span className="opacity-50">{"]"}</span>
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </div>
  );
});
