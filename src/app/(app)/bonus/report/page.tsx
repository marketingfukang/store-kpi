import Link from "next/link";
import { getScope, personInView } from "@/lib/scope";
import { BonusClosed } from "@/components/BonusClosed";
import { sql } from "@/lib/db";
import { availableMonths, defaultMonth, ensureMonth, listKpiItems } from "@/lib/data";
import { bonusContext } from "@/lib/bonus";
import { isMonth, monthStart, todayTW } from "@/lib/dates";
import { MonthSelect } from "@/components/MonthSelect";
import { StoreSelect } from "@/components/StoreSelect";
import { NoStoreCard, ReportCard, type ReportKpi } from "./ReportCard";
import { DownloadButtons } from "@/components/DownloadButtons";

export default async function ReportPage({ searchParams }: { searchParams: Promise<{ month?: string; store?: string }> }) {
  const sc = await getScope();
  if (!sc.canBonus) return <BonusClosed />;
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);
  const [months, ctx, items, entries] = await Promise.all([
    availableMonths(), bonusContext(month, { storeIds: sc.viewStoreIds, person: (p) => personInView(sc, p) }), listKpiItems(),
    sql<{ store_id: number; item_id: number; target: number | null; target_met: boolean; a_end: number | null }[]>`
      select store_id, item_id, target, target_met, a_end from kpi_entries where month = ${monthStart(month)}`,
  ]);
  const stores = ctx.stores.filter((s) => s.is_active);
  // 第 13 張：沒有本店的人（督導、支援、離職）
  const NONE = { code: "none", name: "沒有本店，不領團體獎金", file: "沒有本店_不領團體獎金" };
  const noStore = sp.store === NONE.code;
  const store = noStore ? undefined : stores.find((s) => s.code === sp.store) ?? stores[0];
  const noStoreStaff = ctx.people.filter((p) => p.storeId == null).sort((a, b) => a.code.localeCompare(b.code));
  const generated = todayTW().slice(5).replace("-", "/");

  const cardFor = (s: (typeof stores)[number], id: string) => {
    const kpis: ReportKpi[] = items.filter((i) => i.is_active && i.counts_for_adjust).map((i) => {
      const e = entries.find((x) => x.store_id === s.id && x.item_id === i.id);
      return { name: i.name, target: e?.target ?? null, targetMet: e?.target_met ?? false, actual: e?.a_end ?? null, pct: i.is_percent, counts: true };
    });
    const staff = ctx.people.filter((p) => p.storeId === s.id && (!p.needsReview || p.total > 0)).sort((a, b) => Number(b.eligible) - Number(a.eligible) || a.code.localeCompare(b.code));
    return (
      <ReportCard id={id} month={month} store={s} staff={staff} kpis={kpis} items={ctx.items.map((i) => ({ id: i.id, label: i.label }))}
        rules={ctx.rules} payDate={ctx.payDate} draft={ctx.draftReasons} generated={generated} />
    );
  };

  const noStoreCard = (id: string) => (
    <NoStoreCard id={id} month={month} staff={noStoreStaff} items={ctx.items.map((i) => ({ id: i.id, label: i.label }))}
      payDate={ctx.payDate} draft={ctx.draftReasons} generated={generated} />
  );
  const all = [...stores.map((s) => ({ id: `report-all-${s.code}`, file: `${s.code}-${s.name}` })), { id: "report-all-none", file: NONE.file }];

  return (
    <>
      <div className="head">
        <div>
          <h1>{Number(month.slice(5))} 月門市獎金報表・{sc.label}</h1>
          <p className="sub">選門市後下載圖片，直接傳到門市的 LINE 群組。{ctx.draftReasons.length > 0 && `目前為草稿（${ctx.draftReasons.join("、")}尚未加入）。`}</p>
        </div>
      </div>
      <div className="tabs">
        <Link href={`/bonus?month=${month}`}>各店獎金</Link>
        <Link href={`/bonus/report?month=${month}`} aria-current="page">門市報表（傳給門市）</Link>
      </div>
      <div className="row">
        <MonthSelect month={month} months={months} suffix="業績獎金" />
        <StoreSelect code={noStore ? NONE.code : store?.code ?? ""} param="store" regions={sc.regions} region={sc.view?.id ?? null}
          stores={sc.stores.filter((s) => s.is_active).map((s) => ({ code: s.code, name: s.name, regionId: s.region_id }))}
          extra={[{ code: NONE.code, name: NONE.name }]} />
        <span className="spacer" />
        {(store || noStore) && <DownloadButtons month={month} current={{ id: "report-current", file: store ? `${store.code}-${store.name}` : NONE.file }} all={all} zipName={`${sc.label}_門市獎金報表`} />}
      </div>
      <div style={{ overflowX: "auto" }}>
        {noStore ? noStoreCard("report-current") : store ? cardFor(store, "report-current") : <div className="card empty">還沒有門市</div>}
      </div>
      {/* 一次下載全部用：畫面外預先排好每家的報表 */}
      <div aria-hidden style={{ position: "fixed", left: -20000, top: 0, display: "grid", gap: 20 }}>
        {stores.map((s) => <div key={s.code}>{cardFor(s, `report-all-${s.code}`)}</div>)}
        <div>{noStoreCard("report-all-none")}</div>
      </div>
    </>
  );
}
