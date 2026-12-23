/**
 * Wealth Compass local hypothetical planning model.
 *
 * The model accepts only user-entered planning assumptions. It does not carry
 * official Hong Kong cost data, approved financial rules, customer records,
 * suitability logic, product mapping, or an external integration.
 */

export const WEALTH_SCENARIO_MODEL_VERSION = "wealth-scenario-v1" as const;
export const WEALTH_SCENARIO_CURRENCY = "HKD" as const;

export const MODEL_GOVERNANCE = Object.freeze({
  officialCostsIncluded: false,
  officialRulesLoaded: false,
  inputMode: "USER_HYPOTHETICAL_ONLY",
  adviceMode: "NO_SUITABILITY_OR_FINANCIAL_ADVICE",
} as const);

export type RiskComfort = "NOT_SELECTED" | "LOW" | "MEDIUM" | "HIGH";
export type LiquidityPriority =
  | "NOT_SELECTED"
  | "PROTECT_RESERVE"
  | "BALANCE"
  | "LONG_TERM";

export type RiskPlanningInput = Readonly<{
  volatilityComfort: RiskComfort;
  liquidityPriority: LiquidityPriority;
}>;

export type WealthGoalRoleCode = "A" | "B" | "C" | "D" | "SKIP";
export type WealthGoalPriorityCode =
  | "EDUCATION"
  | "IDENTITY"
  | "LIQUIDITY"
  | "BUSINESS"
  | "PROTECTION"
  | "CROSS_BORDER"
  | "SUCCESSION"
  | "UNCLEAR"
  | "SKIP";
export type WealthGoalReviewCode = "A" | "B" | "C" | "D" | "SKIP";

export type BilingualCopy = readonly [string, string];

export const WEALTH_GOAL_OPTIONS = Object.freeze({
  role: [
    ["A", "主要相关成员都有明确角色", "All key members have clear roles"],
    ["B", "主要由一人牵头，其他成员会参与确认", "One person leads, with confirmation from others"],
    ["C", "主要由一人决定，其他成员较少参与", "One person decides with limited participation"],
    ["D", "角色不清楚，或经常难以达成一致", "Roles are unclear or agreement is often difficult"],
    ["SKIP", "暂不回答", "Prefer not to answer"],
  ],
  priorities: [
    ["EDUCATION", "子女教育", "Children's education"],
    ["IDENTITY", "身份或迁居", "Identity or relocation"],
    ["LIQUIDITY", "现金流与重大支出", "Cash flow and major spending"],
    ["BUSINESS", "企业与家庭边界", "Business and family boundaries"],
    ["PROTECTION", "保障与风险", "Protection and risk"],
    ["CROSS_BORDER", "跨境安排", "Cross-border arrangements"],
    ["SUCCESSION", "传承与接班", "Succession and continuity"],
    ["UNCLEAR", "暂未想清楚", "Not clear yet"],
    ["SKIP", "暂不回答", "Prefer not to answer"],
  ],
  review: [
    ["A", "有固定讨论、记录和复核方式", "Fixed discussion, record and review process"],
    ["B", "会共同讨论，但主要靠口头确认", "Discussed together, mostly confirmed verbally"],
    ["C", "多由一人处理，较少记录", "Mostly handled by one person, rarely recorded"],
    ["D", "没有固定方式或存在明显冲突", "No fixed process or clear conflict"],
    ["SKIP", "暂不回答", "Prefer not to answer"],
  ],
} as const);

export type WealthGoalInput = Readonly<{
  role: WealthGoalRoleCode;
  priorities: readonly WealthGoalPriorityCode[];
  review: WealthGoalReviewCode;
}>;

export type WealthGoalSummary = Readonly<{
  status: "READY" | "SKIPPED" | "INVALID";
  issues: readonly string[];
  selectedPriorityCodes: readonly WealthGoalPriorityCode[];
  selectedPriorityLabels: readonly BilingualCopy[];
  roleAction: BilingualCopy;
  reviewAction: BilingualCopy;
  hasOfficialScore: false;
}>;

