import { getScope } from "@/lib/scope";
import { sql } from "@/lib/db";
import { addonRateByPoint, availableMonths, defaultMonth, ensureMonth, getRules, listKpiItems, storeFigures } from "@/lib/data";
import { addMonths, isMonth, monthLabel, monthStart, todayTW } from "@/lib/dates";
import { CARRY_TARGET, isCarryItem } from "@/lib/rules";
import { MonthSelect } from "@/components/MonthSelect";
import { KpiGrid, type GridStore, type Mode } from "./KpiGrid";
import { KpiShareCard, POINT_LABEL, type ShareStore } from "./KpiShareCard";
import { ShareButton } from "./ShareButton";

export default async function KpiPage({ searchParams }: { searchParams: Promise<{ month?: string; mode?: string }> }) {
  const sc = await getScope();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  const mode: Mode = sp.mode === "target" || sp.mode === "a10" || sp.mode === "a20" ? sp.mode : "a_end";
  await ensureMonth(month);
  const m = monthStart(month);

  // 填「本月目標」時參考：前 3 個月的日均毛利目標與實際
  const pastMonths = mode === "target" ? [3, 2, 1].map((n) => addMonths(month, -n)) : [];
  const [months, items, figs, entries, sm, prevRows, rules, pastFigs, addonPts] = await Promise.all([
    availableMonths(),
    listKpiItems(),
    storeFigures(month),
    sql<{ store_id: number; item_id: number; target: number | null; target_met: boolean; target_auto: boolean; a10: number | null; a20: number | null; a_end: number | null; note: string | null }[]>`
      select store_id, item_id, target, target_met, target_auto, a10, a20, a_end, note from kpi_entries where month = ${m}`,
    sql<{ store_id: number; daily_target: number | null; chronic_target: number | null; chronic_actual: number | null }[]>`
      select store_id, daily_target, chronic_target, chronic_actual from store_months where month = ${m}`,
    // 上個月的目標與月底實際（Google評論、社群人數的目標由它自動算；填目標時也當參考）
    sql<{ store_id: number; item_id: number; target: number | null; target_met: boolean; a_end: number | null }[]>`
      select store_id, item_id, target, target_met, a_end from kpi_entries
      where month = ${monthStart(addMonths(month, -1))}`,
    getRules(),
    Promise.all(pastMonths.map((pm) => storeFigures(pm))),
    addonRateByPoint(month),
  ]);
  const prevEnd = prevRows.filter((p): p is typeof p & { a_end: number } => p.a_end != null);
  const carryIds = new Set(month >= CARRY_TARGET.from ? items.filter((i) => isCarryItem(i.name)).map((i) => i.id) : []);

  const activeItems = items.filter((i) => i.is_active);
  const viewFigs = figs.stores.filter((s) => s.is_active && sc.viewStoreIds.has(s.id));
  const stores: GridStore[] = viewFigs.map((s) => {
    const row = sm.find((r) => r.store_id === s.id);
    return {
      id: s.id, code: s.code, name: s.name, kpiAdjust: s.kpi_adjust,
      dailyTarget: row?.daily_target ?? null, dailyActual: s.dailyActual,
      chronicTarget: row?.chronic_target ?? null, chronicActual: row?.chronic_actual ?? null,
      addonRate: s.addonRate, addonByPoint: addonPts.get(s.id) ?? {}, adjust: s.kpi?.adjust ?? null, pending: s.kpi?.pending.length ?? 0,
      entries: Object.fromEntries(entries.filter((e) => e.store_id === s.id).map((e) => [e.item_id, e])),
      autoTarget: Object.fromEntries(prevEnd.filter((p) => p.store_id === s.id && carryIds.has(p.item_id))
        .map((p) => [p.item_id, p.a_end >= CARRY_TARGET.metAt ? `上月底 ${p.a_end}≥${CARRY_TARGET.metAt}→已達標` : `上月底 ${p.a_end}+${CARRY_TARGET.step}=${p.a_end + CARRY_TARGET.step}`])),
      history: pastFigs.map((pf, n) => {
        const f = pf.stores.find((x) => x.id === s.id);
        return { month: pastMonths[n], target: f?.dailyTarget ?? null, actual: f?.dailyActual ?? null };
      }),
      prevItems: Object.fromEntries(prevRows.filter((p) => p.store_id === s.id).map((p) => [p.item_id, { target: p.target, met: p.target_met, actual: p.a_end }])),
    };
  });

  // 傳給門市的圖：10 日／20 日／月底（在「本月目標」分頁時用月底）
  const point = mode === "target" ? "a_end" : mode;
  const shareStores: ShareStore[] = stores.map((s) => {
    const f = figs.stores.find((x) => x.id === s.id);
    return { ...s, tier: f?.tier?.tier ?? null, tierBonus: f?.tier?.bonus ?? null };
  });
  const viewAsOf = viewFigs.map((s) => s.asOf).filter((v): v is string => !!v).sort().pop();
  const asOfDay = viewAsOf ? Number(viewAsOf.slice(8, 10)) : null;
  const share = (id: string, audience: "manager" | "store") => (
    <KpiShareCard id={id} month={month} mode={point} items={activeItems} stores={shareStores} rules={rules} label={sc.label}
      asOfDay={asOfDay} generated={todayTW().slice(5).replace("-", "/")} audience={audience} />
  );
  const fileBase = `${month}_${sc.label}_KPI追蹤_${POINT_LABEL[point].replace(" ", "")}`;

  return (
    <>
      <div className="head">
        <div>
          <h1>{monthLabel(month)} KPI 追蹤・{sc.label}</h1>
          <p className="sub">看與填在同一張表：點格子直接輸入，按「儲存」寫入。月中 10 日、20 日以整月目標比較，留白代表尚未填寫。</p>
        </div>
        <div className="actions"><MonthSelect month={month} months={months} /></div>
      </div>
      <KpiGrid month={month} mode={mode} items={activeItems} stores={stores} readOnly={!sc.canEdit} />
      <section className="card stack" style={{ minWidth: 0 }}>
        <div className="row">
          <h2 style={{ margin: 0 }}>KPI 追蹤圖・{POINT_LABEL[point]}</h2>
          <span className="muted small">上面切換「10 日實際／20 日實際／月底實際」，圖就跟著換。修改要先按「儲存」才會出現在圖上。</span>
          <span className="spacer" />
          <ShareButton target="kpi-share" file={`${fileBase}_主管版.png`} label="下載 KPI 追蹤圖（傳給主管）" />
          <ShareButton target="kpi-share-store" file={`${fileBase}_門市版.png`} label="下載 KPI 追蹤圖（傳給門市）" primary />
        </div>
        <details style={{ minWidth: 0 }}>
          <summary className="small" style={{ cursor: "pointer", fontWeight: 600 }}>預覽：傳給主管（完整，含毛利目標、達成檻數）</summary>
          <div style={{ overflowX: "auto", maxWidth: "100%", marginTop: 10 }}>{share("kpi-share-preview", "manager")}</div>
        </details>
        <details open style={{ minWidth: 0 }}>
          <summary className="small" style={{ cursor: "pointer", fontWeight: 600 }}>預覽：傳給門市（不顯示毛利目標、達成檻數）</summary>
          <div style={{ overflowX: "auto", maxWidth: "100%", marginTop: 10 }}>{share("kpi-share-store-preview", "store")}</div>
        </details>
      </section>
      {/* 下載用：畫面外預先排好兩個版本（預覽收合時也能下載） */}
      <div aria-hidden style={{ position: "fixed", left: -20000, top: 0, display: "grid", gap: 20 }}>
        {share("kpi-share", "manager")}
        {share("kpi-share-store", "store")}
      </div>
    </>
  );
}
