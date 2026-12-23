import { useEffect, useMemo, useState } from "react";
import { FamilyWealthPlanner } from "./family-wealth-planner";
import styles from "./wealth-assessment.module.css";
import {
  calculateWealthScenario,
  summarizeWealthGoals,
  WEALTH_GOAL_OPTIONS,
  type LiquidityPriority,
  type RiskComfort,
  type WealthGoalPriorityCode,
  type WealthGoalReviewCode,
  type WealthGoalRoleCode,
  type WealthScenarioInput,
  type WealthScenarioResult,
} from "./wealth-model";

export type WealthAssessmentProps = Readonly<{
  locale: "zh" | "en";
}>;

type Draft = Readonly<{
  monthlyRecurringCostHkd: string;
  monthlyIncomeHkd: string;
  educationBudgetHkd: string;
  cashReserveHkd: string;
  planningMonths: string;
  identityFundingTargetHkd: string;
  volatilityComfort: RiskComfort;
  liquidityPriority: LiquidityPriority;
  goalRole: WealthGoalRoleCode;
  goalPriorities: readonly WealthGoalPriorityCode[];
  goalReview: WealthGoalReviewCode;
}>;

const initialDraft: Draft = {
  monthlyRecurringCostHkd: "",
  monthlyIncomeHkd: "",
  educationBudgetHkd: "",
  cashReserveHkd: "",
  planningMonths: "12",
  identityFundingTargetHkd: "",
  volatilityComfort: "NOT_SELECTED",
  liquidityPriority: "NOT_SELECTED",
  goalRole: "SKIP",
  goalPriorities: ["SKIP"],
  goalReview: "SKIP",
};

const dimensions = [
  {
    code: "D1",
    zh: "家庭目标与决策协同",
    en: "Family goals & decision alignment",
    detailZh: "目标、参与人和重要决定是否清楚。",
    detailEn: "Goals, roles and important decisions.",
  },
  {
    code: "D2",
    zh: "资产负债可视与结构",
    en: "Asset, liability visibility & structure",
    detailZh: "家庭、企业、资产、负债和关键资料的关系。",
    detailEn: "Household, business, assets, liabilities and records.",
  },
  {
    code: "D3",
    zh: "现金流与应急韧性",
    en: "Cash flow & emergency resilience",
    detailZh: "收入中断或重大支出时的缓冲空间。",
    detailEn: "Buffer space if income stops or costs change.",
  },
  {
    code: "D4",
    zh: "保障与风险隔离",
    en: "Protection & risk separation",
    detailZh: "关键成员、企业责任和家庭风险的复核范围。",
    detailEn: "Key-person, business and household risk review scope.",
  },
  {
    code: "D5",
    zh: "跨境身份与税务协调",
    en: "Cross-border identity & tax coordination",
    detailZh: "身份、迁居、账户、企业和申报之间的问题地图。",
    detailEn: "Questions across identity, moves, accounts, business and filings.",
  },
  {
    code: "D6",
    zh: "传承治理与信息连续",
    en: "Succession governance & information continuity",
    detailZh: "关键资料、授权人和行动顺序能否被找到。",
    detailEn: "Whether records, permissions and action order can be found.",
  },
] as const;

const copy = (locale: "zh" | "en", zh: string, en: string): string =>
  locale === "zh" ? zh : en;