const roleCodes: readonly WealthGoalRoleCode[] = ["A", "B", "C", "D", "SKIP"];
const priorityCodes: readonly WealthGoalPriorityCode[] = [
  "EDUCATION",
  "IDENTITY",
  "LIQUIDITY",
  "BUSINESS",
  "PROTECTION",
  "CROSS_BORDER",
  "SUCCESSION",
  "UNCLEAR",
  "SKIP",
];
const reviewCodes: readonly WealthGoalReviewCode[] = ["A", "B", "C", "D", "SKIP"];

const findGoalCopy = (
  options: readonly (readonly [string, string, string])[],
  code: string,
): BilingualCopy => {
  const option = options.find((candidate) => candidate[0] === code);
  return option ? [option[1], option[2]] : ["", ""];
};

const roleActions: Readonly<Record<WealthGoalRoleCode, BilingualCopy>> = {
  A: ["保留清晰的参与角色，并记录谁负责确认。", "Keep the clear participation roles and record who confirms decisions."],
  B: ["记录牵头人与确认人，避免重要决定只停留在口头。", "Record the lead and confirmers so important decisions do not stay verbal only."],
  C: ["先列出需要共同确认的决定和应被告知的家庭成员。", "List decisions that need shared confirmation and family members who should be informed."],
  D: ["先安排一次角色和优先顺序讨论，再决定后续复核方式。", "Start with a roles and priorities discussion before choosing a review process."],
  SKIP: ["未提供家庭决策角色资料。", "No family decision-role information was provided."],
};

const reviewActions: Readonly<Record<WealthGoalReviewCode, BilingualCopy>> = {
  A: ["保留固定讨论、记录和复核节奏。", "Keep the fixed discussion, record and review rhythm."],
  B: ["把共同讨论的结论留下一份简短记录。", "Leave a short record of the conclusions from joint discussions."],
  C: ["把一人处理的事项列出，并指定下一次共同复核时间。", "List the items handled by one person and set the next shared review time."],
  D: ["先建立固定讨论、记录和复核方式，处理明显分歧。", "Set a fixed discussion, record and review process and address clear disagreements."],
  SKIP: ["未提供家庭复核方式资料。", "No family review-process information was provided."],
};

export function validateWealthGoals(
  input: Partial<WealthGoalInput> | null | undefined,
): readonly string[] {
  if (!input) return ["INPUT_REQUIRED"];
  const issues: string[] = [];
  if (!roleCodes.includes(input.role as WealthGoalRoleCode)) issues.push("Q01_INVALID_OPTION");
  if (!reviewCodes.includes(input.review as WealthGoalReviewCode)) issues.push("Q04_INVALID_OPTION");
  if (!Array.isArray(input.priorities)) {
    issues.push("Q02_INVALID_OPTIONS");
    return issues;
  }
  if (input.priorities.length > 3) issues.push("Q02_MAX_THREE");
  if (new Set(input.priorities).size !== input.priorities.length) issues.push("Q02_DUPLICATE");
  for (const code of input.priorities) {
    if (!priorityCodes.includes(code)) issues.push("Q02_INVALID_OPTION");
  }
  if (
    (input.priorities.includes("SKIP") || input.priorities.includes("UNCLEAR")) &&
    input.priorities.length > 1
  ) {
    issues.push("Q02_EXCLUSIVE_CONFLICT");
  }
  return [...new Set(issues)];
}

/** Summarise the selected Q01/Q02/Q04 codes without applying V7 score rules. */
export function summarizeWealthGoals(
  input: WealthGoalInput | null | undefined,
): WealthGoalSummary {
  const issues = validateWealthGoals(input);
  const role = input?.role ?? "SKIP";
  const review = input?.review ?? "SKIP";
  const selectedPriorityCodes = (input?.priorities ?? []).filter(
    (code): code is WealthGoalPriorityCode =>
      code !== "SKIP" && code !== "UNCLEAR",
  );
  const selectedPriorityLabels = selectedPriorityCodes.map((code) =>
    findGoalCopy(WEALTH_GOAL_OPTIONS.priorities, code),
  );
  const status = issues.length > 0
    ? "INVALID"
    : selectedPriorityCodes.length > 0
      ? "READY"
      : "SKIPPED";
  return {
    status,
    issues,
    selectedPriorityCodes,
    selectedPriorityLabels,
    roleAction: roleActions[role],
    reviewAction: reviewActions[review],
    hasOfficialScore: false,
  };
}

