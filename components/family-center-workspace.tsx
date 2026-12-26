"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import styles from "./family-center-public-shell.module.css";

type Locale = "zh" | "en";
type FamilyOption = { familyId: string; label: string };
type Service = { projectId: string; service: "EDUCATION_SERVICE" | "IDENTITY_SERVICE"; status: "ACTIVE" };
type Summary = { asOf: string; expiresAt: number; services: Service[] };
type ListState = "loading" | "choose" | "empty" | "unauthenticated" | "denied" | "unavailable" | "stale";
type SummaryState = "idle" | "loading" | "authorized" | "empty" | "expired" | "unavailable" | "denied";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
function readSession(value: unknown, authenticated: boolean): boolean {
  return isObject(value) && Object.keys(value).length === 1 &&
    Object.keys(value)[0] === "authenticated" && value.authenticated === authenticated;
}

function readFamilyList(value: unknown, locale: Locale): FamilyOption[] | null {
  if (!isObject(value) || Object.keys(value).sort().join(",") !== "families,status" || value.status !== "AUTHORIZED" ||
      !Array.isArray(value.families) || value.families.length > 50) return null;
  const seen = new Set<string>();
  const result: FamilyOption[] = [];
  for (const item of value.families) {
    if (!isObject(item) || Object.keys(item).sort().join(",") !== "familyId,label" ||
        typeof item.familyId !== "string" || !UUID.test(item.familyId) || seen.has(item.familyId) ||
        typeof item.label !== "string" || item.label !== (locale === "zh" ? "家庭 · " : "Family · ") + item.familyId.slice(-4)) return null;
    seen.add(item.familyId);
    result.push({ familyId: item.familyId, label: item.label });
  }
  return result;
}

function readFamilySummary(value: unknown, familyId: string): Summary | null {
  if (!isObject(value) || Object.keys(value).sort().join(",") !== "familyId,status,summary" ||
      value.status !== "AUTHORIZED" || value.familyId !== familyId || !isObject(value.summary) ||
      Object.keys(value.summary).sort().join(",") !== "asOf,expiresAt,services") return null;
  const summary = value.summary;
  const asOf = typeof summary.asOf === "string" ? Date.parse(summary.asOf) : NaN;
  const now = Date.now();
  if (!Number.isFinite(asOf) || asOf > now + 5000 || now - asOf > 2000 ||
      !Number.isSafeInteger(summary.expiresAt) || Number(summary.expiresAt) <= now ||
      Number(summary.expiresAt) <= asOf || Number(summary.expiresAt) - asOf > 2000 ||
      !Array.isArray(summary.services) || summary.services.length > 40) return null;
  const seen = new Set<string>();
  const services: Service[] = [];
  for (const item of summary.services) {
    if (!isObject(item) || Object.keys(item).sort().join(",") !== "projectId,service,status" ||
        typeof item.projectId !== "string" || !UUID.test(item.projectId) || seen.has(item.projectId) ||
        !["EDUCATION_SERVICE", "IDENTITY_SERVICE"].includes(String(item.service)) || item.status !== "ACTIVE") return null;
    seen.add(item.projectId);
    services.push({ projectId: item.projectId, service: item.service as Service["service"], status: "ACTIVE" });
  }
  return { asOf: String(summary.asOf), expiresAt: Number(summary.expiresAt), services };
}

