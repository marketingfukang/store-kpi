import Link from "next/link";
import { notFound } from "next/navigation";
import { getScope } from "@/lib/scope";
import { sql } from "@/lib/db";
import { addonRateByPoint, availableMonths, defaultMonth, ensureMonth, getRules, listKpiItems, listStores, peopleFigures, storeFigures } from "@/lib/data";
import { addMonths, daysInMonth, isMonth, monthLabel, monthStart, todayTW } from "@/lib/dates";
import { CARRY_TARGET, isCarryItem } from "@/lib/rules";
import { DownloadButtons } from "@/components/DownloadButtons";
import { TargetCard, type TargetCardData } from "./TargetCard";
import { PerfCard, type PerfCardData } from "./PerfCard";
import { fmtInt, fmtPct, ratio } from "@/lib/format";
import { MonthSelect } from "@/components/MonthSelect";
import { StoreSelect } from "@/components/StoreSelect";
import { BadIcon, CrossIcon, Delta, KpiAdj, Meter, OkIcon, TierTag } from "@/components/ui";

export default async function StorePage({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ month?: string }> }) {
  const sc = await getScope();
  const { code } = await params;
  const sp = await searchParams;
  const stores = await listStores();
  const store = stores.find((s) => s.code === code);
  if (!store) notFound();
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);

  const [{ first }] = await sql<{ first: string | null }[]>`
    select to_char(min(month), 'YYYY-MM') as first from store_months where store_id = ${store.id}`;
  const histMonths: string[] = [];
  for (let m = first ?? month; m <= month; m = addMonths(m, 1)) histMonths.push(m);
  const recent = histMonths.slice(-12);

  const [months, items, people, entries, ...hist] = await Promise.all([
    availableMonths(),
    listKpiItems(),
    peopleFigures(month),
    sql<{ item_id: number; target: number | null; target_met: boolean; a10: number | null; a20: number | null; a_end: number | null }[]>`
      select item_id, target, target_met, a10, a20, a_end from kpi_entries where month = ${monthStart(month)} and store_id = ${store.id}`,
    ...recent.map((m) => storeFigures(m)),
  ]);
  const rows = recent.map((m, i) => ({ month: m, s: hist[i].stores.find((x) => x.id === store.id) ?? null }));

  // ---- 月初目標圖（全部門市都先排好，才能一次下載）
  const prevMonth = addMonths(month, -1);
  type E = { store_id: number; item_id: number; target: number | null; target_met: boolean; target_auto: boolean; a_end: number | null };
  const [curFigs, prevFigs, curAll, prevAll, addonNow, addonPrev, rules] = await Promise.all([
    storeFigures(month), storeFigures(prevMonth),
    sql<E[]>`select store_id, item_id, target, target_met, target_auto, a_end from kpi_entries where month = ${monthStart(month)}`,
    sql<E[]>`select store_id, item_id, target, target_met, target_auto, a_end from kpi_entries where month = ${monthStart(prevMonth)}`,
    addonRateByPoint(month), addonRateByPoint(prevMonth), getRules(),
  ]);
  const activeStores = stores.filter((s) => s.is_active && sc.viewStoreIds.has(s.id));
  const activeItems = items.filter((i) => i.is_active);
  const carryOn = month >= CARRY_TARGET.from;
  const targetData = (st: (typeof stores)[number]): TargetCardData => {
    const cf = curFigs.stores.find((x) => x.id === st.id), pf = prevFigs.stores.find((x) => x.id === st.id);
    return {
      code: st.code, name: st.name, kpiAdjust: st.kpi_adjust,
      dailyTarget: cf?.dailyTarget ?? null, days: daysInMonth(month),
      prev: pf ? { dailyTarget: pf.dailyTarget, dailyActual: pf.dailyActual, tier: pf.tier?.tier ?? null } : null,
      kpis: activeItems.map((i) => {
        const e = curAll.find((x) => x.store_id === st.id && x.item_id === i.id);
        const pe = prevAll.find((x) => x.store_id === st.id && x.item_id === i.id);
        const prevActual = (i.auto === "addon_rate" ? addonPrev.get(st.id)?.a_end : undefined) ?? pe?.a_end ?? null;
        const auto = carryOn && isCarryItem(i.name) && e?.target_auto && pe?.a_end != null
          ? (pe.a_end >= CARRY_TARGET.metAt ? `上月底 ${fmtInt(pe.a_end)} 已超過 ${CARRY_TARGET.metAt}` : `上月底 ${fmtInt(pe.a_end)} ＋${CARRY_TARGET.step}`)
          : null;
        return {
          name: i.name, unit: i.unit, pct: i.is_percent, counts: i.counts_for_adjust, auto,
          target: e?.target ?? null, targetMet: !!e?.target_met,
          prevTarget: pe?.target ?? null, prevMet: !!pe?.target_met, prevActual,
        };
      }),
      staff: people.filter((p) => p.storeId === st.id && (p.eligible || p.target != null))
        .sort((a, b) => Number(b.eligible) - Number(a.eligible) || a.code.localeCompare(b.code))
        .map((p) => ({ id: p.id, code: p.code, name: p.name, title: p.title, eligible: p.eligible, level: p.level, target: p.target })),
    };
  };
  const generated = todayTW().slice(5).replace("-", "/");
  const targetCard = (st: (typeof stores)[number], id: string) => (
    <TargetCard id={id} month={month} d={targetData(st)} tierStep={rules.tier_step} tierBonuses={rules.tier_bonuses} kpiStep={rules.kpi_step} generated={generated} />
  );
  // ---- 個人業績圖：本店人員（計獎或有個人目標），依達成率排序
  const perfData = (st: (typeof stores)[number]): PerfCardData => {
    const cf = curFigs.stores.find((x) => x.id === st.id);
    const ach = (p: (typeof people)[number]) => p.target && p.hasPos ? p.crossGp / p.target : p.target ? 0 : -1;
    return {
      code: st.code, name: st.name, days: daysInMonth(month), done: cf?.days ?? null, asOf: cf?.asOf ?? null,
      staff: people.filter((p) => p.storeId === st.id && (p.eligible || p.target != null))
        .sort((a, b) => ach(b) - ach(a) || a.code.localeCompare(b.code))
        .map((p) => ({ id: p.id, code: p.code, name: p.name, title: p.title, eligible: p.eligible, target: p.target, gp: p.hasPos ? p.crossGp : null })),
    };
  };
  const perfCard = (st: (typeof stores)[number], id: string) => <PerfCard id={id} month={month} d={perfData(st)} generated={generated} />;
  const cur = rows[rows.length - 1].s;
  const staff = people.filter((p) => p.storeId === store.id).sort((a, b) => a.code.localeCompare(b.code));
  const support = people.filter((p) => p.storeId !== store.id && p.byStore.some((b) => b.storeId === store.id));
  const maxDaily = Math.max(...rows.map((r) => Math.max(r.s?.dailyActual ?? 0, r.s?.dailyTarget ?? 0)), 1);

  return (
    <>
      <div className="head">
        <div>
          <h1><span className="muted num" style={{ fontWeight: 500, fontSize: 18, marginRight: 8 }}>{store.code}</span>{store.name}</h1>
          <p className="sub">
            {store.kpi_adjust ? "適用 KPI 加減" : "不適用 KPI 加減"}
            {cur?.days ? `・${monthLabel(month)}計算 ${cur.days} 天` : ""}
          </p>
        </div>
        <div className="actions">
          <StoreSelect code={store.code} regions={sc.regions} region={sc.view?.id ?? null}
            stores={sc.stores.filter((s) => s.is_active || s.id === store.id).map((s) => ({ code: s.code, name: s.name, regionId: s.region_id }))} />
          <MonthSelect month={month} months={months} />
          {sc.canBonus && <Link className="btn" href={`/bonus/report?month=${month}&store=${store.code}`}>門市獎金報表</Link>}
        </div>
      </div>

      <section className="tiles">
        <div className="card tile">
          <span className="label">日均毛利</span>
          <span className="value num">{fmtInt(cur?.dailyActual)}<small>元</small></span>
          <Meter value={cur?.achievement ?? null} good={(cur?.tier?.tier ?? 0) > 0} />
          <span className="meta"><span>目標 {fmtInt(cur?.dailyTarget)}・達成 {fmtPct(cur?.achievement)}</span></span>
        </div>
        <div className="card tile">
          <span className="label">達標檻數</span>
          <span className="value" style={{ fontSize: 22, paddingTop: 4 }}><TierTag tier={cur?.tier?.tier ?? null} bonus={cur?.tier?.bonus} /></span>
          <span className="meta">
            {cur?.tier ? (cur.tier.nextMonthlyGap == null ? <span>已滿檻</span> : <span>距下一檻還差月毛利 {fmtInt(Math.round(cur.tier.nextMonthlyGap))}</span>) : <span>尚無資料</span>}
          </span>
        </div>
        <div className="card tile">
          <span className="label">總來客數</span>
          <span className="value num">{fmtInt(cur?.customers)}<small>人次</small></span>
          <span className="meta"><span>日均 {cur?.dailyCustomers != null ? cur.dailyCustomers.toFixed(1) : "—"}</span>{cur?.addonRate != null && <span>加購率 {(cur.addonRate * 100).toFixed(2)}%</span>}</span>
        </div>
        <div className="card tile">
          <span className="label">KPI 加減</span>
          <span className="value num"><KpiAdj value={cur?.kpi?.adjust} applies={store.kpi_adjust} /></span>
          <span className="meta">
            {cur?.kpi ? <span>達標 {cur.kpi.met.length} 項・未達 {cur.kpi.missed.length} 項{cur.kpi.pending.length ? `・未填 ${cur.kpi.pending.length} 項` : ""}</span> : <span>{store.kpi_adjust ? "尚無資料" : "本店不列入 KPI 加減"}</span>}
          </span>
        </div>
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>各月日均毛利</h2>
            <div className="legend"><span><i style={{ width: 12, height: 10, borderRadius: 3, background: "var(--primary)", display: "inline-block" }} />實際</span><span><i style={{ width: 14, height: 2, background: "var(--ink)", display: "inline-block" }} />目標</span></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${rows.length}, 1fr)`, alignItems: "end", gap: 6, height: 200, padding: "16px 0 0" }}>
            {rows.map(({ month: m, s }) => {
              const h = s?.dailyActual ? (s.dailyActual / maxDaily) * 170 : 0;
              const t = s?.dailyTarget ? (s.dailyTarget / maxDaily) * 170 : null;
              const ok = (s?.tier?.tier ?? 0) > 0;
              return (
                <div key={m} title={`${m}：實際 ${fmtInt(s?.dailyActual)}／目標 ${fmtInt(s?.dailyTarget)}`} style={{ position: "relative", height: 180, display: "flex", justifyContent: "center" }}>
                  <div style={{ position: "absolute", bottom: 0, width: "min(24px, 60%)", height: h, borderRadius: "4px 4px 0 0", background: ok ? "var(--primary)" : "#8FA2AD", outline: m === month ? "2px solid var(--accent)" : "none", outlineOffset: 2 }} />
                  {t != null && <div style={{ position: "absolute", bottom: t, width: "min(34px, 80%)", height: 2, borderRadius: 1, background: "var(--ink)" }} />}
                </div>
              );
            })}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${rows.length}, 1fr)`, gap: 6, borderTop: "1px solid #D6D0C4", paddingTop: 4 }}>
            {rows.map(({ month: m }) => <span key={m} className="small" style={{ textAlign: "center", fontWeight: m === month ? 700 : 400, color: m === month ? "var(--ink)" : "var(--ink-2)" }}>{Number(m.slice(5))}月</span>)}
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2>{Number(month.slice(5))} 月 KPI</h2><Link className="small muted" href={`/kpi?month=${month}`}>前往填寫 →</Link></div>
          <table>
            <thead><tr><th>指標</th><th className="r">目標</th><th className="r">10 日</th><th className="r">20 日</th><th className="r">月底</th><th>狀態</th></tr></thead>
            <tbody>
              {items.filter((i) => i.is_active).map((i) => {
                const e = entries.find((x) => x.item_id === i.id);
                const f = (v: number | null | undefined) => v == null ? "" : i.is_percent ? `${+(v * 100).toFixed(2)}%` : fmtInt(v);
                const auto = i.auto === "addon_rate" ? addonNow.get(store.id) ?? {} : {};
                const a10 = auto.a10 ?? e?.a10 ?? null, a20 = auto.a20 ?? e?.a20 ?? null;
                const end = auto.a_end ?? e?.a_end ?? null;
                const noTarget = !e?.target_met && e?.target == null;
                const met = e?.target_met || (e?.target != null && end != null && end >= e.target);
                return (
                  <tr key={i.id}>
                    <td>{i.name}{i.counts_for_adjust && store.kpi_adjust ? <span className="tag gray" style={{ marginLeft: 6 }}>±5%</span> : null}</td>
                    <td className="r num">{e?.target_met ? "已達標" : f(e?.target)}</td>
                    <td className="r num">{f(a10)}</td>
                    <td className="r num">{f(a20)}</td>
                    <td className="r num"><b className={!met && end != null && !noTarget ? "down" : ""}>{f(end)}</b></td>
                    <td>{noTarget ? <span className="faint small">未設目標</span> : end == null && !e?.target_met ? <span className="faint small">未填</span> : met ? <span className="status"><OkIcon size={14} />達標</span> : <span className="status"><CrossIcon size={14} />未達</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>

      <section className="card">
        <div className="card-head"><h2>各月比較</h2><span className="muted small">最近 12 個月</span></div>
        <div className="table-wrap">
          <table>
            <thead><tr>
              <th>月份</th><th className="r">日均目標</th><th className="r">實際日均</th><th className="r">達成率</th><th className="r">毛利月增率</th><th>達標檻數</th>
              <th className="r">總來客數</th><th className="r">來客月增率</th><th className="r">日均來客</th><th className="r">慢箋目標</th><th className="r">實際慢箋</th>
            </tr></thead>
            <tbody>
              {[...rows].reverse().map(({ month: m, s }, i, arr) => {
                const p = arr[i + 1]?.s;
                return (
                  <tr key={m} className="zebra" style={m === month ? { fontWeight: 600 } : undefined}>
                    <td className="num">{m}</td>
                    <td className="r num">{fmtInt(s?.dailyTarget)}</td>
                    <td className="r num">{fmtInt(s?.dailyActual)}</td>
                    <td className="r num">{fmtPct(s?.achievement)}</td>
                    <td className="r num"><Delta value={s?.dailyActual != null && p?.dailyActual ? ratio(s.dailyActual - p.dailyActual, p.dailyActual) : null} /></td>
                    <td><TierTag tier={s?.tier?.tier ?? null} bonus={s?.tier?.bonus} /></td>
                    <td className="r num">{fmtInt(s?.customers)}</td>
                    <td className="r num"><Delta value={s?.customers != null && p?.customers ? ratio(s.customers - p.customers, p.customers) : null} /></td>
                    <td className="r num">{s?.dailyCustomers != null ? s.dailyCustomers.toFixed(1) : "—"}</td>
                    <td className="r num">{fmtInt(s?.chronicTarget)}</td>
                    <td className="r num">{fmtInt(s?.chronicActual)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="card-head"><h2>{Number(month.slice(5))} 月人員業績</h2><Link className="small muted" href={`/roster?month=${month}`}>前往名冊 →</Link></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>員編</th><th>姓名</th><th>職稱</th><th>班別</th><th className="r">跨店總毛利</th><th className="r">本店毛利</th><th className="r">個人目標</th><th className="r">達成率</th><th className="r">團體獎金</th></tr></thead>
            <tbody>
              {staff.map((p) => (
                <tr key={p.id} className="zebra">
                  <td className="code num">{p.code}</td>
                  <td><b>{p.name}</b>{!p.eligible && <span className="tag gray" style={{ marginLeft: 6 }}>不計獎</span>}</td>
                  <td className="muted">{p.title ?? "—"}</td>
                  <td className="muted">{p.shift ?? "—"}</td>
                  <td className="r num">{p.hasPos ? fmtInt(p.crossGp) : "—"}</td>
                  <td className="r num">{fmtInt(p.byStore.find((b) => b.storeId === store.id)?.gp)}</td>
                  <td className="r num">{fmtInt(p.target)}</td>
                  <td className="r num">{p.achievement == null ? "—" : <span className={p.achievement >= 1 ? "up" : "down"}>{fmtPct(p.achievement)}</span>}</td>
                  <td className="r num">{fmtInt(p.teamBonus)}</td>
                </tr>
              ))}
              {staff.length === 0 && <tr><td colSpan={9} className="muted" style={{ textAlign: "center", padding: 20 }}>這個月名冊裡沒有本店人員</td></tr>}
            </tbody>
          </table>
        </div>
        {support.length > 0 && (
          <div className="muted small" style={{ marginTop: 10 }}>
            其他店來支援：{support.map((p) => `${p.name}（${fmtInt(p.byStore.find((b) => b.storeId === store.id)?.gp)}）`).join("、")}
          </div>
        )}
      </section>

      <section className="card stack">
        <div className="row">
          <h2 style={{ margin: 0 }}>{Number(month.slice(5))} 月個人業績圖（傳給門市）</h2>
          <span className="muted small">每個人目前毛利、個人目標、達成率，跟依天數應該達到的進度比較。匯入新的 POS 後重新整理這頁就會更新。</span>
          <span className="spacer" />
          <DownloadButtons month={month} suffix="個人業績" zipName={`${sc.label}_門市個人業績`}
            current={{ id: "perf-current", file: `${store.code}-${store.name}` }}
            all={activeStores.map((s) => ({ id: `perf-all-${s.code}`, file: `${s.code}-${s.name}` }))} />
        </div>
        <div style={{ overflowX: "auto" }}>{perfCard(store, "perf-current")}</div>
      </section>

      <section className="card stack">
        <div className="row">
          <h2 style={{ margin: 0 }}>{Number(month.slice(5))} 月目標圖（月初傳給門市）</h2>
          <span className="muted small">日均毛利目標與檻數、各項 KPI 目標、個人毛利目標，並依上個月結果加上勉勵。目標改完後重新整理這頁就會更新。</span>
          <span className="spacer" />
          <DownloadButtons month={month} suffix="目標" zipName={`${sc.label}_門市月初目標`}
            current={{ id: "target-current", file: `${store.code}-${store.name}` }}
            all={activeStores.map((s) => ({ id: `target-all-${s.code}`, file: `${s.code}-${s.name}` }))} />
        </div>
        <div style={{ overflowX: "auto" }}>{targetCard(store, "target-current")}</div>
      </section>
      {/* 一次下載全部用：畫面外預先排好每家的目標圖 */}
      <div aria-hidden style={{ position: "fixed", left: -20000, top: 0, display: "grid", gap: 20 }}>
        {activeStores.map((s) => <div key={s.code}>{targetCard(s, `target-all-${s.code}`)}</div>)}
        {activeStores.map((s) => <div key={`p${s.code}`}>{perfCard(s, `perf-all-${s.code}`)}</div>)}
      </div>
    </>
  );
}