export type WealthScenarioInput = Readonly<{
  monthlyRecurringCostHkd: number;
  monthlyIncomeHkd: number;
  educationBudgetHkd: number;
  cashReserveHkd: number;
  planningMonths: number;
  identityFundingTargetHkd: number | null;
  riskPlanning: RiskPlanningInput;
}>;

export type ValidationIssue = Readonly<{
  field: string;
  code:
    | "INPUT_REQUIRED"
    | "REQUIRED"
    | "INVALID_NUMBER"
    | "NEGATIVE"
    | "OUT_OF_RANGE"
    | "INVALID_OPTION";
  message: string;
}>;

export type CashFlowStatus = "SURPLUS" | "BREAK_EVEN" | "SHORTFALL";
export type ReserveCoverageBand =
  | "NO_RESERVE"
  | "UNDER_3_MONTHS"
  | "THREE_TO_SIX_MONTHS"
  | "SIX_MONTHS_OR_MORE";

export type WealthScenarioMetrics = Readonly<{
  living: Readonly<{
    monthlyRecurringCostHkd: number;
    planningMonths: number;
    projectedLivingCostHkd: number;
  }>;
  cashFlow: Readonly<{
    monthlyIncomeHkd: number;
    monthlyNetCashFlowHkd: number;
    projectedNetCashFlowHkd: number;
    status: CashFlowStatus;
  }>;
  reserve: Readonly<{
    cashReserveHkd: number;
    coverageMonths: number | null;
    coverageBand: ReserveCoverageBand;
    livingExpenseCoverageGapHkd: number;
    livingOnlyCashPositionAfterHorizonHkd: number;
  }>;
  education: Readonly<{
    budgetHkd: number;
    shareOfProjectedIncomePct: number | null;
  }>;
  identity: Readonly<{
    fundingTargetHkd: number | null;
    includedInLivingExpenseMath: false;
  }>;
}>;

export type WealthScenarioResult = Readonly<{
  status: "READY" | "INVALID";
  modelVersion: typeof WEALTH_SCENARIO_MODEL_VERSION;
  currency: typeof WEALTH_SCENARIO_CURRENCY;
  governance: typeof MODEL_GOVERNANCE;
  issues: readonly ValidationIssue[];
  metrics: WealthScenarioMetrics | null;
  riskPlanning: Readonly<{
    assessmentType: "SELF_REPORTED";
    volatilityComfort: RiskComfort;
    liquidityPriority: LiquidityPriority;
  }>;
}>;

const MAX_INPUT_HKD = 100_000_000;
const MIN_PLANNING_MONTHS = 1;
const MAX_PLANNING_MONTHS = 60;

const finiteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const rounded = (value: number, decimals = 2): number => {
  const factor = 10 ** decimals;
  const result = Math.round(value * factor) / factor;
  return Object.is(result, -0) ? 0 : result;
};

const riskComfortOptions: readonly RiskComfort[] = [
  "NOT_SELECTED",
  "LOW",
  "MEDIUM",
  "HIGH",
];

const liquidityPriorityOptions: readonly LiquidityPriority[] = [
  "NOT_SELECTED",
  "PROTECT_RESERVE",
  "BALANCE",
  "LONG_TERM",
];

const numericFields = [
  "monthlyRecurringCostHkd",
  "monthlyIncomeHkd",
  "educationBudgetHkd",
  "cashReserveHkd",
] as const;