export function FamilyCenterWorkspace({ locale, accountEntry }: { locale: Locale; accountEntry: ReactNode }) {
  const en = locale === "en";
  const t = (zh: string, english: string) => en ? english : zh;
  const [listState, setListState] = useState<ListState>("loading");
  const [families, setFamilies] = useState<FamilyOption[]>([]);
  const [selectedFamilyId, setSelectedFamilyId] = useState("");
  const [listRevision, setListRevision] = useState(0);
  const [authenticated, setAuthenticated] = useState(false);
  const [logoutBusy, setLogoutBusy] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [summaryState, setSummaryState] = useState<SummaryState>("idle");
  const summaryController = useRef<AbortController | null>(null);
  const listController = useRef<AbortController | null>(null);
  const logoutBusyRef = useRef(false);

  const clearSummary = useCallback(() => {
    summaryController.current?.abort();
    summaryController.current = null;
    setSummary(null);
    setSummaryState("idle");
  }, []);

  const clearFamilyState = useCallback(() => {
    listController.current?.abort();
    summaryController.current?.abort();
    summaryController.current = null;
    setFamilies([]);
    setSelectedFamilyId("");
    setSummary(null);
    setSummaryState("idle");
    setAuthenticated(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    listController.current = controller;
    let active = true;
    setListState("loading");
    setFamilies([]);
    setSelectedFamilyId("");
    setAuthenticated(false);
    clearSummary();

    const clearPrivateState = () => {
      active = false;
      controller.abort();
      clearFamilyState();
      setListState("stale");
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") clearPrivateState();
      else if (document.visibilityState === "visible") setListRevision(value => value + 1);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", clearPrivateState);

    void (async () => {
      try {
        const session = await fetch("/session", {
          method: "GET", credentials: "same-origin", cache: "no-store", redirect: "error",
          signal: controller.signal, headers: { Accept: "application/json" },
        });
        if (!active || controller.signal.aborted) return;
        if (session.status === 401) {
          if (!readSession(await session.json(), false)) { setListState("unavailable"); return; }
          setListState("unauthenticated");
          return;
        }
        if (session.status !== 200 || !readSession(await session.json(), true)) {
          setListState("unavailable");
          return;
        }
        if (!active || controller.signal.aborted) return;
        setAuthenticated(true);

        const response = await fetch("/api/core/v1/family-os/families?" + new URLSearchParams({ locale }), {
          method: "GET", credentials: "same-origin", cache: "no-store", redirect: "error",
          signal: controller.signal, headers: { Accept: "application/json" },
        });
        if (!active || controller.signal.aborted) return;
        if (response.status === 401) { setAuthenticated(false); setListState("unauthenticated"); return; }
        if (response.status === 403) { setListState("denied"); return; }
        if (!response.ok) { setListState("unavailable"); return; }
        const result = readFamilyList(await response.json(), locale);
        if (!active || controller.signal.aborted) return;
        if (!result) { setListState("unavailable"); return; }
        setFamilies(result);
        setListState(result.length ? "choose" : "empty");
      } catch {
        if (active && !controller.signal.aborted) setListState("unavailable");
      }
    })();

    return () => {
      active = false;
      controller.abort();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", clearPrivateState);
    };
  }, [locale, listRevision, clearSummary, clearFamilyState]);

  useEffect(() => {
    if (!summary) return;
    const remaining = Math.max(0, summary.expiresAt - Date.now());
    const timer = window.setTimeout(() => {
      setSummary(null);
      setSummaryState("expired");
    }, remaining);
    return () => window.clearTimeout(timer);
  }, [summary]);

  async function loadSummary(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedFamilyId || !UUID.test(selectedFamilyId)) return;
    summaryController.current?.abort();
    const controller = new AbortController();
    summaryController.current = controller;
    setSummary(null);
    setSummaryState("loading");
    try {
      const query = new URLSearchParams({ locale, familyId: selectedFamilyId });
      const response = await fetch("/api/core/v1/family-os/summary?" + query, {
        method: "GET", credentials: "same-origin", cache: "no-store", redirect: "error",
        signal: controller.signal, headers: { Accept: "application/json" },
      });
      if (controller.signal.aborted) return;
      if (response.status === 401) {
        clearFamilyState(); setSummaryState("denied"); setListState("unauthenticated"); return;
      }
      if (response.status === 403) {
        clearFamilyState(); setSummaryState("denied"); setListState("denied"); return;
      }
      if (!response.ok) { setSummaryState("unavailable"); return; }
      const value = readFamilySummary(await response.json(), selectedFamilyId);
      if (controller.signal.aborted) return;
      if (!value) { setSummaryState("unavailable"); return; }
      setSummary(value);
      setSummaryState(value.services.length ? "authorized" : "empty");
    } catch {
      if (!controller.signal.aborted) setSummaryState("unavailable");
    }
  }

  async function logout() {
    if (logoutBusyRef.current || !authenticated) return;
    logoutBusyRef.current = true;
    setLogoutBusy(true);
    clearFamilyState();
    setListState("loading");
    try {
      const response = await fetch("/logout", {
        method: "POST", credentials: "same-origin", cache: "no-store", redirect: "error",
        headers: { Accept: "application/json" },
      });
      if (response.status !== 204) throw new Error("LOGOUT_UNCONFIRMED");
      const session = await fetch("/session", {
        method: "GET", credentials: "same-origin", cache: "no-store", redirect: "error",
        headers: { Accept: "application/json" },
      });
      if (session.status !== 401 || !readSession(await session.json(), false)) throw new Error("LOGOUT_UNCONFIRMED");
      setListState("unauthenticated");
    } catch {
      setListState("unavailable");
    } finally {
      logoutBusyRef.current = false;
      setLogoutBusy(false);
    }
  }

  const listMessage: Record<ListState, string> = {
    loading: t("正在核验登录状态与家庭授权……", "Checking session and family authorization…"),
    choose: t("请选择一个你有权访问的家庭。系统不会自动选择第一个家庭。", "Select a family you are authorized to access. No family is selected automatically."),
    empty: t("当前账户没有可访问的家庭。", "This account has no accessible family."),
    unauthenticated: t("当前尚未建立 NOVA 同源登录会话。第一方登录签发接驳完成后，可在此安全进入家庭中心。", "No NOVA same-origin session is active. Family Center access will be available after first-party login issuance is integrated."),
    denied: t("当前账户没有访问家庭中心的授权。", "This account is not authorized to access Family Center."),
    unavailable: t("家庭授权服务暂时不可用，请稍后重试。", "Family authorization service is temporarily unavailable. Please try again."),
    stale: t("页面已隐藏，出于隐私保护已清除家庭数据。重新显示页面后将重新核验。", "Family data was cleared while the page was hidden. Recheck when the page is visible again."),
  };
  const summaryMessage: Record<SummaryState, string> = {
    idle: t("选择家庭后，读取该家庭当前已授权的服务摘要。", "Choose a family to read its currently authorized service summary."),
    loading: t("正在重新核验家庭授权与服务摘要……", "Rechecking family authorization and service summary…"),
    authorized: t("以下仅显示当前已授权的服务类别，不包含个人档案或敏感资料。", "Only currently authorized service categories are shown; no personal records or sensitive details are included."),
    empty: t("该家庭当前没有可显示的已授权服务摘要。", "This family has no authorized service summary to display."),
    expired: t("服务摘要已过期，旧数据已清除。请重新读取。", "The service summary expired and was cleared. Read it again to refresh."),
    unavailable: t("服务摘要暂时不可用，未显示缓存或模拟数据。", "The service summary is unavailable. No cached or simulated data is shown."),
    denied: t("家庭授权已失效或被拒绝，家庭数据已清除。", "Family authorization expired or was denied. Family data has been cleared."),
  };

  return (
    <section className={styles.panel} aria-labelledby="family-context-title"
      data-testid="family-center-workspace" data-family-state={listState}>
      <span className={styles.eyebrow}>FAMILY CONTEXT</span>
      <h2 id="family-context-title">{t("统一账户与家庭授权", "Unified account & family authorization")}</h2>
      <p role="status" aria-live="polite">{listMessage[listState]}</p>
      {authenticated ? (
        <button type="button" className={styles.secondaryButton} onClick={() => void logout()} disabled={logoutBusy}>
          {logoutBusy ? t("正在安全退出……", "Signing out…") : t("安全退出", "Sign out")}
        </button>
      ) : null}
      {listState === "unauthenticated" && accountEntry ? <div className={styles.account}>{accountEntry}</div> : null}
      {listState === "choose" ? (
        <form className={styles.contextForm} onSubmit={loadSummary}>
          <label htmlFor="family-context-select">{t("选择家庭", "Select family")}</label>
          <select id="family-context-select" value={selectedFamilyId}
            onChange={event => { setSelectedFamilyId(event.target.value); clearSummary(); }}>
            <option value="">{t("请选择家庭", "Choose a family")}</option>
            {families.map(item => <option key={item.familyId} value={item.familyId}>{item.label}</option>)}
          </select>
          <button type="submit" disabled={!selectedFamilyId || summaryState === "loading"}>
            {summaryState === "loading" ? t("核验中……", "Checking…") : t("进入家庭中心", "Open Family Center")}
          </button>
        </form>
      ) : null}
      {["unavailable", "stale", "unauthenticated"].includes(listState) ? (
        <button type="button" className={styles.secondaryButton} onClick={() => setListRevision(value => value + 1)}>
          {t("重新核验", "Check again")}
        </button>
      ) : null}
      {listState === "choose" || summaryState !== "idle" ? (
        <div className={styles.summary} aria-live="polite">
          <h3>{t("我的服务", "My services")}</h3>
          <p>{summaryMessage[summaryState]}</p>
          {summary && summary.services.length ? (
            <ul>
              {summary.services.map(item => (
                <li key={item.projectId}>
                  <span>{item.service === "EDUCATION_SERVICE" ? t("教育服务", "Education service") : t("身份服务", "Identity service")}</span>
                  <strong>{t("已授权", "Authorized")}</strong>
                </li>
              ))}
            </ul>
          ) : null}
          {summary ? <small>{t("核验时间：", "Verified at: ")}{new Date(summary.asOf).toLocaleString(en ? "en-GB" : "zh-HK", { timeZone: "Asia/Hong_Kong" })}</small> : null}
          {summaryState === "expired" || summaryState === "unavailable" ? (
            <button type="button" className={styles.secondaryButton} onClick={() => setSummaryState("idle")}>
              {t("重新读取摘要", "Refresh summary")}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
