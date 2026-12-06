import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import type { UserProfile } from "@/types";

export type { UserProfile };

interface ProfileState extends UserProfile {
  setProfile: (patch: Partial<UserProfile>) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      nickname: "",
      age: null,
      annualIncome: null,
      monthlyBudget: null,
      plan3y: "",
      plan5y: "",
      plan10y: "",
      notes: "",

      setProfile: (patch) => set(patch),
    }),
    {
      name: STORAGE_KEYS.PROFILE,
    },
  ),
);
