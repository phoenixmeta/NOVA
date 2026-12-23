import {
  validateWealthScenario,
  type WealthScenarioInput,
} from "./wealth-model.ts";

/**
 * Versioned, local-only arithmetic for the family wealth checkup.
 *
 * This module accepts only the two in-memory inputs supplied by the Wealth
 * surface. It has no persistence, network, CRM, WeCom, product, return or
 * suitability behaviour.
 */
export const FAMILY_WEALTH_REPORT_VERSION = "family-wealth-report-v1" as const;
export const FAMILY_WEALTH_CURRENCY = "HKD" as const;

export type FamilyWealthField =
  | "assetsHkd"
  | "liabilitiesHkd"
  | "liquidAssetsHkd"
  | "monthlyDebtPaymentHkd"
  | "reserveMonths"
  | "educationAllocatedHkd"
  | "identityAllocatedHkd"
  | "retirementTargetHkd"
  | "retirementAllocatedHkd"
  | "retirementMonths"
  | "stressIncreasePct";

export type FamilyWealthFieldMetadata = Readonly<{
  min: number;
  max: number;
  step: number;
}>;

const MAX_HKD = 100_000_000;

/** Input bounds shared by the browser controls and this pure model. */
export const FAMILY_WEALTH_FIELDS: Readonly<
  Record<FamilyWealthField, FamilyWealthFieldMetadata>
> = Object.freeze({
  assetsHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  liabilitiesHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  liquidAssetsHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  monthlyDebtPaymentHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  reserveMonths: { min: 1, max: 60, step: 1 },
  educationAllocatedHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  identityAllocatedHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  retirementTargetHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  retirementAllocatedHkd: { min: 0, max: MAX_HKD, step: 0.01 },
  retirementMonths: { min: 1, max: 600, step: 1 },
  stressIncreasePct: { min: 0, max: 100, step: 0.01 },
});

export type FamilyWealthAssumptions = Readonly<{
  assetsHkd: number;
  liabilitiesHkd: number;
  liquidAssetsHkd: number;
  monthlyDebtPaymentHkd: number;
  reserveMonths: number;
  educationAllocatedHkd: number;
  identityAllocatedHkd: number;
  retirementTargetHkd: number | null;
  retirementAllocatedHkd: number;
  retirementMonths: number | null;
  stressIncreasePct: number;
}>;

export type FamilyWealthIssue = Readonly<{
  field: string;
  code: string;
}>;

type Goal = Readonly<{
  targetHkd: number;
  allocatedHkd: number;
  months: number;
  gapHkd: number;
  monthlyGapHkd: number;
}>;

type Scenario = Readonly<{
  living: Readonly<{
    monthlyRecurringCostHkd: number;
    projectedLivingCostHkd: number;
    monthlyNetCashFlowHkd: number;
    reserveCoverageMonths: number | null;
    reserveTargetHkd: number;
    reserveGapHkd: number;
    projectedLiquidityGapHkd: number;
  }>;
  education: Goal;
  identity: Goal | null;
  retirement: Goal | null;
}>;

export type FamilyWealthReport =
  | Readonly<{
      status: "INVALID";
      issues: readonly FamilyWealthIssue[];
    }>
  | Readonly<{
      status: "READY";
      version: typeof FAMILY_WEALTH_REPORT_VERSION;
      currency: typeof FAMILY_WEALTH_CURRENCY;
      assumptions: FamilyWealthAssumptions;
      balance: Readonly<{
        netWorthHkd: number;
        unallocatedLiquidHkd: number;
        liquidSharePct: number | null;
      }>;
      scenarios: Readonly<{
        base: Scenario;
        stress: Scenario;
      }>;
    }>;

const assumptionFields = Object.keys(
  FAMILY_WEALTH_FIELDS,
) as readonly FamilyWealthField[];

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const nearlyEqual = (left: number, right: number): boolean =>
  Math.abs(left - right) <= 1e-8;

