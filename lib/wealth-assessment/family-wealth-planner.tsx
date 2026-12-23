import { useState } from "react";
import {
  calculateFamilyWealthReport,
  FAMILY_WEALTH_FIELDS,
  type FamilyWealthAssumptions,
} from "./family-wealth-report";
import type { BilingualCopy, WealthScenarioInput } from "./wealth-model";
import styles from "./wealth-assessment.module.css";

type Field = keyof FamilyWealthAssumptions;
type Draft = Record<Field, string>;
type Report = ReturnType<typeof calculateFamilyWealthReport>;
type Scenario = Extract<Report, { status: "READY" }>["scenarios"]["base"];
type Goal = Scenario["education"];
type Locale = "zh" | "en";

const initialDraft: Draft = {
  assetsHkd: "",
  liabilitiesHkd: "",
  liquidAssetsHkd: "",
  monthlyDebtPaymentHkd: "",
  reserveMonths: "6",
  educationAllocatedHkd: "0",
  identityAllocatedHkd: "0",
  retirementTargetHkd: "",
  retirementAllocatedHkd: "0",
  retirementMonths: "",
  stressIncreasePct: "10",
};

const fields: Record<Field, BilingualCopy> = {
  assetsHkd: ["家庭资产总额（HKD）", "Total household assets (HKD)"],
  liabilitiesHkd: ["家庭负债余额（HKD）", "Outstanding household liabilities (HKD)"],
  liquidAssetsHkd: ["可用流动资产总额（HKD）", "Total liquid assets (HKD)"],
  monthlyDebtPaymentHkd: ["每月还款额（HKD）", "Monthly debt payments (HKD)"],
  reserveMonths: ["目标应急储备（月）", "Emergency reserve target (months)"],
  educationAllocatedHkd: ["已预留教育资金（HKD）", "Funds earmarked for education (HKD)"],
  identityAllocatedHkd: ["已预留投资居留资金（HKD）", "Funds earmarked for investment residency (HKD)"],
  retirementTargetHkd: ["退休资金目标（HKD，可选）", "Retirement funding target (HKD, optional)"],
  retirementAllocatedHkd: ["已预留退休资金（HKD）", "Funds earmarked for retirement (HKD)"],
  retirementMonths: ["距退休筹资目标（月，可选）", "Months until retirement funding is needed (optional)"],
  stressIncreasePct: ["压力情景成本增幅（%）", "Cost increase in stress scenario (%)"],
};

const hints: Partial<Record<Field, BilingualCopy>> = {
  liquidAssetsHkd: ["包含应急储备及以下各项目标已预留资金。", "Include the emergency reserve and the funds earmarked below."],
  monthlyDebtPaymentHkd: ["仅填写尚未计入上方每月生活支出的还款。", "Enter payments outside the monthly living costs above."],
  identityAllocatedHkd: ["填写此项前，请在上方评测填写投资居留资金目标。", "Enter the Identity funding target above before earmarking funds."],
  retirementMonths: ["请与退休资金目标一同填写。", "Enter this together with the retirement funding target."],
  stressIncreasePct: ["上调每月生活支出、教育预算和退休资金目标。还款额、收入、投资居留目标与已预留金额按原假设计算。", "Raises monthly living costs, the education budget and the retirement target. Debt payments, income, the residency target and earmarked amounts use the original assumptions."],
};

const required = new Set<Field>([
  "assetsHkd", "liabilitiesHkd", "liquidAssetsHkd", "monthlyDebtPaymentHkd", "reserveMonths", "stressIncreasePct",
]);

const groups: readonly { title: BilingualCopy; keys: readonly Field[] }[] = [
  { title: ["资产、负债与储备", "Assets, liabilities and reserves"], keys: ["assetsHkd", "liabilitiesHkd", "liquidAssetsHkd", "monthlyDebtPaymentHkd", "reserveMonths"] },
  { title: ["已预留资金与退休目标", "Earmarked funds and retirement"], keys: ["educationAllocatedHkd", "identityAllocatedHkd", "retirementTargetHkd", "retirementAllocatedHkd", "retirementMonths"] },
  { title: ["情景对照", "Scenario comparison"], keys: ["stressIncreasePct"] },
];

