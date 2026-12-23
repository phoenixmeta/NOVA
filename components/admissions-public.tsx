import Link from "@/components/public-link";
import { ArrowRight, ArrowUpRight, Check, GraduationCap, Plus } from "lucide-react";
import type { Locale } from "./v5-site";
type Goal = "undergraduate" | "masters" | "doctorate";
const tr = (locale: Locale, zh: string, en: string) => locale === "zh" ? zh : en;
export const goals: {id: Goal; zh: string; en: string; description: [string, string]}[] = [
  {id: "undergraduate", zh: "本科申请", en: "Undergraduate", description: ["升学、转学与升本路径", "First degree, transfer and progression"]},
  {id: "masters", zh: "硕士申请", en: "Master’s", description: ["授课型与研究型硕士", "Taught and research programmes"]},
  {id: "doctorate", zh: "博士申请", en: "Doctoral", description: ["研究方向、导师与资助", "Research, supervisors and funding"]},
];
export function AdmissionsShortcut({locale}: {locale:Locale}) {
  return <section className="admissions-shortcut shell"><div><span className="center-kicker">APPLICATION COMPASS</span><h2>{tr(locale,"准备申请本科、硕士或博士？","Planning your next degree?")}</h2><p>{tr(locale,"从你的申请目标开始。有简历可以先整理简历，没有也可以逐步填写。","Start with your goal. Begin with a CV or a short guided profile.")}</p></div><Link className="center-button center-button--primary" href={`/${locale}/admissions`}>{tr(locale,"了解升学申请","Explore admissions")}<ArrowRight size={18} /></Link></section>;
}
export function AdmissionsContent({locale}: {locale:Locale}) {
  const facts: Record<Goal,[string,string][]>={
    undergraduate:[["当前课程与成绩","Current curriculum and results"],["升学、转学或升本方向","First degree, transfer or progression"],["按实际年龄确认监护安排","Guardianship based on actual age"]],
    masters:[["本科背景与语言情况","Degree background and language"],["授课型／研究型与专业意向","Taught / research and subject goals"],["在读或毕业材料分步补充","Stage-specific documents, added gradually"]],
    doctorate:[["研究方向与科研经历","Research interests and experience"],["研究计划与导师意向","Proposal and supervisor interests"],["资助需求与成果资料","Funding needs and research outputs"]],
  };
  const faq=[
    ["本科在读，应该选哪个入口？","I am an undergraduate. Which option should I choose?","按你准备申请的学位选择。准备申请硕士就选“硕士申请”；当前学段会在登记中另行填写。","Choose the degree you want to apply for. If that is a master’s, select Master’s; your current study stage is recorded separately."],
    ["没有简历或成绩不齐，可以先咨询吗？","Can I start without a CV or complete results?","可以先整理基础信息，后续补充材料。缺少的信息会列为待补充，不会被视作零分。","Start with your basic information and add documents later. Missing information stays unknown, rather than being treated as a zero."],
    ["需要先做长问卷或付费测评吗？","Do I need a long questionnaire or paid assessment first?","已有明确申请目标，可以直接进入申请咨询登记。首次登记不设置测评付费前置条件。","If you already have an application goal, go directly to the consultation intake. A paid assessment is not a prerequisite."],
    ["以后申请另一个学位，需要重新注册吗？","Will I need another account for a later degree?","规划为同一账号管理多次申请；每次申请的年份、材料与报告分别保留。目前展示的是虚构资料交互预览。","The planned service uses one account for separate applications, each with its own year, documents and report. This version is an interactive preview using fictional data."],
  ];
  return <div className="admissions-content shell"><div className="admissions-intro"><div><p className="center-kicker">YOUR NEXT CHAPTER</p><h1>{tr(locale,"下一段求学旅程，\n从这里开始。","Your next chapter\nstarts here.")}</h1><p>{tr(locale,"本科、硕士、博士申请，在同一个入口整理。先说清目标，再一步一步准备。","One place for undergraduate, master’s and doctoral applications. Clarify your goal, then prepare one step at a time.")}</p></div><aside><GraduationCap size={32}/><strong>{tr(locale,"一次建档，持续跟进","One profile. Ongoing support.")}</strong><p>{tr(locale,"申请材料、顾问进度与后续证件节点，规划在同一个家庭中心管理。","Application documents, adviser progress and later document milestones are planned in one Family Center.")}</p></aside></div>
    <div className="admissions-options">{goals.map(item=><article key={item.id}><span className="center-kicker">{item.en.toUpperCase()}</span><h2>{tr(locale,item.zh,item.en)}</h2><p>{tr(locale,...item.description)}</p><ul>{facts[item.id].map(([zh,en])=><li key={en}><Check size={17}/>{tr(locale,zh,en)}</li>)}</ul></article>)}</div>
    <section className="admissions-process"><h2>{tr(locale,"每一步，都知道接下来做什么。","Know what comes next.")}</h2><ol>{[["明确目标","Choose your goal"],["整理材料","Organise documents"],["顾问审核","Adviser review"],["持续跟进","Ongoing support"]].map(([zh,en],i)=><li key={en}><span>0{i+1}</span><strong>{tr(locale,zh,en)}</strong></li>)}</ol><p>{tr(locale,"本页为候选服务流程；正式受理、顾问审核与客户账户尚待接通。","This is a candidate service flow. Live intake, adviser review and customer accounts are not connected yet.")}</p></section>
    <section className="admissions-faq"><div><p className="center-kicker">BEFORE YOU BEGIN</p><h2>{tr(locale,"先回答几个问题。","Before you begin.")}</h2></div><div>{faq.map(([zh,en,a,b])=><details key={en}><summary>{tr(locale,zh,en)}<Plus size={18}/></summary><p>{tr(locale,a,b)}</p></details>)}</div></section>
  </div>;
}