const isCentValue = (value: number): boolean => {
  const scaled = value * 100;
  const tolerance = Number.EPSILON * Math.max(1, Math.abs(scaled)) * 8;
  return Math.abs(scaled - Math.round(scaled)) <= tolerance;
};

const toCents = (value: number): number => Math.round(value * 100);
const fromCents = (value: number): number => value / 100;

const rounded = (value: number, decimals = 2): number => {
  const factor = 10 ** decimals;
  const result = Math.round(value * factor) / factor;
  return Object.is(result, -0) ? 0 : result;
};

const normalizeAmount = (value: number): number => fromCents(toCents(value));

function pushIssue(issues: FamilyWealthIssue[], field: string, code: string) {
  issues.push({ field, code });
}

function validateAssumptions(
  assumptions: FamilyWealthAssumptions | null | undefined,
): readonly FamilyWealthIssue[] {
  const issues: FamilyWealthIssue[] = [];
  if (!assumptions || typeof assumptions !== "object") {
    pushIssue(issues, "assumptions", "INPUT_REQUIRED");
    return issues;
  }

  for (const field of assumptionFields) {
    const value = assumptions[field];
    const nullableRetirementField =
      field === "retirementTargetHkd" || field === "retirementMonths";
    if (value === undefined || (value === null && !nullableRetirementField)) {
      pushIssue(issues, field, "REQUIRED");
      continue;
    }
    if (value === null) continue;
    if (!isFiniteNumber(value)) {
      pushIssue(issues, field, "INVALID_NUMBER");
      continue;
    }
    const metadata = FAMILY_WEALTH_FIELDS[field];
    if (value < metadata.min || value > metadata.max) {
      pushIssue(issues, field, "OUT_OF_RANGE");
      continue;
    }
    if (!isCentValue(value)) {
      pushIssue(issues, field, "PRECISION");
      continue;
    }
    if (metadata.step === 1 && !Number.isInteger(value)) {
      pushIssue(issues, field, "WHOLE_NUMBER_REQUIRED");
    }
  }

  const retirementTarget = assumptions.retirementTargetHkd;
  const retirementMonths = assumptions.retirementMonths;
  if ((retirementTarget === null) !== (retirementMonths === null)) {
    pushIssue(issues, "retirementTargetHkd", "RETIREMENT_GOAL_PAIR_REQUIRED");
    pushIssue(issues, "retirementMonths", "RETIREMENT_GOAL_PAIR_REQUIRED");
  }

  return issues;
}

function normalizeAssumptions(
  assumptions: FamilyWealthAssumptions,
): FamilyWealthAssumptions {
  return {
    assetsHkd: normalizeAmount(assumptions.assetsHkd),
    liabilitiesHkd: normalizeAmount(assumptions.liabilitiesHkd),
    liquidAssetsHkd: normalizeAmount(assumptions.liquidAssetsHkd),
    monthlyDebtPaymentHkd: normalizeAmount(assumptions.monthlyDebtPaymentHkd),
    reserveMonths: assumptions.reserveMonths,
    educationAllocatedHkd: normalizeAmount(assumptions.educationAllocatedHkd),
    identityAllocatedHkd: normalizeAmount(assumptions.identityAllocatedHkd),
    retirementTargetHkd:
      assumptions.retirementTargetHkd === null
        ? null
        : normalizeAmount(assumptions.retirementTargetHkd),
    retirementAllocatedHkd: normalizeAmount(assumptions.retirementAllocatedHkd),
    retirementMonths: assumptions.retirementMonths,
    stressIncreasePct: rounded(assumptions.stressIncreasePct),
  };
}

function goal(
  targetCents: number,
  allocatedCents: number,
  months: number,
): Goal {
  const gapCents = Math.max(0, targetCents - allocatedCents);
  return {
    targetHkd: fromCents(targetCents),
    allocatedHkd: fromCents(allocatedCents),
    months,
    gapHkd: fromCents(gapCents),
    monthlyGapHkd: fromCents(Math.round(gapCents / months)),
  };
}

