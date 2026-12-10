import { memo } from "react";
import { useT } from "@/hooks";
import { Button, CustomSelect } from "@/components/common";
import {
  type Asset,
  type AssetCategory,
  type BrokerAccount,
  type PortfolioAsset,
  type AssetVisibility,
} from "@/types";
import { cn } from "@/utils";
import { getAssetDisplayMetrics } from "./assetDisplayHelpers";

interface AssetMobileCardProps {
  asset: PortfolioAsset;
  categoryOptions: [AssetCategory, string][];
  brokerAccounts: BrokerAccount[];
  hasBrokers: boolean;
  onEdit: (asset: Asset) => void;
  onDelete: (id: string) => void;
  onCategoryChange: (id: string, category: AssetCategory | "") => void;
  onBrokerChange: (id: string, brokerId: string) => void;
  onVisibilityChange: (id: string, visibility: AssetVisibility) => void;
}

/**
 * 스마트폰(`< md`) 환경에서 가로 스크롤 없이 자산을 한눈에 조회·편집할 수 있는 컴팩트 터미널 카드
 */
export const AssetMobileCard = memo(function AssetMobileCard({
  asset,
  categoryOptions,
  brokerAccounts,
  hasBrokers,
  onEdit,
  onDelete,
  onCategoryChange,
  onBrokerChange,
  onVisibilityChange,
}: AssetMobileCardProps) {
  const t = useT();
  const {
    val,
    pnl,
    ret,
    sym,
    pnlColor,
    pnlIcon,
    isCash,
    displayName,
  } = getAssetDisplayMetrics(asset, t);

  return (
    <div className="space-y-2.5 rounded-none border border-zinc-800 bg-zinc-950 p-3">
      {/* 1행: 종목명/티커/시장 + 평가액/손익률 */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p
            className="truncate font-sans text-sm leading-snug font-bold text-white"
            title={displayName}
          >
            {displayName}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            {asset.ticker && (
              <span className="font-mono text-xs text-zinc-400">{asset.ticker}</span>
            )}
            <span className="rounded-none border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-xs-plus leading-none text-zinc-300">
              {t.market_labels[asset.market]}
            </span>
          </div>
        </div>

        <div className="shrink-0 text-right font-mono tabular-nums">
          <p className="text-sm font-bold text-white">
            {sym}
            {val.toLocaleString()}
          </p>
          {isCash ? (
            <p className="mt-0.5 text-xs text-zinc-400">-</p>
          ) : (
            <p className={cn("mt-0.5 text-xs font-medium", pnlColor)}>
              <span aria-hidden="true" className="mr-0.5 text-2xs">{pnlIcon}</span>
              {sym}
              {Math.abs(pnl).toLocaleString()} ({Math.abs(ret).toFixed(1)}%)
            </p>
          )}
        </div>
      </div>

      {/* 2행: 수량·평단·현재가 (비현금 종목) */}
      {!isCash && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-zinc-900 pt-2 font-mono text-xs-plus text-zinc-400 tabular-nums">
          <span>
            {t.at_col_quantity}:{" "}
            <strong className="font-semibold text-zinc-300">
              {asset.quantity.toLocaleString()}
            </strong>
          </span>
          <span>
            {t.at_col_avg_buy_price}: {sym}
            {asset.avgBuyPrice.toLocaleString()}
          </span>
          <span>
            {t.at_col_current_price}:{" "}
            <strong className="font-semibold text-zinc-300">
              {sym}
              {asset.currentPrice.toLocaleString()}
            </strong>
          </span>
        </div>
      )}

      {/* 3행: 인라인 분류·표시범위·계좌 균등 그리드 (min-h-11 터치 타겟) */}
      <div
        className={cn(
          "grid gap-1.5 border-t border-zinc-900 pt-2",
          hasBrokers ? "grid-cols-3" : "grid-cols-2",
        )}
      >
        <CustomSelect<AssetCategory | "">
          value={asset.categories[0] ?? ""}
          onChange={(next) => onCategoryChange(asset.id, next)}
          options={[
            { value: "", label: t.at_unclassified },
            ...categoryOptions.map(([v, label]) => ({ value: v, label })),
          ]}
          ariaLabel={t.at_col_category}
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-1 rounded-none border border-zinc-800 bg-black px-2 py-1 font-mono text-xs-plus text-zinc-300 transition-colors hover:border-zinc-600 focus-visible:border-amber-400 focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none"
        />

        <CustomSelect<AssetVisibility>
          value={asset.visibility ?? "all"}
          onChange={(next) => onVisibilityChange(asset.id, next)}
          options={[
            { value: "all", label: t.visibility_labels.all },
            { value: "dashboard_only", label: t.visibility_labels.dashboard_only },
            { value: "guru_only", label: t.visibility_labels.guru_only },
            { value: "hidden", label: t.visibility_labels.hidden },
          ]}
          ariaLabel={t.at_col_visibility}
          className={cn(
            "flex min-h-11 w-full cursor-pointer items-center justify-between gap-1 rounded-none border px-2 py-1 font-mono text-xs-plus font-medium transition-colors focus-visible:border-amber-400 focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none",
            (asset.visibility ?? "all") === "all" &&
              "border-zinc-800 bg-black text-zinc-300 hover:border-zinc-600",
            asset.visibility === "dashboard_only" &&
              "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
            asset.visibility === "guru_only" &&
              "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
            asset.visibility === "hidden" &&
              "border-zinc-800 bg-zinc-900 text-zinc-400",
          )}
        />

        {hasBrokers && (
          <CustomSelect<string>
            value={asset.brokerId ?? ""}
            onChange={(next) => onBrokerChange(asset.id, next)}
            options={[
              { value: "", label: t.af_account_none },
              ...brokerAccounts.map((b) => ({ value: b.id, label: b.nickname })),
            ]}
            ariaLabel={t.af_account_label}
            className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-1 rounded-none border border-zinc-800 bg-black px-2 py-1 font-mono text-xs-plus text-zinc-300 transition-colors hover:border-zinc-600 focus-visible:border-amber-400 focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none"
          />
        )}
      </div>

      {/* 4행: 수정/삭제 액션 (종목명 포함 aria-label) */}
      <div className="flex items-center justify-end gap-1.5 border-t border-zinc-900 pt-2">
        <Button
          variant="ghost"
          size="sm"
          aria-label={`${displayName} ${t.at_btn_edit}`}
          onClick={() => onEdit(asset)}
        >
          {t.at_btn_edit}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label={`${displayName} ${t.at_btn_delete}`}
          onClick={() => onDelete(asset.id)}
          className="text-red-500 hover:text-red-400"
        >
          {t.at_btn_delete}
        </Button>
      </div>
    </div>
  );
});