const fieldLabel: Record<(typeof numericFields)[number], string> = {
  monthlyRecurringCostHkd: "monthly recurring costs",
  monthlyIncomeHkd: "monthly cash flow",
  educationBudgetHkd: "education budget",
  cashReserveHkd: "cash reserve",
};

/** Validate the local planning assumptions without applying a financial rule. */
export function validateWealthScenario(
  input: Partial<WealthScenarioInput> | null | undefined,
): readonly ValidationIssue[] {
  if (!input) {
    return [
      {
        field: "input",
        code: "INPUT_REQUIRED",
        message: "Planning assumptions are required.",
      },
    ];
  }

  const issues: ValidationIssue[] = [];
  for (const field of numericFields) {
    const value = input[field];
    if (value === undefined || value === null) {
      issues.push({
        field,
        code: "REQUIRED",
        message: `${fieldLabel[field]} is required.`,
      });
      continue;
    }
    if (!finiteNumber(value)) {
      issues.push({
        field,
        code: "INVALID_NUMBER",
        message: `${fieldLabel[field]} must be a finite number.`,
      });
      continue;
    }
    if (value < 0) {
      issues.push({
        field,
        code: "NEGATIVE",
        message: `${fieldLabel[field]} cannot be negative.`,
      });
    } else if (value > MAX_INPUT_HKD) {
      issues.push({
        field,
        code: "OUT_OF_RANGE",
        message: `${fieldLabel[field]} is outside the local input guard.`,
      });
    }
  }

  const planningMonths = input.planningMonths;
  if (planningMonths === undefined || planningMonths === null) {
    issues.push({
      field: "planningMonths",
      code: "REQUIRED",
      message: "A planning horizon is required.",
    });
  } else if (!finiteNumber(planningMonths) || !Number.isInteger(planningMonths)) {
    issues.push({
      field: "planningMonths",
      code: "INVALID_NUMBER",
      message: "The planning horizon must be a whole number of months.",
    });
  } else if (
    planningMonths < MIN_PLANNING_MONTHS ||
    planningMonths > MAX_PLANNING_MONTHS
  ) {
    issues.push({
      field: "planningMonths",
      code: "OUT_OF_RANGE",
      message: "The planning horizon must be between 1 and 60 months.",
    });
  }

  const identityTarget = input.identityFundingTargetHkd;
  if (identityTarget !== undefined && identityTarget !== null) {
    if (!finiteNumber(identityTarget)) {
      issues.push({
        field: "identityFundingTargetHkd",
        code: "INVALID_NUMBER",
        message: "The optional Identity funding target must be a finite number.",
      });
    } else if (identityTarget < 0) {
      issues.push({
        field: "identityFundingTargetHkd",
        code: "NEGATIVE",
        message: "The optional Identity funding target cannot be negative.",
      });
    } else if (identityTarget > MAX_INPUT_HKD) {
      issues.push({
        field: "identityFundingTargetHkd",
        code: "OUT_OF_RANGE",
        message: "The optional Identity funding target is outside the local input guard.",
      });
    }
  }

  const riskPlanning = input.riskPlanning;
  if (!riskPlanning || typeof riskPlanning !== "object") {
    issues.push({
      field: "riskPlanning",
      code: "REQUIRED",
      message: "Self-reported risk planning inputs are required.",
    });
  } else {
    if (!riskComfortOptions.includes(riskPlanning.volatilityComfort)) {
      issues.push({
        field: "riskPlanning.volatilityComfort",
        code: "INVALID_OPTION",
        message: "The volatility comfort choice is invalid.",
      });
    }
    if (!liquidityPriorityOptions.includes(riskPlanning.liquidityPriority)) {
      issues.push({
        field: "riskPlanning.liquidityPriority",
        code: "INVALID_OPTION",
        message: "The liquidity priority choice is invalid.",
      });
    }
  }

  return issues;
}

const coverageBand = (coverageMonths: number | null): ReserveCoverageBand => {
  if (coverageMonths === null || coverageMonths <= 0) return "NO_RESERVE";
  if (coverageMonths < 3) return "UNDER_3_MONTHS";
  if (coverageMonths < 6) return "THREE_TO_SIX_MONTHS";
  return "SIX_MONTHS_OR_MORE";
};

