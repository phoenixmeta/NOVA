"use client";
import { useState } from "react";
import type { Locale } from "./v5-site";
import { EducationQuoteBuilder } from "./education-quote-builder";
import { normalizeSignatureQuoteSelection, SIGNATURE } from "../lib/education-product-catalog.mjs";
import styles from "./education-quote-builder.module.css";

// Keep the information landing and the existing local checklist intact.
// Only mount the quote selection form after an explicit user action.
export function EducationQuoteEntry({locale, initialSignature = ""}: {locale: Locale; initialSignature?: keyof typeof SIGNATURE | ""}) {
  const selected = normalizeSignatureQuoteSelection(initialSignature);
  const [open, setOpen] = useState(Boolean(selected));
  const zh = locale === "zh";
  return <section id="education-quote-entry" className={styles.builder} aria-labelledby="education-quote-entry-title" data-testid="education-quote-entry">
    <h3 id="education-quote-entry-title">{zh ? "进一步咨询报价" : "Configure your education quote"}</h3>
    <p>{zh ? "选择预算、升学目的地、课程与科研服务，实时生成本地参考报价，不发送个人资料或报价。正式合同须另行确认后签署，线下付款。" : "Choose a budget, destinations, courses and research guidance for a local estimate. No personal data or quote is submitted. Formal agreements require separate confirmation; payment is offline."}</p>
    <button type="button" aria-expanded={open} aria-controls={open ? "education-quote" : undefined} onClick={() => setOpen(value => !value)}>{open ? (zh ? "收起报价配置器" : "Close quote builder") : (zh ? "开始选配并计算报价" : "Start configuring your quote")}</button>
    {selected && <p data-testid="signature-selection-notice">{zh ? "已按您选择的旗舰计划预选参考报价，可自由修改。此选择不代表评估结论、申请资格或正式合同。" : "Your selected flagship plan is preselected for an indicative quote. You can change it. This is not an assessment result, eligibility decision or agreement."}</p>}
    {open && <EducationQuoteBuilder locale={locale} initialSignature={selected}/>}
  </section>;
}

