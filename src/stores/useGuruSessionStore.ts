import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import type { GuruSessionSnapshot } from "@/types";

export type { GuruSessionSnapshot };

interface GuruSessionState {
  /** 구루별 세션 스냅샷 (guruId → snapshot) */
  sessions: Record<string, GuruSessionSnapshot>;
  /** 세션 저장 (첫 번째 프롬프트 복사 시 1차 기준점 초기화) */
  saveSession: (snapshot: GuruSessionSnapshot) => void;
  /** 팔로우업 복사/수동 갱신 시 직전 스냅샷을 1단계 보관하고 다음 차수 기준점으로 전진 */
  advanceSession: (snapshot: GuruSessionSnapshot) => void;
  /** 직전 기준점으로 1단계 되돌리기 */
  rollbackSession: (guruId: string) => void;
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
            [snapshot.guruId]: {
              ...snapshot,
              reviewCount: snapshot.reviewCount ?? 1,
              previousSnapshot: undefined,
            },
          },
        })),

      advanceSession: (snapshot) =>
        set((state) => {
          const prev = state.sessions[snapshot.guruId];
          if (!prev) {
            return {
              sessions: {
                ...state.sessions,
                [snapshot.guruId]: {
                  ...snapshot,
                  reviewCount: snapshot.reviewCount ?? 1,
                  previousSnapshot: undefined,
                },
              },
            };
          }
          const { previousSnapshot: _ignored, ...prevWithoutUndo } = prev;
          void _ignored;
          return {
            sessions: {
              ...state.sessions,
              [snapshot.guruId]: {
                ...snapshot,
                reviewCount: snapshot.reviewCount ?? (prev.reviewCount ?? 1) + 1,
                previousSnapshot: prevWithoutUndo,
              },
            },
          };
        }),

      rollbackSession: (guruId) =>
        set((state) => {
          const curr = state.sessions[guruId];
          if (!curr?.previousSnapshot) return state;
          return {
            sessions: {
              ...state.sessions,
              [guruId]: {
                ...curr.previousSnapshot,
              },
            },
          };
        }),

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
