import Link from "next/link";
import { getScope } from "@/lib/scope";
import { availableMonths, defaultMonth, ensureMonth, storeFigures, type StoreFig } from "@/lib/data";
import { addMonths, isMonth, monthLabel } from "@/lib/dates";
import { fmtInt, fmtPct, ratio } from "@/lib/format";
import { TIER_NAMES } from "@/lib/rules";
import { MonthSelect } from "@/components/MonthSelect";
import { BadIcon, Delta, KpiAdj, Meter, OkIcon, TierTag } from "@/components/ui";

const TIER_COLOR = ["#B5574B", "#B3C1C8", "#8FA2AD", "#6F8794", "#536B78", "#455964"];

export default async function Overview({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const sc = await getScope();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);
  const [months, figs, prev] = await Promise.all([availableMonths(), storeFigures(month), storeFigures(addMonths(month, -1))]);
  const allRows = figs.stores.filter((s) => s.is_active || s.gp != null);
  const rows = allRows.filter((s) => sc.viewStoreIds.has(s.id));
  const prevBy = new Map(prev.stores.map((s) => [s.id, s]));

  const withData = rows.filter((s) => s.dailyActual != null);
  const sumDaily = withData.reduce((a, s) => a + s.dailyActual!, 0);
  const sumTarget = withData.reduce((a, s) => a + (s.dailyTarget ?? 0), 0);
  const prevDaily = withData.reduce((a, s) => a + (prevBy.get(s.id)?.dailyActual ?? 0), 0);
  const prevHas = withData.every((s) => prevBy.get(s.id)?.dailyActual != null);
  const cust = rows.reduce((a, s) => a + (s.customers ?? 0), 0);
  const prevCust = rows.reduce((a, s) => a + (prevBy.get(s.id)?.customers ?? 0), 0);
  const tiered = rows.filter((s) => s.tier);
  const hit = tiered.filter((s) => s.tier!.tier > 0).length;
  const tierCount = [5, 4, 3, 2, 1, 0].map((t) => [t, tiered.filter((s) => s.tier!.tier === t).length] as const).filter(([, n]) => n > 0);
  const addonStores = rows.filter((s) => s.addonInvoices != null && s.customers);
  const addonInv = addonStores.reduce((a, s) => a + s.addonInvoices!, 0);
  const addonCust = addonStores.reduce((a, s) => a + s.customers!, 0);
  const addonTarget = rows.find((s) => s.addonTarget != null)?.addonTarget ?? null;
  const addonHit = addonStores.filter((s) => s.addonTarget != null && s.addonRate! >= s.addonTarget).length;

  const asOf = rows.map((s) => s.asOf).filter((v): v is string => !!v).sort().pop() ?? null;
  const days = rows.find((s) => s.asOf === asOf && s.days)?.days ?? rows.find((s) => s.days)?.days;
  const missingPos = asOf ? rows.filter((s) => s.is_active && s.asOf !== asOf).length : 0;

  // 看全部區域時：各區比較
  const regionRows = sc.view ? [] : sc.regions.map((r) => {
    const list = allRows.filter((s) => sc.stores.find((x) => x.id === s.id)?.region_id === r.id);
    const has = list.filter((s) => s.dailyActual != null);
    const t = has.reduce((a, s) => a + (s.dailyTarget ?? 0), 0), d = has.reduce((a, s) => a + s.dailyActual!, 0);
    return { r, stores: list.length, has: has.length, target: t, daily: d, hit: has.filter((s) => (s.tier?.tier ?? 0) > 0).length, tiered: has.filter((s) => s.tier).length };
  });
  const source = asOf
    ? `POS 資料截至 ${Number(asOf.slice(5, 7))}/${Number(asOf.slice(8, 10))}（${days} 天）${missingPos ? `，另有 ${missingPos} 家資料較舊或未匯入` : ""}`
    : withData.length ? "歷史資料（由原試算表轉入）" : "尚未匯入 2B個人績效統計";

  const maxScale = Math.max(...rows.map((s) => Math.max(s.dailyActual ?? 0, (s.dailyTarget ?? 0) + 4000)), 1);
  const scale = Math.ceil(maxScale / 5000) * 5000;
  const x = (v: number) => `${(v / scale) * 100}%`;

  return (
    <>
      <div className="head">
        <div>
          <h1>{monthLabel(month)} 業績總覽・{sc.label}</h1>
          <p className="sub">{source}・{rows.length} 家門市・依店號排序</p>
        </div>
        <div className="actions">
          <MonthSelect month={month} months={months} />
          <a className="btn" href={`/api/export/overview?month=${month}`}>匯出 Excel</a>
          <Link className="btn primary" href={`/import?month=${month}`}>＋ 匯入報表</Link>
        </div>
      </div>

      {withData.length === 0 && (
        <div className="card empty">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mascot.webp" alt="" />
          <b>{monthLabel(month)} 還沒有業績資料</b>
          <span>匯入 2B個人績效統計後，這裡會自動算出各店日均毛利、檻數與獎金。</span>
          <Link className="btn primary" href={`/import?month=${month}`}>前往匯入</Link>
        </div>
      )}

      {withData.length > 0 && (
        <>
          <section className="tiles">
            <div className="card tile">
              <span className="label">{sc.label}日均毛利</span>
              <span className="value num">{fmtInt(sumDaily)}<small>元</small></span>
              <Meter value={ratio(sumDaily, sumTarget)} good={sumDaily >= sumTarget} />
              <span className="meta">
                <span>目標 {fmtInt(sumTarget)}・達成 {fmtPct(ratio(sumDaily, sumTarget))}</span>
                {prevHas && <span>較上月 <Delta value={ratio(sumDaily - prevDaily, prevDaily)} /></span>}
              </span>
            </div>
            <div className="card tile">
              <span className="label">達標門市</span>
              <span className="value num">{hit}<small>／{tiered.length} 家</small></span>
              <div className="segbar">
                {tierCount.map(([t, n]) => <span key={t} title={TIER_NAMES[t]} style={{ flex: n, background: TIER_COLOR[t] }} />)}
              </div>
              <span className="meta">{tierCount.map(([t, n]) => <span key={t}>{TIER_NAMES[t]} {n}</span>)}</span>
            </div>
            <div className="card tile">
              <span className="label">總來客數</span>
              <span className="value num">{fmtInt(cust)}<small>人次</small></span>
              <span className="meta">
                {days ? <span>日均 {fmtInt(cust / days)}</span> : null}
                {prevCust > 0 && <span>較上月 <Delta value={ratio(cust - prevCust, prevCust)} /></span>}
              </span>
            </div>
            <div className="card tile">
              <span className="label">加購率</span>
              {addonStores.length ? (
                <>
                  <span className="value num">{((addonInv / addonCust) * 100).toFixed(2)}<small>%</small></span>
                  <span className="meta"><span>加購發票 {fmtInt(addonInv)} 張</span>{addonTarget != null && <span>目標 {fmtPct(addonTarget)}</span>}</span>
                  {addonTarget != null && <span className="meta"><span className="status"><OkIcon />{addonStores.length} 家中 {addonHit} 家達標</span></span>}
                </>
              ) : (
                <>
                  <span className="value pending">尚未匯入</span>
                  <span className="meta">需要 2B有加價購的銷售明細＋2B營業收入統計</span>
                </>
              )}
            </div>
          </section>

          {regionRows.length > 0 && (
            <section className="card">
              <div className="card-head"><h2>各區比較</h2><span className="muted small">上方選單可切換到單一區域</span></div>
              <div className="table-wrap">
                <table>
                  <thead><tr>
                    <th>區域</th><th className="r">門市</th><th className="r">已有業績</th><th className="r">日均目標合計</th><th className="r">實際日均合計</th>
                    <th>達成率</th><th className="r">達標門市</th>
                  </tr></thead>
                  <tbody>
                    {regionRows.map((x) => {
                      const a = x.has ? ratio(x.daily, x.target) : null;
                      return (
                        <tr key={x.r.id} className="zebra">
                          <td><b>{x.r.name}</b></td>
                          <td className="r num">{x.stores}</td>
                          <td className="r num">{x.has ? x.has : <span className="faint">尚未匯入</span>}</td>
                          <td className="r num">{x.has ? fmtInt(x.target) : "—"}</td>
                          <td className="r num"><b>{x.has ? fmtInt(x.daily) : "—"}</b></td>
                          <td style={{ minWidth: 120 }}>{a == null ? <span className="faint">—</span> : <><span className="num">{fmtPct(a)}</span><div style={{ marginTop: 4 }}><Meter value={a} good={a >= 1} /></div></>}</td>
                          <td className="r num">{x.tiered ? `${x.hit}／${x.tiered}` : "—"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="card">
            <div className="card-head">
              <h2>各店日均毛利 vs 目標</h2>
              <div className="legend">
                <span><i style={{ width: 12, height: 10, borderRadius: 3, background: "var(--primary)", display: "inline-block" }} />實際日均毛利</span>
                <span><i style={{ width: 2, height: 14, background: "var(--ink)", display: "inline-block" }} />日均目標（一檻）</span>
                <span><i style={{ width: 1, height: 10, background: "#B9B2A5", display: "inline-block" }} />二～五檻</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(64px, 92px) 1fr minmax(88px, 150px)", gap: "7px 14px", alignItems: "center" }}>
              {rows.map((s) => {
                const ok = (s.tier?.tier ?? 0) > 0;
                return (
                  <BulletRow key={s.id} s={s} ok={ok} x={x} />
                );
              })}
              <span />
              <div style={{ position: "relative", height: 16, borderTop: "1px solid #D6D0C4" }}>
                {Array.from({ length: scale / 5000 + 1 }, (_, i) => i * 5000).map((v) => (
                  <span key={v} className="faint num" style={{ position: "absolute", left: x(v), top: 2, transform: "translateX(-50%)", fontSize: 11.5 }}>
                    {v ? `${v / 1000}k` : 0}
                  </span>
                ))}
              </div>
              <span />
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <h2>門市明細</h2>
              <span className="muted small">點門市可進入單店檢視</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>門市</th><th className="r">日均目標</th><th className="r">實際日均</th><th>達成率</th><th>達標檻數</th>
                    <th className="r">距下一檻<small>月毛利</small></th><th className="r">較上月</th><th className="r">來客數</th>
                    <th className="r">KPI 加減</th><th className="r">加購率</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((s) => {
                    const p = prevBy.get(s.id);
                    const ok = (s.tier?.tier ?? 0) > 0;
                    return (
                      <tr key={s.id} className="zebra">
                        <td className="store-cell"><Link href={`/stores/${s.code}?month=${month}`} style={{ textDecoration: "none" }}><span>{s.code}</span><b>{s.name}</b>{s.is_franchise && <span className="tag gray" style={{ marginLeft: 6 }}>加盟</span>}</Link></td>
                        <td className="r num">{fmtInt(s.dailyTarget)}</td>
                        <td className="r num"><b>{fmtInt(s.dailyActual)}</b></td>
                        <td style={{ minWidth: 120 }}>
                          <span className="num">{fmtPct(s.achievement)}</span>
                          <div style={{ marginTop: 4 }}><Meter value={s.achievement} good={ok} /></div>
                        </td>
                        <td><TierTag tier={s.tier?.tier ?? null} bonus={s.tier?.bonus} /></td>
                        <td className="r num">{s.tier ? (s.tier.nextMonthlyGap == null ? <span className="faint small">已滿檻</span> : fmtInt(Math.round(s.tier.nextMonthlyGap))) : "—"}</td>
                        <td className="r num"><Delta value={p?.dailyActual && s.dailyActual != null ? ratio(s.dailyActual - p.dailyActual, p.dailyActual) : null} /></td>
                        <td className="r num">{fmtInt(s.customers)}</td>
                        <td className="r num">
                          <KpiAdj value={s.kpi?.adjust} applies={s.kpi_adjust} />
                          {s.kpi && !s.kpi.complete && <div className="faint" style={{ fontSize: 11.5 }}>KPI 未填完</div>}
                        </td>
                        <td className="r num">{s.addonRate != null ? <span className={s.addonTarget != null && s.addonRate < s.addonTarget ? "down" : ""}>{(s.addonRate * 100).toFixed(2)}%</span> : <span className="faint">—</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <div className="note">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot.webp" alt="" />
            <span>達標檻數依日均毛利：達到目標為一檻，每多 1,000 元升一檻。KPI 加減欄顯示「不適用」的門市不列入加減；加購率＝去重後加購發票數 ÷ 總來客數。</span>
          </div>
        </>
      )}
    </>
  );
}

function BulletRow({ s, ok, x }: { s: StoreFig; ok: boolean; x: (v: number) => string }) {
  return (
    <>
      <Link href={`/stores/${s.code}`} className="store-cell" style={{ textDecoration: "none", fontSize: 14 }}>
        <span>{s.code}</span>{s.name}
      </Link>
      <div style={{ position: "relative", height: 22 }}>
        {s.dailyTarget != null && [1, 2, 3, 4].map((k) => (
          <i key={k} style={{ position: "absolute", top: 6, left: x(s.dailyTarget! + k * 1000), width: 1, height: 10, background: "#B9B2A5" }} />
        ))}
        {s.dailyActual != null && (
          <div style={{ position: "absolute", left: 0, top: 4, height: 14, width: x(Math.max(0, s.dailyActual)), borderRadius: "0 4px 4px 0", background: ok ? "var(--primary)" : "#8FA2AD" }} />
        )}
        {s.dailyTarget != null && <i style={{ position: "absolute", top: 0, left: `calc(${x(s.dailyTarget)} - 1px)`, width: 2, height: 22, borderRadius: 1, background: "var(--ink)" }} />}
      </div>
      <div className="num nowrap" style={{ fontSize: 13.5 }}>
        <b>{fmtInt(s.dailyActual)}</b> <span className="muted">・{fmtPct(s.achievement)}</span>{" "}
        {s.tier && <span style={{ verticalAlign: -3 }}>{ok ? <OkIcon /> : <BadIcon />}</span>}
      </div>
    </>
  );
}
