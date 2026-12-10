import { CURRENCY_SYMBOLS, type PortfolioAsset } from "@/types";
import type { Translations } from "@/i18n";
import { assetPnL, assetReturnPercent, assetValue } from "@/utils";

export interface AssetDisplayMetrics {
  val: number;
  pnl: number;
  ret: number;
  sym: string;
  isPositive: boolean;
  pnlColor: string;
  pnlIcon: string;
  isCash: boolean;
  displayName: string;
}

/**
 * AssetMobileCard와 AssetTableRow에서 공용으로 사용하는 자산 표시 지표 및 현금명 변환 헬퍼
 */
export function getAssetDisplayMetrics(
  asset: PortfolioAsset,
  t: Translations,
): AssetDisplayMetrics {
  const val = assetValue(asset);
  const pnl = assetPnL(asset);
  const ret = assetReturnPercent(asset);
  const sym = CURRENCY_SYMBOLS[asset.currency];
  const isZero = Math.abs(ret) < 0.05;
  const isPositive = pnl > 0 && !isZero;
  const pnlColor = isZero
    ? "text-zinc-400"
    : isPositive
      ? "text-red-500"
      : "text-blue-500";
  const pnlIcon = isZero ? "-" : isPositive ? "▲" : "▼";
  const isCash = asset.type === "cash";

  const cashNames: Record<string, string | undefined> = {
    KRW: t.currency_krw,
    USD: t.currency_usd,
    JPY: t.currency_jpy,
    EUR: t.currency_eur,
  };
  const displayName = isCash ? (cashNames[asset.currency] ?? asset.name) : asset.name;

  return {
    val,
    pnl,
    ret,
    sym,
    isPositive,
    pnlColor,
    pnlIcon,
    isCash,
    displayName,
  };
}
