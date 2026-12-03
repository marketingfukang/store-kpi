import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { availableMonths, defaultMonth, ensureMonth, getRules, listKpiItems, storeFigures } from "@/lib/data";
import { addMonths, isMonth, monthLabel, monthStart, todayTW } from "@/lib/dates";
import { CARRY_TARGET, isCarryItem } from "@/lib/rules";
import { MonthSelect } from "@/components/MonthSelect";
import { KpiGrid, type GridStore, type Mode } from "./KpiGrid";
import { KpiShareCard, POINT_LABEL, type ShareStore } from "./KpiShareCard";
import { ShareButton } from "./ShareButton";

export default async function KpiPage({ searchParams }: { searchParams: Promise<{ month?: string; mode?: string }> }) {
  await requireUser();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  const mode: Mode = sp.mode === "target" || sp.mode === "a10" || sp.mode === "a20" ? sp.mode : "a_end";
  await ensureMonth(month);
  const m = monthStart(month);

  const [months, items, figs, entries, sm, prevEnd, rules] = await Promise.all([
    availableMonths(),
    listKpiItems(),
    storeFigures(month),
    sql<{ store_id: number; item_id: number; target: number | null; target_met: boolean; a10: number | null; a20: number | null; a_end: number | null; note: string | null }[]>`
      select store_id, item_id, target, target_met, a10, a20, a_end, note from kpi_entries where month = ${m}`,
    sql<{ store_id: number; daily_target: number | null; chronic_target: number | null; chronic_actual: number | null }[]>`
      select store_id, daily_target, chronic_target, chronic_actual from store_months where month = ${m}`,
    // 上個月底實際（Google評論、社群人數的目標由它自動算）
    sql<{ store_id: number; item_id: number; a_end: number }[]>`
      select store_id, item_id, a_end from kpi_entries
      where month = ${monthStart(addMonths(month, -1))} and a_end is not null`,
    getRules(),
  ]);
  const carryIds = new Set(month >= CARRY_TARGET.from ? items.filter((i) => isCarryItem(i.name)).map((i) => i.id) : []);

  const activeItems = items.filter((i) => i.is_active);
  const stores: GridStore[] = figs.stores.filter((s) => s.is_active).map((s) => {
    const row = sm.find((r) => r.store_id === s.id);
    return {
      id: s.id, code: s.code, name: s.name, kpiAdjust: s.kpi_adjust,
      dailyTarget: row?.daily_target ?? null, dailyActual: s.dailyActual,
      chronicTarget: row?.chronic_target ?? null, chronicActual: row?.chronic_actual ?? null,
      addonRate: s.addonRate, adjust: s.kpi?.adjust ?? null, pending: s.kpi?.pending.length ?? 0,
      entries: Object.fromEntries(entries.filter((e) => e.store_id === s.id).map((e) => [e.item_id, e])),
      autoTarget: Object.fromEntries(prevEnd.filter((p) => p.store_id === s.id && carryIds.has(p.item_id))
        .map((p) => [p.item_id, p.a_end >= CARRY_TARGET.metAt ? `上月底 ${p.a_end}≥${CARRY_TARGET.metAt}` : `上月底 ${p.a_end}+${CARRY_TARGET.step}`])),
    };
  });

  // 傳給門市的圖：10 日／20 日／月底（在「本月目標」分頁時用月底）
  const point = mode === "target" ? "a_end" : mode;
  const shareStores: ShareStore[] = stores.map((s) => {
    const f = figs.stores.find((x) => x.id === s.id);
    return { ...s, tier: f?.tier?.tier ?? null, tierBonus: f?.tier?.bonus ?? null };
  });
  const asOfDay = figs.asOf ? Number(figs.asOf.slice(8, 10)) : null;
  const share = (id: string) => (
    <KpiShareCard id={id} month={month} mode={point} items={activeItems} stores={shareStores} rules={rules}
      asOfDay={asOfDay} generated={todayTW().slice(5).replace("-", "/")} />
  );

  return (
    <>
      <div className="head">
        <div>
          <h1>{monthLabel(month)} KPI 追蹤</h1>
          <p className="sub">看與填在同一張表：點格子直接輸入，按「儲存」寫入。月中 10 日、20 日以整月目標比較，留白代表尚未填寫。</p>
        </div>
        <div className="actions"><MonthSelect month={month} months={months} /></div>
      </div>
      <KpiGrid month={month} mode={mode} items={activeItems} stores={stores} />
      <section className="card stack">
        <div className="row">
          <h2 style={{ margin: 0 }}>傳給門市的圖・{POINT_LABEL[point]}</h2>
          <span className="muted small">上面切換「10 日實際／20 日實際／月底實際」，這張圖就跟著換。修改要先按「儲存」才會出現在圖上。</span>
          <span className="spacer" />
          <ShareButton target="kpi-share" file={`${month}_KPI追蹤_${POINT_LABEL[point].replace(" ", "")}.png`} />
        </div>
        <div style={{ overflowX: "auto" }}>{share("kpi-share")}</div>
      </section>
    </>
  );
}