const parseNumber = (value: string): number | null => {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const toInput = (draft: Draft): WealthScenarioInput | null => {
  const monthlyRecurringCostHkd = parseNumber(draft.monthlyRecurringCostHkd);
  const monthlyIncomeHkd = parseNumber(draft.monthlyIncomeHkd);
  const educationBudgetHkd = parseNumber(draft.educationBudgetHkd);
  const cashReserveHkd = parseNumber(draft.cashReserveHkd);
  const planningMonths = parseNumber(draft.planningMonths);
  const identityFundingTargetHkd = parseNumber(draft.identityFundingTargetHkd);
  if (
    monthlyRecurringCostHkd === null ||
    monthlyIncomeHkd === null ||
    educationBudgetHkd === null ||
    cashReserveHkd === null ||
    planningMonths === null
  ) {
    return null;
  }
  return {
    monthlyRecurringCostHkd,
    monthlyIncomeHkd,
    educationBudgetHkd,
    cashReserveHkd,
    planningMonths,
    identityFundingTargetHkd,
    riskPlanning: {
      volatilityComfort: draft.volatilityComfort,
      liquidityPriority: draft.liquidityPriority,
    },
  };
};

const formatHkd = (locale: "zh" | "en", value: number | null): string => {
  if (value === null) return copy(locale, "未填写", "Not entered");
  return new Intl.NumberFormat(locale === "zh" ? "zh-HK" : "en-HK", {
    style: "currency",
    currency: "HKD",
    maximumFractionDigits: 0,
  }).format(value);
};

const formatNumber = (locale: "zh" | "en", value: number | null): string => {
  if (value === null) return copy(locale, "未填写", "Not entered");
  return new Intl.NumberFormat(locale === "zh" ? "zh-HK" : "en-HK", {
    maximumFractionDigits: 2,
  }).format(value);
};

const riskComfortLabel = (locale: "zh" | "en", value: RiskComfort): string => {
  const labels: Record<RiskComfort, readonly [string, string]> = {
    NOT_SELECTED: ["未选择", "Not selected"],
    LOW: ["较少接受波动", "Prefer less volatility"],
    MEDIUM: ["可以接受部分波动", "Can accept some volatility"],
    HIGH: ["可以接受较大波动", "Can accept more volatility"],
  };
  return copy(locale, labels[value][0], labels[value][1]);
};

const liquidityLabel = (
  locale: "zh" | "en",
  value: LiquidityPriority,
): string => {
  const labels: Record<LiquidityPriority, readonly [string, string]> = {
    NOT_SELECTED: ["未选择", "Not selected"],
    PROTECT_RESERVE: ["优先保留流动储备", "Prioritise liquid reserves"],
    BALANCE: ["在储备与长期目标之间平衡", "Balance reserves and longer-term goals"],
    LONG_TERM: ["较重视长期目标", "Place more emphasis on longer-term goals"],
  };
  return copy(locale, labels[value][0], labels[value][1]);
};

const flowStatusLabel = (
  locale: "zh" | "en",
  result: WealthScenarioResult,
): string => {
  if (!result.metrics) return copy(locale, "需要补充输入", "More input needed");
  const status = result.metrics.cashFlow.status;
  if (status === "SURPLUS") return copy(locale, "假设有结余", "Hypothetical surplus");
  if (status === "SHORTFALL") return copy(locale, "假设有缺口", "Hypothetical shortfall");
  return copy(locale, "假设收支平衡", "Hypothetical break-even");
};

/**
 * Local-only Wealth Compass scenario surface.
 *
 * The component intentionally accepts only locale. Integration links and
 * downstream lead actions belong to the owning Website/Identity surface.
 */
export function WealthAssessment({ locale }: WealthAssessmentProps) {
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [submitted, setSubmitted] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setDraft(initialDraft);
      setSubmitted(false);
      setWithdrawn(false);
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const input = useMemo(() => toInput(draft), [draft]);
  const result = useMemo(
    () => (input ? calculateWealthScenario(input) : null),
    [input],
  );
  const goalSummary = useMemo(
    () =>
      summarizeWealthGoals({
        role: draft.goalRole,
        priorities: draft.goalPriorities,
        review: draft.goalReview,
      }),
    [draft.goalPriorities, draft.goalReview, draft.goalRole],
  );

  function update<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
    setWithdrawn(false);
  }

  const toggleGoalPriority = (code: WealthGoalPriorityCode) => {
    setDraft((current) => {
      if (code === "SKIP" || code === "UNCLEAR") {
        return { ...current, goalPriorities: [code] };
      }
      const withoutExclusive = current.goalPriorities.filter(
        (selected) => selected !== "SKIP" && selected !== "UNCLEAR",
      );
      const next = withoutExclusive.includes(code)
        ? withoutExclusive.filter((selected) => selected !== code)
        : withoutExclusive.length < 3
          ? [...withoutExclusive, code]
          : withoutExclusive;
      return {
        ...current,
        goalPriorities: next.length > 0 ? next : ["SKIP"],
      };
    });
    setWithdrawn(false);
  };

  const clear = () => {
    setDraft(initialDraft);
    setSubmitted(false);
    setWithdrawn(false);
  };

  const withdraw = () => {
    setDraft(initialDraft);
    setSubmitted(false);
    setWithdrawn(true);
  };

  return (
    <section className={styles.assessment} data-testid="wealth-assessment">
      <p className={styles.eyebrow}>PHOENIX WEALTH COMPASS™</p>
      <h1 className={styles.title}>
        {copy(locale, "从家庭当下开始，做一个可核对的假设。", "Start with the family's present and a checkable assumption.")}
      </h1>
      <p className={styles.lede}>
        {copy(
          locale,
          "这是本地浏览器内的 Wealth Compass 规划输入。金额均由您自行填写为假设值，系统不会收集姓名、账号、精确资产资料或自由文本。",
          "This is a local Wealth Compass planning surface. You enter hypothetical amounts yourself. It collects no name, account, exact asset detail or free text.",
        )}
      </p>

      <div className={styles.notice} role="note">
        {copy(
          locale,
          "以下 HKD 情景不是官方香港生活成本、移民资金规则或投资规则。结果只做算术整理，不是适当性评估、投资建议、产品推荐或收益保证。",
          "The HKD scenario below is not an official Hong Kong cost model, immigration funding rule or investment rule. It is arithmetic only, not a suitability assessment, financial advice, product recommendation or return guarantee.",
        )}
      </div>

      <div className={styles.dimensions} data-testid="wealth-v7-dimensions">
        {dimensions.map((dimension) => (
          <article className={styles.dimension} key={dimension.code}>
            <span className={styles.dimensionCode}>{dimension.code}</span>
            <h2>{copy(locale, dimension.zh, dimension.en)}</h2>
            <p>{copy(locale, dimension.detailZh, dimension.detailEn)}</p>
          </article>
        ))}
      </div>

      <fieldset className={styles.fieldset} data-testid="wealth-goal-assessment">
        <legend>
          {copy(locale, "家庭目标与决策协同", "Family goals and decision alignment")}
        </legend>
        <p className={styles.fieldsetHint}>
          {copy(
            locale,
            "以下为 V7 冻结题库 Q01、Q02、Q04 的结构化选择。可跳过，不填写其他说明。系统只整理选择，不计算正式分数。",
            "These are structured choices adapted from the V7 frozen Q01, Q02 and Q04. You can skip them and no free-text explanation is collected. The choices are summarised without an official score.",
          )}
        </p>
        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="wealth-goal-role-A">
              {copy(locale, "Q01｜重要财富决定通常由谁参与？", "Q01 | Who participates in important wealth decisions?")}
            </label>
            <select
              className={styles.select}
              id="wealth-goal-role-A"
              data-testid="wealth-goal-role"
              value={draft.goalRole}
              onChange={(event) => update("goalRole", event.target.value as WealthGoalRoleCode)}
            >
              {WEALTH_GOAL_OPTIONS.role.map(([code, zh, en]) => (
                <option key={code} value={code}>
                  {copy(locale, zh, en)}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <span id="wealth-goal-priorities-label" className={styles.fieldLabel}>
              {copy(locale, "Q02｜未来 1–3 年优先解决哪些问题？（最多 3 项）", "Q02 | Which priorities matter in the next 1–3 years? (up to 3)")}
            </span>
            <div role="group" aria-labelledby="wealth-goal-priorities-label">
              {WEALTH_GOAL_OPTIONS.priorities.map(([code, zh, en]) => {
                const priorityCode = code as WealthGoalPriorityCode;
                const checked = draft.goalPriorities.includes(priorityCode);
                return (
                  <label className={styles.option} key={code}>
                    <input
                      type="checkbox"
                      data-testid={`wealth-goal-priority-${code}`}
                      checked={checked}
                      onChange={() => toggleGoalPriority(priorityCode)}
                    />
                    <span>{copy(locale, zh, en)}</span>
                  </label>
                );
              })}
            </div>
          </div>
          <div className={styles.field}>
            <label htmlFor="wealth-goal-review">
              {copy(locale, "Q04｜重要决定如何形成并确认？", "Q04 | How are important decisions formed and confirmed?")}
            </label>
            <select
              className={styles.select}
              id="wealth-goal-review"
              data-testid="wealth-goal-review"
              value={draft.goalReview}
              onChange={(event) => update("goalReview", event.target.value as WealthGoalReviewCode)}
            >
              {WEALTH_GOAL_OPTIONS.review.map(([code, zh, en]) => (
                <option key={code} value={code}>
                  {copy(locale, zh, en)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <section className={styles.notice} data-testid="wealth-goal-summary" aria-live="polite">
        <strong>{copy(locale, "家庭目标选择摘要", "Family goal selection summary")}</strong>
        {goalSummary.status === "INVALID" ? (
          <p className={styles.metricNote}>
            {copy(locale, "选择组合需要检查。", "The selected combination needs review.")}
          </p>
        ) : goalSummary.status === "SKIPPED" ? (
          <p className={styles.metricNote}>
            {copy(locale, "未选择具体优先事项。", "No specific priority was selected.")}
          </p>
        ) : (
          <>
            <p className={styles.metricNote} data-testid="wealth-goal-selected-priorities">
              {copy(locale, "优先事项：", "Priorities: ")}
              {goalSummary.selectedPriorityLabels
                .map((label) => copy(locale, label[0], label[1]))
                .join(copy(locale, "、", ", "))}
            </p>
          </>
        )}
        <p className={styles.metricNote} data-testid="wealth-goal-role-action">
          {copy(locale, "角色下一步：", "Role next step: ")}
          {copy(locale, goalSummary.roleAction[0], goalSummary.roleAction[1])}
        </p>
        <p className={styles.metricNote} data-testid="wealth-goal-review-action">
          {copy(locale, "复核下一步：", "Review next step: ")}
          {copy(locale, goalSummary.reviewAction[0], goalSummary.reviewAction[1])}
        </p>
      </section>

      {withdrawn && (
        <div className={styles.withdrawn} role="status" data-testid="wealth-withdrawn">
          {copy(
            locale,
            "本次输入已撤回并从当前页面清除。",
            "This input has been withdrawn and cleared from the current page.",
          )}
        </div>
      )}

      <form
        className={styles.form}
        autoComplete="off"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          setWithdrawn(false);
        }}
      >
        <fieldset className={styles.fieldset}>
          <legend>
            {copy(locale, "香港 HKD 假设情景", "Hong Kong HKD hypothetical scenario")}
          </legend>
          <p className={styles.fieldsetHint}>
            {copy(
              locale,
              "只填写您希望用于本次算术的假设值。计划期用于展示现金流和储备覆盖，不代表官方期限。",
              "Enter only the assumptions you want to use for this arithmetic. The horizon is for display and is not an official time frame.",
            )}
          </p>
          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label htmlFor="wealth-recurring-cost">
                {copy(locale, "每月假设生活支出（HKD）", "Hypothetical monthly living costs (HKD)")}
              </label>
              <input
                className={styles.input}
                id="wealth-recurring-cost"
                data-testid="wealth-recurring-cost"
                type="number"
                min="0"
                max="100000000"
                step="100"
                inputMode="decimal"
                value={draft.monthlyRecurringCostHkd}
                onChange={(event) => update("monthlyRecurringCostHkd", event.target.value)}
                required
              />
              <small>{copy(locale, "用户输入的重复性支出假设。", "User-entered recurring cost assumption.")}</small>
            </div>
            <div className={styles.field}>
              <label htmlFor="wealth-monthly-income">
                {copy(locale, "每月假设现金流收入（HKD）", "Hypothetical monthly cash-flow income (HKD)")}
              </label>
              <input
                className={styles.input}
                id="wealth-monthly-income"
                data-testid="wealth-monthly-income"
                type="number"
                min="0"
                max="100000000"
                step="100"
                inputMode="decimal"
                value={draft.monthlyIncomeHkd}
                onChange={(event) => update("monthlyIncomeHkd", event.target.value)}
                required
              />
              <small>{copy(locale, "只用于计算假设的每月差额。", "Used only to calculate the hypothetical monthly difference.")}</small>
            </div>
            <div className={styles.field}>
              <label htmlFor="wealth-education-budget">
                {copy(locale, "计划期内子女教育预算（HKD）", "Children's education budget for the horizon (HKD)")}
              </label>
              <input
                className={styles.input}
                id="wealth-education-budget"
                data-testid="wealth-education-budget"
                type="number"
                min="0"
                max="100000000"
                step="100"
                inputMode="decimal"
                value={draft.educationBudgetHkd}
                onChange={(event) => update("educationBudgetHkd", event.target.value)}
                required
              />
              <small>{copy(locale, "独立显示，不并入生活支出。", "Shown separately from living costs.")}</small>
            </div>
            <div className={styles.field}>
              <label htmlFor="wealth-cash-reserve">
                {copy(locale, "当前假设现金储备（HKD）", "Hypothetical current cash reserve (HKD)")}
              </label>
              <input
                className={styles.input}
                id="wealth-cash-reserve"
                data-testid="wealth-cash-reserve"
                type="number"
                min="0"
                max="100000000"
                step="100"
                inputMode="decimal"
                value={draft.cashReserveHkd}
                onChange={(event) => update("cashReserveHkd", event.target.value)}
                required
              />
              <small>{copy(locale, "只用于展示生活支出覆盖期。", "Used only to show living-cost coverage.")}</small>
            </div>
            <div className={styles.field}>
              <label htmlFor="wealth-planning-months">
                {copy(locale, "计划期（月）", "Planning horizon (months)")}
              </label>
              <input
                className={styles.input}
                id="wealth-planning-months"
                data-testid="wealth-planning-months"
                type="number"
                min="1"
                max="60"
                step="1"
                inputMode="numeric"
                value={draft.planningMonths}
                onChange={(event) => update("planningMonths", event.target.value)}
                required
              />
              <small>{copy(locale, "仅为本次情景的展示期限。", "Display horizon for this scenario only.")}</small>
            </div>
            <div className={styles.field}>
              <label htmlFor="wealth-identity-funding-target">
                {copy(locale, "Identity 资金目标（可选，HKD）", "Identity funding target (optional, HKD)")}
              </label>
              <input
                className={styles.input}
                id="wealth-identity-funding-target"
                data-testid="wealth-identity-funding-target"
                type="number"
                min="0"
                max="100000000"
                step="100"
                inputMode="decimal"
                value={draft.identityFundingTargetHkd}
                onChange={(event) => update("identityFundingTargetHkd", event.target.value)}
              />
              <small>{copy(locale, "单独保留，不计入生活支出、现金流或储备覆盖。", "Kept separate from living costs, cash flow and reserve coverage.")}</small>
            </div>
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend>
            {copy(locale, "自我描述的风险规划输入", "Self-reported risk-planning inputs")}
          </legend>
          <p className={styles.fieldsetHint}>
            {copy(
              locale,
              "这些选择只记录您的自我描述，不生成风险分数，不作适当性评估，也不提供投资建议或产品推荐。",
              "These choices record your self-description only. They do not create a risk score, suitability assessment, financial advice or product recommendation.",
            )}
          </p>
          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label htmlFor="wealth-risk-comfort">
                {copy(locale, "对波动的自我描述", "Self-description of volatility comfort")}
              </label>
              <select
                className={styles.select}
                id="wealth-risk-comfort"
                data-testid="wealth-risk-comfort"
                value={draft.volatilityComfort}
                onChange={(event) => update("volatilityComfort", event.target.value as RiskComfort)}
              >
                <option value="NOT_SELECTED">{copy(locale, "未选择", "Not selected")}</option>
                <option value="LOW">{copy(locale, "较少接受波动", "Prefer less volatility")}</option>
                <option value="MEDIUM">{copy(locale, "可以接受部分波动", "Can accept some volatility")}</option>
                <option value="HIGH">{copy(locale, "可以接受较大波动", "Can accept more volatility")}</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="wealth-liquidity-priority">
                {copy(locale, "流动性优先级自我描述", "Self-description of liquidity priority")}
              </label>
              <select
                className={styles.select}
                id="wealth-liquidity-priority"
                data-testid="wealth-liquidity-priority"
                value={draft.liquidityPriority}
                onChange={(event) => update("liquidityPriority", event.target.value as LiquidityPriority)}
              >
                <option value="NOT_SELECTED">{copy(locale, "未选择", "Not selected")}</option>
                <option value="PROTECT_RESERVE">{copy(locale, "优先保留流动储备", "Prioritise liquid reserves")}</option>
                <option value="BALANCE">{copy(locale, "在储备与长期目标之间平衡", "Balance reserves and longer-term goals")}</option>
                <option value="LONG_TERM">{copy(locale, "较重视长期目标", "Place more emphasis on longer-term goals")}</option>
              </select>
            </div>
          </div>
        </fieldset>

        <div className={styles.actions}>
          <button className={styles.button} data-testid="wealth-calculate" type="submit">
            {copy(locale, "计算本次假设", "Calculate this scenario")}
          </button>
          <button className={`${styles.button} ${styles.buttonSecondary}`} data-testid="wealth-clear" type="button" onClick={clear}>
            {copy(locale, "清除输入", "Clear inputs")}
          </button>
          <button className={`${styles.button} ${styles.buttonDanger}`} data-testid="wealth-withdraw" type="button" onClick={withdraw}>
            {copy(locale, "撤回并清除", "Withdraw and clear")}
          </button>
        </div>
      </form>

      {submitted && !input && (
        <p className={styles.error} role="alert" data-testid="wealth-validation-error">
          {copy(locale, "请完成必填的数值输入后再计算。", "Complete the required numeric inputs before calculating.")}
        </p>
      )}

      {submitted && result?.status === "INVALID" && (
        <p className={styles.error} role="alert" data-testid="wealth-model-error">
          {copy(locale, "输入不符合本地算术的范围要求，请检查数值。", "The inputs are outside the local arithmetic guard. Check the values.")}
        </p>
      )}

      {submitted && result?.status === "READY" && result.metrics && (
        <section className={styles.results} aria-live="polite" data-testid="wealth-scenario-result">
          <h2>{copy(locale, "本次假设结果", "This hypothetical result")}</h2>
          <p className={styles.footnote}>
            {copy(locale, "计算版本：", "Model version: ")}{result.modelVersion} · {copy(locale, "货币：HKD", "Currency: HKD")}
          </p>
          <div className={styles.metricGrid}>
            <article className={styles.metric}>
              <span className={styles.metricLabel}>{copy(locale, "每月假设净现金流", "Hypothetical monthly net cash flow")}</span>
              <strong className={styles.metricValue}>{formatHkd(locale, result.metrics.cashFlow.monthlyNetCashFlowHkd)}</strong>
              <p className={styles.metricNote}>{flowStatusLabel(locale, result)}</p>
            </article>
            <article className={styles.metric}>
              <span className={styles.metricLabel}>{copy(locale, "计划期生活支出", "Projected living costs")}</span>
              <strong className={styles.metricValue}>{formatHkd(locale, result.metrics.living.projectedLivingCostHkd)}</strong>
              <p className={styles.metricNote}>{copy(locale, "按您输入的每月支出与计划期计算。", "Based on your monthly cost and horizon.")}</p>
            </article>
            <article className={styles.metric}>
              <span className={styles.metricLabel}>{copy(locale, "现金储备覆盖期", "Cash-reserve coverage")}</span>
              <strong className={styles.metricValue}>{result.metrics.reserve.coverageMonths === null ? copy(locale, "未计算", "Not calculated") : `${formatNumber(locale, result.metrics.reserve.coverageMonths)} ${copy(locale, "个月", "months")}`}</strong>
              <p className={styles.metricNote}>{copy(locale, "只按生活支出计算，不含教育或 Identity 目标。", "Living costs only. Education and Identity targets are excluded.")}</p>
            </article>
            <article className={styles.metric}>
              <span className={styles.metricLabel}>{copy(locale, "生活支出覆盖差额", "Living-cost coverage gap")}</span>
              <strong className={styles.metricValue}>{formatHkd(locale, result.metrics.reserve.livingExpenseCoverageGapHkd)}</strong>
              <p className={styles.metricNote}>{copy(locale, "计划期生活支出减去当前假设储备，最低为零。", "Projected living costs less the reserve assumption, floored at zero.")}</p>
            </article>
            <article className={styles.metric}>
              <span className={styles.metricLabel}>{copy(locale, "子女教育预算", "Children's education budget")}</span>
              <strong className={styles.metricValue}>{formatHkd(locale, result.metrics.education.budgetHkd)}</strong>
              <p className={styles.metricNote}>{copy(locale, "独立的计划期输入，不并入生活储备覆盖。", "Separate horizon input, excluded from reserve coverage.")}</p>
            </article>
            <article className={styles.metric}>
              <span className={styles.metricLabel}>{copy(locale, "Identity 资金目标", "Identity funding target")}</span>
              <strong className={styles.metricValue}>{formatHkd(locale, result.metrics.identity.fundingTargetHkd)}</strong>
              <p className={styles.metricNote}>{copy(locale, "独立保留，未计入任何生活费用或现金流算式。", "Kept separate and excluded from all living-cost and cash-flow arithmetic.")}</p>
            </article>
          </div>

          <div className={styles.notice} data-testid="wealth-risk-self-report">
            <strong>{copy(locale, "自我描述记录", "Self-reported planning inputs")}</strong>
            <p className={styles.metricNote}>
              {copy(locale, "波动接受度：", "Volatility comfort: ")}{riskComfortLabel(locale, result.riskPlanning.volatilityComfort)} · {copy(locale, "流动性优先级：", "Liquidity priority: ")}{liquidityLabel(locale, result.riskPlanning.liquidityPriority)}
            </p>
            <p className={styles.metricNote}>
              {copy(locale, "这些记录不构成适当性评估、风险评分、投资建议或产品推荐。", "These records are not a suitability assessment, risk score, financial advice or product recommendation.")}
            </p>
          </div>
        </section>
      )}
      {submitted && input && result?.status === "READY" && (
        <FamilyWealthPlanner
          key={[
            input.monthlyRecurringCostHkd,
            input.monthlyIncomeHkd,
            input.educationBudgetHkd,
            input.cashReserveHkd,
            input.planningMonths,
            input.identityFundingTargetHkd,
          ].join("|")}
          locale={locale}
          baseline={input}
        />
      )}
    </section>
  );
}
