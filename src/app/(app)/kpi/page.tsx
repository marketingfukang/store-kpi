import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { availableMonths, defaultMonth, ensureMonth, listKpiItems, storeFigures } from "@/lib/data";
import { isMonth, monthLabel, monthStart } from "@/lib/dates";
import { MonthSelect } from "@/components/MonthSelect";
import { KpiGrid, type GridStore, type Mode } from "./KpiGrid";

export default async function KpiPage({ searchParams }: { searchParams: Promise<{ month?: string; mode?: string }> }) {
  await requireUser();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  const mode: Mode = sp.mode === "target" || sp.mode === "a10" || sp.mode === "a20" ? sp.mode : "a_end";
  await ensureMonth(month);
  const m = monthStart(month);

  const [months, items, figs, entries, sm] = await Promise.all([
    availableMonths(),
    listKpiItems(),
    storeFigures(month),
    sql<{ store_id: number; item_id: number; target: number | null; target_met: boolean; a10: number | null; a20: number | null; a_end: number | null; note: string | null }[]>`
      select store_id, item_id, target, target_met, a10, a20, a_end, note from kpi_entries where month = ${m}`,
    sql<{ store_id: number; daily_target: number | null; chronic_target: number | null; chronic_actual: number | null }[]>`
      select store_id, daily_target, chronic_target, chronic_actual from store_months where month = ${m}`,
  ]);

  const activeItems = items.filter((i) => i.is_active);
  const stores: GridStore[] = figs.stores.filter((s) => s.is_active).map((s) => {
    const row = sm.find((r) => r.store_id === s.id);
    return {
      id: s.id, code: s.code, name: s.name, kpiAdjust: s.kpi_adjust,
      dailyTarget: row?.daily_target ?? null, dailyActual: s.dailyActual,
      chronicTarget: row?.chronic_target ?? null, chronicActual: row?.chronic_actual ?? null,
      addonRate: s.addonRate, adjust: s.kpi?.adjust ?? null, pending: s.kpi?.pending.length ?? 0,
      entries: Object.fromEntries(entries.filter((e) => e.store_id === s.id).map((e) => [e.item_id, e])),
    };
  });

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
    </>
  );
}
