import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import type { GuruSessionSnapshot } from "@/types";

export type { GuruSessionSnapshot };

interface GuruSessionState {
  /** 구루별 세션 스냅샷 (guruId → snapshot) */
  sessions: Record<string, GuruSessionSnapshot>;
  /** 세션 저장 (첫 번째 프롬프트 복사 시 호출) */
  saveSession: (snapshot: GuruSessionSnapshot) => void;
  /** 특정 구루의 세션 삭제 (새 대화 시작) */
  clearSession: (guruId: string) => void;
  /** 모든 세션 초기화 */
  clearAllSessions: () => void;
}

export const useGuruSessionStore = create<GuruSessionState>()(
  persist(
    (set) => ({
      sessions: {},

      saveSession: (snapshot) =>
        set((state) => ({
          sessions: {
            ...state.sessions,
            [snapshot.guruId]: snapshot,
          },
        })),

      clearSession: (guruId) =>
        set((state) => {
          const { [guruId]: _, ...rest } = state.sessions;
          return { sessions: rest };
        }),

      clearAllSessions: () => set({ sessions: {} }),
    }),
    {
      name: STORAGE_KEYS.GURU_SESSIONS,
    },
  ),
);
