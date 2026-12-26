/** Public presentation vocabulary only. No private module IDs or provider logic. */
export const familyCenterCompass = [
  {
    "id": "education",
    "zhTitle": "教育与成长",
    "enTitle": "Education & growth",
    "zhDescription": "只读取已授权的教师评价、学习成果及正式成长报告。",
    "enDescription": "Read only authorized teacher feedback, learning outcomes and formal growth reports."
  },
  {
    "id": "identity",
    "zhTitle": "身份与旅程",
    "enTitle": "Identity journey",
    "zhDescription": "独立证件、逗留日期、办理进度及本人出入境记录。",
    "enDescription": "Separate documents, stay dates, case progress and self-reported travel records."
  },
  {
    "id": "health",
    "zhTitle": "健康与守护",
    "enTitle": "Health & wellbeing",
    "zhDescription": "必须取得本人及对应健康主体的独立授权。",
    "enDescription": "Requires separate consent from the relevant health subject."
  },
  {
    "id": "wealth",
    "zhTitle": "财富与规划",
    "enTitle": "Wealth & planning",
    "zhDescription": "必须取得本人及对应财富主体的独立授权。",
    "enDescription": "Requires separate consent from the relevant wealth subject."
  }
] as const;
