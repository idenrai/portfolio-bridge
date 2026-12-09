import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";

export interface PortfolioSnapshot {
  date: string; // YYYY-MM-DD
  totalValueKRW: number;
  totalCostKRW: number;
}

interface SnapshotState {
  snapshots: PortfolioSnapshot[];
  /** 오늘 날짜 기준으로 스냅샷 추가/갱신 */
  upsertSnapshot: (snapshot: PortfolioSnapshot) => void;
  /** 기존 스냅샷이 비어 있을 때만 초기 시드 데이터 일괄 등록 */
  seedSnapshots: (snapshots: PortfolioSnapshot[]) => void;
  clearSnapshots: () => void;
}

export const useSnapshotStore = create<SnapshotState>()(
  persist(
    (set) => ({
      snapshots: [],

      upsertSnapshot: (snapshot) =>
        set((state) => {
          const others = state.snapshots.filter(
            (s) => s.date !== snapshot.date,
          );
          const next = [...others, snapshot]
            .sort((a, b) => a.date.localeCompare(b.date))
            .slice(-365);
          return { snapshots: next };
        }),

      seedSnapshots: (snapshots) =>
        set((state) => {
          if (state.snapshots.length > 0 || snapshots.length === 0) {
            return state;
          }
          const byDate = new Map<string, PortfolioSnapshot>();
          for (const snap of snapshots) {
            byDate.set(snap.date, snap);
          }
          const next = Array.from(byDate.values())
            .sort((a, b) => a.date.localeCompare(b.date))
            .slice(-365);
          return { snapshots: next };
        }),

      clearSnapshots: () => set({ snapshots: [] }),
    }),
    {
      name: STORAGE_KEYS.SNAPSHOTS,
    },
  ),
);