function readDraft(draft: Draft): FamilyWealthAssumptions {
  return {
    assetsHkd: Number(draft.assetsHkd),
    liabilitiesHkd: Number(draft.liabilitiesHkd),
    liquidAssetsHkd: Number(draft.liquidAssetsHkd),
    monthlyDebtPaymentHkd: Number(draft.monthlyDebtPaymentHkd),
    reserveMonths: Number(draft.reserveMonths),
    educationAllocatedHkd: Number(draft.educationAllocatedHkd),
    identityAllocatedHkd: Number(draft.identityAllocatedHkd),
    retirementTargetHkd: draft.retirementTargetHkd === "" ? null : Number(draft.retirementTargetHkd),
    retirementAllocatedHkd: Number(draft.retirementAllocatedHkd),
    retirementMonths: draft.retirementMonths === "" ? null : Number(draft.retirementMonths),
    stressIncreasePct: Number(draft.stressIncreasePct),
  };
}

function currencyFormatter(locale: Locale) {
  return new Intl.NumberFormat(locale === "zh" ? "zh-HK" : "en-HK", {
    style: "currency", currency: "HKD", minimumFractionDigits: 0, maximumFractionDigits: 2,
  }).format;
}

function MetricList({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className={styles.reportMetrics}>
      {rows.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

function ScenarioPanel({ locale, kind, scenario }: {
  locale: Locale;
  kind: "base" | "stress";
  scenario: Scenario;
}) {
  const t = (zh: string, en: string) => locale === "zh" ? zh : en;
  const amount = currencyFormatter(locale);
  const months = (value: number | null) => value === null
    ? t("不适用", "Not applicable")
    : t(`${value} 个月`, `${value} months`);
  const living = scenario.living;

  function goalRows(goal: Goal) {
    return [
      [t("资金目标", "Funding target"), amount(goal.targetHkd)],
      [t("已预留资金", "Earmarked funds"), amount(goal.allocatedHkd)],
      [t("目标期限", "Funding horizon"), months(goal.months)],
      [t("资金缺口", "Funding gap"), amount(goal.gapHkd)],
      [t("平均每月需补足", "Average monthly amount to close the gap"), amount(goal.monthlyGapHkd)],
    ] as const;
  }

  const goals = [
    { key: "education", title: t("子女教育", "Children’s education"), goal: scenario.education },
    { key: "identity", title: t("投资居留", "Investment residency"), goal: scenario.identity },
    { key: "retirement", title: t("退休", "Retirement"), goal: scenario.retirement },
  ];

  return (
    <section className={styles.metric} data-testid={`family-wealth-${kind}`}>
      <h4>{kind === "base" ? t("基础情景", "Base scenario") : t("压力情景", "Stress scenario")}</h4>
      <div data-testid="family-wealth-living">
        <h5>{t("香港生活成本与现金流", "Hong Kong living costs and cash flow")}</h5>
        <MetricList rows={[
          [t("每月生活支出", "Monthly living costs"), amount(living.monthlyRecurringCostHkd)],
          [t("计划期生活支出", "Living costs over the horizon"), amount(living.projectedLivingCostHkd)],
          [t("扣除生活支出及还款后的月结余", "Monthly cash flow after living costs and debt payments"), amount(living.monthlyNetCashFlowHkd)],
          [t("应急储备覆盖期", "Emergency reserve coverage"), months(living.reserveCoverageMonths)],
          [t("应急储备目标", "Emergency reserve target"), amount(living.reserveTargetHkd)],
          [t("应急储备缺口", "Emergency reserve gap"), amount(living.reserveGapHkd)],
          [t("计划期末流动资金缺口", "Projected liquidity gap at the end of the horizon"), amount(living.projectedLiquidityGapHkd)],
        ]} />
      </div>
      {goals.map(({ key, title, goal }) => (
        <div key={key} data-testid={`family-wealth-${key}`}>
          <h5>{title}</h5>
          {goal ? <MetricList rows={goalRows(goal)} /> : <p>{t("未填写资金目标。", "No funding target entered.")}</p>}
        </div>
      ))}
    </section>
  );
}

export function FamilyWealthPlanner({ locale, baseline }: { locale: Locale; baseline: WealthScenarioInput }) {
  const [draft, setDraft] = useState(initialDraft);
  const [report, setReport] = useState<Report | null>(null);
  const t = (zh: string, en: string) => locale === "zh" ? zh : en;
  const amount = currencyFormatter(locale);

  return (
    <section className={styles.results} data-testid="family-wealth-planner" aria-labelledby="family-wealth-title">
      <h2 id="family-wealth-title">{t("家庭财富体检", "Family wealth checkup")}</h2>
      <p className={styles.fieldsetHint}>
        {t("可选。沿用上方评测的 HKD 假设，在本页生成基础与压力情景报告。只需填家庭汇总金额。", "Optional. Use the HKD assumptions above to create a base and a stress report on this page. Enter household totals only.")}
      </p>
      <form className={styles.form} autoComplete="off" onSubmit={event => {
        event.preventDefault();
        setReport(calculateFamilyWealthReport(baseline, readDraft(draft)));
      }}>
        {groups.map(({ title, keys }) => (
          <fieldset className={styles.fieldset} key={keys[0]}>
            <legend>{t(...title)}</legend>
            <div className={styles.fieldGrid}>
              {keys.map(key => {
                const id = `family-wealth-${key}`;
                const hint = hints[key];
                return (
                  <div className={styles.field} key={key}>
                    <label htmlFor={id}>{t(...fields[key])}</label>
                    <input
                      {...FAMILY_WEALTH_FIELDS[key]}
                      className={styles.input}
                      id={id}
                      data-testid={id}
                      aria-describedby={hint ? `${id}-hint` : undefined}
                      type="number"
                      inputMode="decimal"
                      value={draft[key]}
                      aria-invalid={report?.status === "INVALID" && report.issues.some(issue => issue.field === key) || undefined}
                      required={required.has(key)}
                      disabled={key === "identityAllocatedHkd" && baseline.identityFundingTargetHkd == null}
                      onChange={event => {
                        setDraft(current => ({ ...current, [key]: event.target.value }));
                        setReport(null);
                      }}
                    />
                    {hint && <small id={`${id}-hint`}>{t(...hint)}</small>}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
        <div className={styles.actions}>
          <button type="submit" className={styles.button} data-testid="family-wealth-calculate">
            {t("生成家庭财富报告", "Generate family wealth report")}
          </button>
        </div>
      </form>

      {report?.status === "INVALID" && (
        <div className={styles.error} data-testid="family-wealth-error" role="alert">
          <p>{t("请核对以下项目。流动资产应属于家庭资产，储备及已预留项目合计不得超过流动资产。已预留退休资金时，须填写退休金额及期限。", "Review the fields below. Liquid assets must be included in total assets. Reserves and earmarked funds together must fit within liquid assets. Earmarking retirement funds requires a target and horizon.")}</p>
          <ul>{[...new Set(report.issues.map(issue => issue.field))].map(field => (
            <li key={field}>{Object.hasOwn(fields, field) ? t(...fields[field as Field]) : t("上方评测假设", "Assessment assumptions above")}</li>
          ))}</ul>
        </div>
      )}

      {report?.status === "READY" && (
        <section className={styles.results} data-testid="family-wealth-report" aria-live="polite">
          <h3 className={styles.reportTitle}>{t("家庭财富报告", "Family wealth report")}</h3>
          <p className={styles.footnote}>{report.version} · HKD</p>
          <MetricList rows={[
            [t("评测计划期", "Assessment horizon"), t(`${baseline.planningMonths} 个月`, `${baseline.planningMonths} months`)],
            [t("每月收入假设", "Assumed monthly income"), amount(baseline.monthlyIncomeHkd)],
            [t("当前应急储备", "Current emergency reserve"), amount(baseline.cashReserveHkd)],
            ...Object.entries(report.assumptions).map(([field, value]) => [
              t(...fields[field as Field]),
              value === null ? t("未填写", "Not entered") : field.endsWith("Hkd") ? amount(value) : String(value),
            ] as const),
            [t("家庭净资产（资产减负债）", "Net worth (assets less liabilities)"), amount(report.balance.netWorthHkd)],
            [t("可动用的未预留流动资金", "Unallocated liquid assets"), amount(report.balance.unallocatedLiquidHkd)],
            [t("流动资产占资产总额", "Liquid share of total assets"), report.balance.liquidSharePct === null ? t("不适用", "Not applicable") : `${report.balance.liquidSharePct}%`],
          ]} />
          <div className={styles.reportScenarios}>
            <ScenarioPanel locale={locale} kind="base" scenario={report.scenarios.base} />
            <ScenarioPanel locale={locale} kind="stress" scenario={report.scenarios.stress} />
          </div>
          <p className={styles.footnote}>
            {t("储备覆盖期以每月生活支出加还款为分母。期末流动缺口按现有应急储备、未预留流动资金及计划期净现金流计算。各目标的缺口按目标金额减该目标已预留资金计算，最低为零。平均月缺口按各自期限平摊。模型采用零投资增长，成本由您设定，居留金额仅用于预算。", "Reserve coverage uses monthly living costs plus debt payments. The projected liquidity gap uses the current emergency reserve, unallocated liquidity and net cash flow over the horizon. Each funding gap is the target less its own earmarked funds, floored at zero. The monthly amount spreads that gap over its horizon. The model assumes zero investment growth, uses your own costs and treats the residency amount as a budget assumption.")}
          </p>
        </section>
      )}
    </section>
  );
}
