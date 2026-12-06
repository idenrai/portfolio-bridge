export interface FireCalculationParams {
  currentAssets: number;
  monthlySavings: number;
  expectedReturnRate: number; // in %
  targetAmount: number;
  currentAge: number | null;
  /** 은퇴 후 기대 수명 (기본값: 100세) */
  targetLongevity?: number;
}

export interface FireDataPoint {
  year: number;
  age: number | null;
  asset: number;
  target: number;
  contributions?: number;
}

export interface FireSensitivity {
  /** 월 저축액 +20% 시 단축되는 연수 */
  savingsBoostYearsSaved: number;
  /** 연 기대수익률 +1%p 시 단축되는 연수 */
  returnBoostYearsSaved: number;
}

export interface FireResult {
  data: FireDataPoint[];
  successYear: number | null;
  successAge: number | null;
  alreadyReached: boolean;
  isInvalidInput?: boolean;
  /** 은퇴 후 기대 수명까지의 인출 지속 연수 */
  retirementYears?: number | null;
  /** 인출 기간이 30년을 초과하는 조기 은퇴 여부 (30년 초과 시 보수적 인출률 권장) */
  isExtendedRetirement?: boolean;
  /** 계산에 적용된 기대 수명 (기본값: 100) */
  targetLongevity?: number;
}

export function calculateFire(params: FireCalculationParams, maxYears: number = 60): FireResult {
  const { currentAssets, monthlySavings, expectedReturnRate, targetAmount, currentAge } = params;
  const targetLongevity = params.targetLongevity ?? 100;

  if (
    !Number.isFinite(targetAmount) ||
    targetAmount <= 0 ||
    !Number.isFinite(currentAssets) ||
    !Number.isFinite(monthlySavings) ||
    monthlySavings < 0 ||
    !Number.isFinite(expectedReturnRate)
  ) {
    return {
      data: [],
      successYear: null,
      successAge: null,
      alreadyReached: false,
      isInvalidInput: true,
      targetLongevity,
    };
  }

  if (currentAssets >= targetAmount) {
    const retirementYears = currentAge !== null ? Math.max(0, targetLongevity - currentAge) : null;
    return {
      data: [
        {
          year: 0,
          age: currentAge,
          asset: currentAssets,
          target: targetAmount,
          contributions: currentAssets,
        },
      ],
      successYear: 0,
      successAge: currentAge,
      alreadyReached: true,
      retirementYears,
      isExtendedRetirement: retirementYears !== null && retirementYears > 30,
      targetLongevity,
    };
  }

  if (monthlySavings > targetAmount) {
    return {
      data: [],
      successYear: null,
      successAge: null,
      alreadyReached: false,
      isInvalidInput: true,
      targetLongevity,
    };
  }

  const annualReturnRate = expectedReturnRate / 100;
  const annualSavings = monthlySavings * 12;

  let current = currentAssets;
  let year = 0;
  let successYear: number | null = null;
  const data: FireDataPoint[] = [];

  data.push({
    year: 0,
    age: currentAge,
    asset: current,
    target: targetAmount,
    contributions: currentAssets,
  });

  while (year < maxYears) {
    year++;
    // Simple compound: End of year balance = (start balance * (1 + rate)) + annual savings
    current = current * (1 + annualReturnRate) + annualSavings;

    const currentAgeForYear = currentAge !== null ? currentAge + year : null;

    data.push({
      year,
      age: currentAgeForYear,
      asset: current,
      target: targetAmount,
      contributions: currentAssets + annualSavings * year,
    });

    if (current >= targetAmount && successYear === null) {
      successYear = year;
      break; 
    }
  }

  // Add up to 3 more years after reaching the goal to make the chart look complete
  if (successYear !== null) {
    const extraYears = Math.min(3, maxYears - year);
    for (let i = 0; i < extraYears; i++) {
      year++;
      current = current * (1 + annualReturnRate) + annualSavings;
      data.push({
        year,
        age: currentAge !== null ? currentAge + year : null,
        asset: current,
        target: targetAmount,
        contributions: currentAssets + annualSavings * year,
      });
    }
  }

  const successAge =
    successYear !== null && currentAge !== null ? currentAge + successYear : null;
  const retirementYears =
    successAge !== null ? Math.max(0, targetLongevity - successAge) : null;

  return {
    data,
    successYear,
    successAge,
    alreadyReached: false,
    retirementYears,
    isExtendedRetirement: retirementYears !== null && retirementYears > 30,
    targetLongevity,
  };
}

/**
 * Calculate required FIRE target amount using the Safe Withdrawal Rate
 * e.g., 4% rule: Target = (Monthly Expense * 12) / 0.04
 */
export function getTargetAmountFromExpense(monthlyExpense: number, safeWithdrawalRate: number): number {
  if (safeWithdrawalRate <= 0) return 0;
  const annualExpense = monthlyExpense * 12;
  return annualExpense / (safeWithdrawalRate / 100);
}

/**
 * 저축액(+20%) 및 수익률(+1%p) 조정 시 단축되는 FIRE 달성 연수를 계산
 */
export function calculateFireSensitivity(
  params: FireCalculationParams,
  baseYears: number | null,
  maxYears: number = 60,
): FireSensitivity {
  if (baseYears === null || baseYears <= 0) {
    return { savingsBoostYearsSaved: 0, returnBoostYearsSaved: 0 };
  }

  let savingsBoostYearsSaved = 0;
  if (params.monthlySavings > 0) {
    const alt = calculateFire(
      { ...params, monthlySavings: params.monthlySavings * 1.2 },
      maxYears,
    );
    if (!alt.isInvalidInput && alt.successYear !== null) {
      savingsBoostYearsSaved = Math.max(0, baseYears - alt.successYear);
    }
  }

  let returnBoostYearsSaved = 0;
  const altReturn = calculateFire(
    { ...params, expectedReturnRate: params.expectedReturnRate + 1 },
    maxYears,
  );
  if (!altReturn.isInvalidInput && altReturn.successYear !== null) {
    returnBoostYearsSaved = Math.max(0, baseYears - altReturn.successYear);
  }

  return { savingsBoostYearsSaved, returnBoostYearsSaved };
}
