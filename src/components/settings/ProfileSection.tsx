import { useEffect, useRef, useState } from "react";
import { useProfileStore, useSettingsStore } from "@/stores";
import { useT } from "@/hooks";
import { Card, AutoResizeTextarea, Input, FeedbackIconText } from "@/components/common";
import { cn } from "@/utils";
import { User, CheckCircle2 } from "lucide-react";

export function ProfileSection() {
  const nickname = useProfileStore((s) => s.nickname);
  const age = useProfileStore((s) => s.age);
  const annualIncome = useProfileStore((s) => s.annualIncome);
  const monthlyBudget = useProfileStore((s) => s.monthlyBudget);
  const plan3y = useProfileStore((s) => s.plan3y);
  const plan5y = useProfileStore((s) => s.plan5y);
  const plan10y = useProfileStore((s) => s.plan10y);
  const notes = useProfileStore((s) => s.notes);
  const setProfile = useProfileStore((s) => s.setProfile);
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const t = useT();

  const [showSaved, setShowSaved] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    const showTimer = setTimeout(() => setShowSaved(true), 10);
    const hideTimer = setTimeout(() => setShowSaved(false), 2000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [
    nickname,
    age,
    annualIncome,
    monthlyBudget,
    plan3y,
    plan5y,
    plan10y,
    notes,
  ]);

  const inputCls =
    "w-full rounded-none border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-200 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors";

  const plans = [
    { key: "plan3y" as const, label: t.profile_plan3y_label, placeholder: t.profile_plan3y_placeholder, value: plan3y },
    { key: "plan5y" as const, label: t.profile_plan5y_label, placeholder: t.profile_plan5y_placeholder, value: plan5y },
    { key: "plan10y" as const, label: t.profile_plan10y_label, placeholder: t.profile_plan10y_placeholder, value: plan10y },
    { key: "notes" as const, label: t.profile_notes_label, placeholder: t.profile_notes_placeholder, value: notes },
  ];

  return (
    <Card
      title={
        <div className="flex items-center gap-2">
          <User className="size-4 text-amber-400" />
          {t.profile_title}
        </div>
      }
      action={
        <FeedbackIconText
          icon={CheckCircle2}
          text={t.profile_saved}
          animate={showSaved}
          className={showSaved ? "scale-100 text-emerald-500 opacity-100" : "scale-95 text-emerald-500 opacity-0"}
          textClassName="text-xs font-medium"
        />
      }
    >
      <div className="space-y-5">
        {/* 설명 */}
        <p className="text-sm leading-relaxed text-zinc-400">
          {t.profile_desc}
        </p>

        {/* 닉네임 / 나이 */}
        <div className="grid grid-cols-[1fr_100px] gap-3">
          <div className="space-y-1">
            <div className="text-xs font-medium text-zinc-400">
              {t.profile_nickname_label}
            </div>
            <Input
              type="text"
              placeholder={t.profile_nickname_placeholder}
              value={nickname ?? ""}
              onChange={(e) =>
                setProfile({ nickname: e.target.value })
              }
            />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium text-zinc-400">
              {t.profile_age_label}
            </div>
            <Input
              type="number"
              min={0}
              placeholder={t.profile_age_placeholder}
              value={age ?? ""}
              onChange={(e) =>
                setProfile({
                  age: e.target.value ? Number(e.target.value) : null,
                })
              }
            />
          </div>
        </div>

        {/* 연봉 / 월 투자 가능 금액 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="text-xs font-medium text-zinc-400">
              {t.profile_annual_income_label}
              <span className="ml-1 text-zinc-400">({baseCurrency})</span>
            </div>
            <Input
              type="number"
              min={0}
              placeholder={t.profile_annual_income_placeholder}
              value={annualIncome ?? ""}
              onChange={(e) =>
                setProfile({
                  annualIncome: e.target.value ? Number(e.target.value) : null,
                })
              }
            />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium text-zinc-400">
              {t.profile_monthly_budget_label}
              <span className="ml-1 text-zinc-400">({baseCurrency})</span>
            </div>
            <Input
              type="number"
              min={0}
              placeholder={t.profile_monthly_budget_placeholder}
              value={monthlyBudget ?? ""}
              onChange={(e) =>
                setProfile({
                  monthlyBudget: e.target.value ? Number(e.target.value) : null,
                })
              }
            />
          </div>
        </div>

        {/* 투자 계획 */}
        {plans.map(({ key, label, placeholder, value }) => (
          <div key={key} className="space-y-1">
            <div className="text-xs font-medium text-zinc-400">
              {label}
            </div>
            <AutoResizeTextarea
              className={cn(inputCls, "resize-none")}
              placeholder={placeholder}
              value={value ?? ""}
              onChange={(e) => setProfile({ [key]: e.target.value })}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