const cashFlowStatus = (monthlyNetCashFlowHkd: number): CashFlowStatus => {
  if (monthlyNetCashFlowHkd > 0) return "SURPLUS";
  if (monthlyNetCashFlowHkd < 0) return "SHORTFALL";
  return "BREAK_EVEN";
};

const riskResult = (
  input: Partial<WealthScenarioInput> | null | undefined,
): WealthScenarioResult["riskPlanning"] => ({
  assessmentType: "SELF_REPORTED",
  volatilityComfort: input?.riskPlanning?.volatilityComfort ?? "NOT_SELECTED",
  liquidityPriority: input?.riskPlanning?.liquidityPriority ?? "NOT_SELECTED",
});

/**
 * Calculate transparent, local-only scenario arithmetic.
 *
 * Identity funding is deliberately returned as a separate value and is never
 * added to living costs, cash-flow, reserve coverage, or the living cash
 * position. Education budget is also displayed separately from living costs.
 */
export function calculateWealthScenario(
  input: WealthScenarioInput | null | undefined,
): WealthScenarioResult {
  const issues = validateWealthScenario(input);
  if (issues.length > 0 || !input) {
    return {
      status: "INVALID",
      modelVersion: WEALTH_SCENARIO_MODEL_VERSION,
      currency: WEALTH_SCENARIO_CURRENCY,
      governance: MODEL_GOVERNANCE,
      issues,
      metrics: null,
      riskPlanning: riskResult(input),
    };
  }

  const {
    monthlyRecurringCostHkd,
    monthlyIncomeHkd,
    educationBudgetHkd,
    cashReserveHkd,
    planningMonths,
    identityFundingTargetHkd,
  } = input;
  const monthlyNetCashFlowHkd = rounded(
    monthlyIncomeHkd - monthlyRecurringCostHkd,
  );
  const projectedLivingCostHkd = rounded(
    monthlyRecurringCostHkd * planningMonths,
  );
  const projectedNetCashFlowHkd = rounded(
    monthlyNetCashFlowHkd * planningMonths,
  );
  const coverageMonths =
    monthlyRecurringCostHkd > 0
      ? rounded(cashReserveHkd / monthlyRecurringCostHkd)
      : null;
  const livingExpenseCoverageGapHkd = rounded(
    Math.max(0, projectedLivingCostHkd - cashReserveHkd),
  );
  const projectedIncomeHkd = rounded(monthlyIncomeHkd * planningMonths);
  const shareOfProjectedIncomePct =
    projectedIncomeHkd > 0
      ? rounded((educationBudgetHkd / projectedIncomeHkd) * 100)
      : null;

  return {
    status: "READY",
    modelVersion: WEALTH_SCENARIO_MODEL_VERSION,
    currency: WEALTH_SCENARIO_CURRENCY,
    governance: MODEL_GOVERNANCE,
    issues: [],
    metrics: {
      living: {
        monthlyRecurringCostHkd,
        planningMonths,
        projectedLivingCostHkd,
      },
      cashFlow: {
        monthlyIncomeHkd,
        monthlyNetCashFlowHkd,
        projectedNetCashFlowHkd,
        status: cashFlowStatus(monthlyNetCashFlowHkd),
      },
      reserve: {
        cashReserveHkd,
        coverageMonths,
        coverageBand: coverageBand(coverageMonths),
        livingExpenseCoverageGapHkd,
        livingOnlyCashPositionAfterHorizonHkd: rounded(
          cashReserveHkd + projectedNetCashFlowHkd,
        ),
      },
      education: {
        budgetHkd: educationBudgetHkd,
        shareOfProjectedIncomePct,
      },
      identity: {
        fundingTargetHkd: identityFundingTargetHkd ?? null,
        includedInLivingExpenseMath: false,
      },
    },
    riskPlanning: riskResult(input),
  };
}
