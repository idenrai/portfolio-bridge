import { Terminal } from "lucide-react";
import type { GuruProfile } from "@/types";
import type { CustomGuruConfig } from "@/stores";
import { CUSTOM_GURU_STRATEGY_KEYS } from "@/stores";
import {
  GURU_METADATA,
  GURU_SHORT_FIRMS,
  GURU_TAG_KEYS,
  stripParenthetical,
} from "@/utils";
import { GuruFirm } from "../GuruFirm";
import { GuruAnalyzerBadge } from "../GuruAnalyzerBadge";
import { CustomGuruAvatarIcon } from "../CustomGuruAvatarIcon";
import type { Translations } from "@/i18n";

interface GuruGridSectionProps {
  showCustomGuruCard: boolean;
  customGuruConfig: CustomGuruConfig;
  customProfile: GuruProfile;
  filteredGurus: GuruProfile[];
  guruName: (guru: GuruProfile) => string;
  onSelectGuru: (guru: GuruProfile) => void;
  onResetFilters: () => void;
  t: Translations;
}

export function GuruGridSection({
  showCustomGuruCard,
  customGuruConfig,
  customProfile,
  filteredGurus,
  guruName,
  onSelectGuru,
  onResetFilters,
  t,
}: GuruGridSectionProps) {
  const strategyKey = CUSTOM_GURU_STRATEGY_KEYS[customGuruConfig.strategy];
  const strategyLabel = (t[strategyKey] as string) ?? customGuruConfig.strategy;
  const shortStrategyLabel = stripParenthetical(strategyLabel);

  if (filteredGurus.length === 0 && !showCustomGuruCard) {
    return (
      <div className="flex flex-col items-center justify-center rounded-none border border-dashed border-zinc-800 py-12 text-center">
        <p className="font-mono text-xs text-zinc-400">{t.guru_search_empty}</p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-3 cursor-pointer rounded-none border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
        >
          {t.filter_clear_all}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {showCustomGuruCard && (
        <button
          type="button"
          onClick={() => onSelectGuru(customProfile)}
          aria-label={`${customGuruConfig.name || t.custom_guru_default_name}, Custom AI Guru`}
          className="group relative flex min-h-40 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-none border border-amber-500/40 bg-zinc-950 p-3 text-left transition-colors duration-200 hover:border-amber-400 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none sm:min-h-44 sm:p-4"
        >
          <div className="pointer-events-none absolute inset-2 rounded-none border border-dashed border-amber-500/30 transition-colors duration-200 group-hover:border-amber-400/50 sm:inset-2.5" />

          <div className="relative z-10 w-full text-center">
            <span className="inline-flex items-center gap-1 font-mono text-xs-plus leading-none font-medium tracking-wider text-amber-400 uppercase transition-colors duration-200 group-hover:text-amber-300">
              <Terminal aria-hidden="true" className="size-3" />
              <span>{t.custom_guru_selector_badge}</span>
            </span>
          </div>

          <div className="relative z-10 my-2 flex items-center justify-center">
            <div className="flex size-12 items-center justify-center rounded-none border border-amber-500/40 bg-zinc-900 p-0.5 text-amber-300 transition-colors duration-200 group-hover:border-amber-400 sm:size-14">
              <CustomGuruAvatarIcon
                iconId={customGuruConfig.avatarIcon}
                className="size-6 sm:size-7"
              />
            </div>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="truncate font-sans text-sm leading-snug font-bold tracking-tight text-amber-400">
                {customGuruConfig.name || t.custom_guru_default_name}
              </p>
              <p
                title={strategyLabel}
                className="mt-0.5 truncate font-sans text-xs-plus font-medium text-zinc-400"
              >
                {shortStrategyLabel}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end font-mono text-2xs leading-tight text-amber-400">
              <span className="tracking-wider uppercase">
                AI
              </span>
              <span className="font-bold">GURU</span>
            </div>
          </div>
        </button>
      )}

      {filteredGurus.map((guru) => {
        const meta = GURU_METADATA[guru.id];
        const analyzerLabel = meta?.analyzer
          ? t[meta.analyzer.titleKey]
          : undefined;
        return (
          <button
            key={guru.id}
            type="button"
            onClick={() => onSelectGuru(guru)}
            aria-label={
              analyzerLabel
                ? `${guruName(guru)}, ${guru.firm}, ${analyzerLabel}`
                : `${guruName(guru)}, ${guru.firm}`
            }
            className="group relative flex min-h-40 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-none border border-zinc-800 bg-zinc-950 p-3 text-left transition-colors duration-200 hover:border-amber-400/80 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none sm:min-h-44 sm:p-4"
          >
            <div className="pointer-events-none absolute inset-2 rounded-none border border-dashed border-zinc-800/40 transition-colors duration-200 group-hover:border-amber-500/30 sm:inset-2.5" />

            <div className="relative z-10 flex min-h-5 items-center justify-between gap-1.5">
              {meta ? (
                <span className="min-w-0 truncate font-sans text-xs-plus font-medium text-zinc-400 transition-colors group-hover:text-zinc-300">
                  {t[GURU_TAG_KEYS[meta.category]] as string}
                </span>
              ) : (
                <span aria-hidden="true" />
              )}
              {meta?.analyzer && analyzerLabel ? (
                <GuruAnalyzerBadge
                  analyzer={meta.analyzer}
                  label={analyzerLabel}
                />
              ) : null}
            </div>

            <div className="relative z-10 my-2 flex items-center justify-center">
              <div className="size-12 rounded-none border border-zinc-800 bg-zinc-900 p-0.5 transition-colors duration-200 group-hover:border-zinc-700 sm:size-14">
                <div className="size-full overflow-hidden rounded-none border border-zinc-900">
                  <img
                    src={guru.avatar || "/fallback-avatar.svg"}
                    alt={guruName(guru)}
                    width={100}
                    height={100}
                    className="size-full object-cover contrast-125 grayscale transition-[filter] duration-200 group-hover:contrast-100 group-hover:grayscale-0"
                  />
                </div>
              </div>
            </div>

            <div className="relative z-10 min-w-0">
              <p className="truncate font-sans text-sm leading-snug font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-amber-300">
                {guruName(guru)}
              </p>
              <GuruFirm
                firm={guru.firm}
                shortName={GURU_SHORT_FIRMS[guru.id]}
                className="mt-0.5 text-xs-plus text-zinc-400 transition-colors duration-200 group-hover:text-zinc-300"
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