function stressedCents(amountHkd: number, percent: number): number {
  const percentInBasisPoints = Math.round(percent * 100);
  return Math.round(toCents(amountHkd) * (10_000 + percentInBasisPoints) / 10_000);
}

function maybeGoal(
  targetHkd: number | null,
  allocatedHkd: number,
  months: number,
  stressIncreasePct: number,
): Goal | null {
  if (targetHkd === null) return null;
  return goal(stressedCents(targetHkd, stressIncreasePct), toCents(allocatedHkd), months);
}

function makeScenario(
  baseline: WealthScenarioInput,
  assumptions: FamilyWealthAssumptions,
  unallocatedLiquidCents: number,
  stress: boolean,
): Scenario {
  const stressIncreasePct = stress ? assumptions.stressIncreasePct : 0;
  const recurringCostCents = stressedCents(baseline.monthlyRecurringCostHkd, stressIncreasePct);
  const debtPaymentCents = toCents(assumptions.monthlyDebtPaymentHkd);
  const monthlyIncomeCents = toCents(baseline.monthlyIncomeHkd);
  const monthlyOutflowCents = recurringCostCents + debtPaymentCents;
  const monthlyNetCashFlowCents = monthlyIncomeCents - monthlyOutflowCents;
  const planningMonths = baseline.planningMonths;
  const reserveCents = toCents(baseline.cashReserveHkd);
  const reserveDenominatorCents = monthlyOutflowCents;
  const reserveCoverageMonths = reserveDenominatorCents > 0
    ? rounded(reserveCents / reserveDenominatorCents)
    : null;
  const reserveTargetCents =
    reserveDenominatorCents * assumptions.reserveMonths;
  const reserveGapCents = Math.max(0, reserveTargetCents - reserveCents);
  const projectedLiquidityPositionCents =
    reserveCents +
    unallocatedLiquidCents +
    monthlyNetCashFlowCents * planningMonths;

  const educationTargetCents = stressedCents(baseline.educationBudgetHkd, stressIncreasePct);
  const education = goal(
    educationTargetCents,
    toCents(assumptions.educationAllocatedHkd),
    planningMonths,
  );
  const identity = maybeGoal(
    baseline.identityFundingTargetHkd ?? null,
    assumptions.identityAllocatedHkd,
    planningMonths,
    0,
  );
  const retirement = maybeGoal(
    assumptions.retirementTargetHkd,
    assumptions.retirementAllocatedHkd,
    assumptions.retirementMonths ?? planningMonths,
    stressIncreasePct,
  );

  return {
    living: {
      monthlyRecurringCostHkd: fromCents(recurringCostCents),
      projectedLivingCostHkd: fromCents(recurringCostCents * planningMonths),
      monthlyNetCashFlowHkd: fromCents(monthlyNetCashFlowCents),
      reserveCoverageMonths,
      reserveTargetHkd: fromCents(reserveTargetCents),
      reserveGapHkd: fromCents(reserveGapCents),
      projectedLiquidityGapHkd: fromCents(
        Math.max(0, -projectedLiquidityPositionCents),
      ),
    },
    education,
    identity,
    retirement,
  };
}

/**
 * Build a transparent family report from the existing Wealth assumptions and
 * the additional family-level totals. The report is arithmetic only. It does
 * not project investment growth, future returns or future income.
 */
export function calculateFamilyWealthReport(
  baseline: WealthScenarioInput | null | undefined,
  assumptions: FamilyWealthAssumptions | null | undefined,
): FamilyWealthReport {
  const issues: FamilyWealthIssue[] = [];
  const baselineIssues = validateWealthScenario(baseline);
  for (const issue of baselineIssues) {
    pushIssue(issues, issue.field, issue.code);
  }
  for (const issue of validateAssumptions(assumptions)) {
    issues.push(issue);
  }
  if (baseline && assumptions) {
    const numeric = (field: FamilyWealthField): number | null => {
      const value = assumptions[field];
      return isFiniteNumber(value) ? value : null;
    };
    const assets = numeric("assetsHkd");
    const liquidAssets = numeric("liquidAssetsHkd");
    const reserve = isFiniteNumber(baseline.cashReserveHkd)
      ? baseline.cashReserveHkd
      : null;
    const educationAllocated = numeric("educationAllocatedHkd");
    const identityAllocated = numeric("identityAllocatedHkd");
    const retirementAllocated = numeric("retirementAllocatedHkd");
    if (assets !== null && liquidAssets !== null && toCents(liquidAssets) > toCents(assets)) {
      pushIssue(issues, "liquidAssetsHkd", "LIQUID_EXCEEDS_ASSETS");
    }
    if (liquidAssets !== null && reserve !== null && toCents(reserve) > toCents(liquidAssets)) {
      pushIssue(issues, "cashReserveHkd", "RESERVE_EXCEEDS_LIQUID");
    }
    if (
      liquidAssets !== null &&
      reserve !== null &&
      educationAllocated !== null &&
      identityAllocated !== null &&
      retirementAllocated !== null &&
      toCents(reserve) + toCents(educationAllocated) + toCents(identityAllocated) + toCents(retirementAllocated) > toCents(liquidAssets)
    ) {
      pushIssue(issues, "liquidAssetsHkd", "LIQUIDITY_DOUBLE_COUNT");
    }
    if (
      educationAllocated !== null &&
      educationAllocated > 0 &&
      baseline.educationBudgetHkd <= 0
    ) {
      pushIssue(
        issues,
        "educationAllocatedHkd",
        "EDUCATION_ALLOCATION_WITHOUT_GOAL",
      );
    }
    if (
      identityAllocated !== null &&
      identityAllocated > 0 &&
      baseline.identityFundingTargetHkd == null
    ) {
      pushIssue(
        issues,
        "identityAllocatedHkd",
        "IDENTITY_ALLOCATION_WITHOUT_GOAL",
      );
    }
    if (
      retirementAllocated !== null &&
      retirementAllocated > 0 &&
      assumptions.retirementTargetHkd === null
    ) {
      pushIssue(
        issues,
        "retirementAllocatedHkd",
        "RETIREMENT_ALLOCATION_WITHOUT_GOAL",
      );
    }
  }
  if (issues.length > 0 || !baseline || !assumptions) {
    return { status: "INVALID", issues };
  }

  const normalized = normalizeAssumptions(assumptions);
  const assetsCents = toCents(normalized.assetsHkd);
  const liabilitiesCents = toCents(normalized.liabilitiesHkd);
  const liquidAssetsCents = toCents(normalized.liquidAssetsHkd);
  const reserveCents = toCents(baseline.cashReserveHkd);
  const educationAllocatedCents = toCents(normalized.educationAllocatedHkd);
  const identityAllocatedCents = toCents(normalized.identityAllocatedHkd);
  const retirementAllocatedCents = toCents(normalized.retirementAllocatedHkd);
  const earmarkedCents =
    educationAllocatedCents + identityAllocatedCents + retirementAllocatedCents;
  const allocationAndReserveCents = reserveCents + earmarkedCents;
  const unallocatedLiquidCents = liquidAssetsCents - allocationAndReserveCents;
  const balance = {
    netWorthHkd: fromCents(assetsCents - liabilitiesCents),
    unallocatedLiquidHkd: fromCents(unallocatedLiquidCents),
    liquidSharePct: assetsCents > 0
      ? rounded((liquidAssetsCents / assetsCents) * 100)
      : null,
  };

  return {
    status: "READY",
    version: FAMILY_WEALTH_REPORT_VERSION,
    currency: FAMILY_WEALTH_CURRENCY,
    assumptions: normalized,
    balance,
    scenarios: {
      base: makeScenario(baseline, normalized, unallocatedLiquidCents, false),
      stress: makeScenario(baseline, normalized, unallocatedLiquidCents, true),
    },
  };
}
