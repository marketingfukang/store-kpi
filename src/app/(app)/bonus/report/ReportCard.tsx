// 門市報表卡（下載成圖片傳給門市）。純顯示元件，伺服器端渲染。
import type { PersonFig, StoreFig } from "@/lib/data";
import { fmtInt } from "@/lib/format";
import { TIER_NAMES, type Rules } from "@/lib/rules";

export type ReportKpi = { name: string; target: number | null; targetMet: boolean; actual: number | null; pct: boolean; counts: boolean };

const C = {
  primary: "#536B78", ink: "#35434A", ink2: "#6B7780", line: "#E7E2D8", grid: "#EEEAE2", soft: "#F8F6F1",
  good: "#3F7452", bad: "#A24A3F", accentWash: "#F3E6DF", warnWash: "#FBF1DC", track: "#ECE8E0",
};
const FONT = '"PingFang TC","Microsoft JhengHei","Noto Sans CJK TC","Noto Sans TC","WenQuanYi Zen Hei",system-ui,sans-serif';
const LV = ["零階 0%", "一階 1/3", "二階 2/3", "三階 全額"];

function Ok() {
  return <svg width="15" height="15" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#4E8A63" /><path d="M4.6 8.2l2.2 2.2 4.6-4.7" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function No() {
  return <svg width="15" height="15" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#B5574B" /><path d="M5.3 5.3l5.4 5.4M10.7 5.3l-5.4 5.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}
function Skip() {
  return <svg width="15" height="15" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="none" stroke="#B9B2A5" strokeWidth="1.5" /><path d="M5 8h6" stroke="#B9B2A5" strokeWidth="1.5" strokeLinecap="round" /></svg>;
}

export function ReportCard({ id, month, store, staff, kpis, items, rules, payDate, draft, generated }: {
  id: string; month: string; store: StoreFig; staff: PersonFig[]; kpis: ReportKpi[];
  items: { id: number; label: string }[]; rules: Rules; payDate: string; draft: string[]; generated: string;
}) {
  const m = Number(month.slice(5));
  const t = store.tier;
  // 別間店的人（依人力表所屬門市）：不給這間店的人看他的毛利
  const outsider = (p: PersonFig) => !!p.homeStoreId && p.homeStoreId !== store.id;
  const team = staff.reduce((a, p) => a + p.teamBonus, 0);
  const total = staff.reduce((a, p) => a + p.total, 0);
  const asOf = store.days;
  const th: React.CSSProperties = { fontWeight: 500, fontSize: 12.5, color: "#fff", background: C.ink, padding: "9px 8px", textAlign: "right", whiteSpace: "nowrap" };
  const td: React.CSSProperties = { padding: "9px 8px", borderBottom: `1px solid ${C.grid}`, textAlign: "right", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };

  // 檻數階梯
  const lo = (store.dailyTarget ?? 0) - 1000, hi = (store.dailyTarget ?? 0) + rules.tier_step * rules.tier_bonuses.length + 1000;
  const X = (v: number) => `${Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100))}%`;
  const counted = kpis.filter((k) => k.counts);
  const fmtK = (k: ReportKpi, v: number | null) => v == null ? "—" : k.pct ? `${+(v * 100).toFixed(2)}%` : fmtInt(v);

  let message = "";
  if (t) {
    if (t.tier >= rules.tier_bonuses.length) message = `🎉 已達第${TIER_NAMES[t.tier].slice(0, 1)}檻（滿檻），日均毛利超出目標 ${fmtInt(store.dailyActual! - store.dailyTarget!)} 元，團隊表現很棒，繼續保持！`;
    else if (t.tier > 0) message = `👍 已達${TIER_NAMES[t.tier]}，再多 ${fmtInt(Math.round(t.nextMonthlyGap!))} 元月毛利（日均 ${fmtInt(t.nextDailyNeeded)}）就能升到${TIER_NAMES[t.tier + 1]}，加油！`;
    else message = `💪 距離第一檻還差 ${fmtInt(Math.round(t.nextMonthlyGap!))} 元月毛利（日均需達 ${fmtInt(store.dailyTarget)}），一起努力！`;
  }

  return (
    <div id={id} style={{ width: 1180, background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${C.line}`, fontFamily: FONT, color: C.ink, fontSize: 15, lineHeight: 1.5 }}>
      <div style={{ background: C.primary, color: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot.webp" alt="" width={54} height={54} style={{ borderRadius: "50%", background: "#F4F1EA", padding: 3 }} />
        <div>
          <div style={{ fontSize: 13, opacity: 0.85 }}>富康活力藥局・門市毛利與獎金進度</div>
          <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap" }}>
            {store.code} {store.name}
            <span style={{ fontWeight: 500, fontSize: 17, opacity: 0.9, marginLeft: 8 }}>{month.slice(0, 4)} 年 {m} 月業績獎金</span>
            {draft.length > 0 && (
              <span style={{ marginLeft: 10, fontSize: 12.5, background: C.warnWash, color: C.ink, padding: "2px 10px", borderRadius: 10, verticalAlign: 3 }}>⚠ 草稿：{draft.join("、")}尚未加入</span>
            )}
          </div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 13.5, whiteSpace: "nowrap", flex: "none" }}>
          業績期間 {m}/1–{m}/{asOf ?? "—"}<br />
          <b style={{ display: "inline-block", marginTop: 4, fontSize: 14, background: "rgba(255,255,255,.16)", padding: "2px 10px", borderRadius: 10 }}>{payDate} 發放</b>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", borderBottom: `1px solid ${C.line}` }}>
        {[
          ["目前店毛利", fmtInt(store.gp)],
          ["日均店毛利", fmtInt(store.dailyActual)],
          ["本月目標", store.dailyTarget != null ? `${fmtInt(store.dailyTarget)}/日` : "—"],
          ["達成檻數", t ? TIER_NAMES[t.tier] : "—", t && t.tier > 0 ? C.good : t ? C.bad : undefined],
          ["檻別獎金", fmtInt(t?.bonus)],
          ["KPI 加減", !store.kpi_adjust ? "不適用" : store.kpi ? `${store.kpi.adjust > 0 ? "+" : store.kpi.adjust < 0 ? "−" : ""}${Math.round(Math.abs(store.kpi.adjust) * 100)}%` : "—", store.kpi && store.kpi.adjust > 0 ? C.good : store.kpi && store.kpi.adjust < 0 ? C.bad : undefined],
          ["KPI 後基數", fmtInt(store.base)],
          ["總來客數", fmtInt(store.customers)],
          ["日均來客數", store.dailyCustomers != null ? store.dailyCustomers.toFixed(1) : "—"],
          ["距下一檻", t ? (t.nextMonthlyGap == null ? "已滿檻" : fmtInt(Math.round(t.nextMonthlyGap))) : "—"],
        ].map(([label, value, color], i) => (
          <div key={i} style={{ padding: "12px 6px", textAlign: "center", borderRight: i < 9 ? `1px solid ${C.grid}` : "none" }}>
            <div style={{ fontSize: 12, color: C.ink2 }}>{label}</div>
            <div style={{ fontSize: String(value).length > 7 ? 17 : 20, fontWeight: 700, marginTop: 2, color: color as string | undefined, fontVariantNumeric: "tabular-nums" }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ padding: "14px 24px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>日均毛利檻數進度</div>
          {store.dailyTarget != null && store.dailyActual != null ? (
            <div style={{ position: "relative", height: 56, margin: "0 18px" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 16, height: 12, borderRadius: 6, background: C.track }} />
              <div style={{ position: "absolute", left: 0, top: 16, height: 12, borderRadius: 6, background: C.primary, width: X(store.dailyActual) }} />
              {rules.tier_bonuses.map((b, i) => {
                const v = store.dailyTarget! + i * rules.tier_step;
                return (
                  <div key={i}>
                    <i style={{ position: "absolute", top: 11, left: `calc(${X(v)} - 1px)`, width: 2, height: 22, background: C.ink, borderRadius: 1 }} />
                    <div style={{ position: "absolute", top: 36, left: X(v), transform: "translateX(-50%)", fontSize: 11.5, color: C.ink2, textAlign: "center", lineHeight: 1.25, whiteSpace: "nowrap" }}>
                      <b style={{ color: C.ink }}>{TIER_NAMES[i + 1]}</b> {fmtInt(v)}<br />${fmtInt(b)}
                    </div>
                  </div>
                );
              })}
              <div style={{ position: "absolute", top: -6, left: X(store.dailyActual), transform: "translateX(-50%)", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>▼ {fmtInt(store.dailyActual)}</div>
            </div>
          ) : <div style={{ color: C.ink2, fontSize: 13 }}>尚無資料</div>}
          {message && <div style={{ marginTop: 10, fontSize: 14, background: C.accentWash, borderRadius: 10, padding: "8px 12px" }}>{message}</div>}
        </div>
        <div style={{ padding: "14px 24px", borderLeft: `1px solid ${C.grid}` }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>KPI 達成{store.kpi_adjust ? `（每項 ±${Math.round(rules.kpi_step * 100)}%）` : "（本店不適用 KPI 加減）"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 14px", fontSize: 13.5 }}>
            {counted.map((k) => {
              const skip = !k.targetMet && k.target == null;
              const pass = k.targetMet || (k.target != null && k.actual != null && k.actual >= k.target);
              const pend = !skip && !k.targetMet && k.actual == null;
              return (
                <div key={k.name} style={{ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", color: skip ? "#A39C90" : undefined }}>
                  {skip ? <Skip /> : pend ? <Skip /> : pass ? <Ok /> : <No />}
                  {k.name.replace("固元素", "")}
                  <span style={{ marginLeft: "auto", color: C.ink2, fontSize: 13, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                    {skip ? "本月無目標" : pend ? "未填" : `${fmtK(k, k.actual)}／${k.targetMet ? "已達標" : fmtK(k, k.target)}`}
                  </span>
                </div>
              );
            })}
          </div>
          {store.kpi && (
            <div style={{ marginTop: 8, fontSize: 13.5 }}>
              達標 {store.kpi.met.length} 項 +{store.kpi.met.length * rules.kpi_step * 100}%、未達 {store.kpi.missed.length} 項 −{store.kpi.missed.length * rules.kpi_step * 100}% →{" "}
              <b style={{ color: store.kpi.adjust >= 0 ? C.good : C.bad }}>KPI 加減 {store.kpi.adjust > 0 ? "+" : store.kpi.adjust < 0 ? "−" : ""}{Math.round(Math.abs(store.kpi.adjust) * 100)}%</b>
            </div>
          )}
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead><tr>
          <th style={{ ...th, textAlign: "left", paddingLeft: 24 }}>員編</th>
          <th style={{ ...th, textAlign: "left" }}>姓名</th>
          <th style={th}>跨店總毛利</th><th style={th}>個人目標</th><th style={th}>達成率</th><th style={th}>計獎率</th>
          <th style={th}>考核</th><th style={th}>團體獎金</th>
          {items.map((it) => <th key={it.id} style={{ ...th, background: "#4A5A62" }}>{it.label}</th>)}
          <th style={{ ...th, paddingRight: 24 }}>獎金總額</th>
        </tr></thead>
        <tbody>
          {staff.map((p, i) => (
            <tr key={p.id} style={{ background: i % 2 ? "#FBFAF7" : "#fff" }}>
              <td style={{ ...td, textAlign: "left", paddingLeft: 24 }}>{p.code}</td>
              <td style={{ ...td, textAlign: "left" }}><b>{p.name}</b>{!p.eligible && <span style={{ fontSize: 11.5, marginLeft: 6, padding: "0 6px", borderRadius: 8, background: C.accentWash }}>{outsider(p) ? `${p.homeStore}支援` : p.leftOn ? `${Number(p.leftOn.slice(5, 7))}/${Number(p.leftOn.slice(8, 10))} 離職` : /PT/i.test(p.code) || /兼職/.test(p.title ?? "") ? "PT" : "不計獎"}</span>}</td>
              <td style={td}>{p.hasPos && !outsider(p) ? fmtInt(p.crossGp) : "—"}</td>
              <td style={td}>{p.target ? fmtInt(p.target) : "—"}</td>
              <td style={{ ...td, color: p.achievement == null ? undefined : p.achievement >= 1 ? C.good : C.bad, fontWeight: 600 }}>{p.achievement == null ? "—" : `${(p.achievement * 100).toFixed(1)}%`}</td>
              <td style={td}>{p.rate == null || !p.eligible ? "—" : `${(p.rate * 100).toFixed(1)}%`}</td>
              <td style={td}>{p.eligible ? LV[p.level] : "—"}</td>
              <td style={td}>{p.eligible ? fmtInt(p.teamBonus) : "—"}</td>
              {items.map((it) => <td key={it.id} style={{ ...td, color: p.extras[it.id] ? undefined : "#A39C90" }}>{p.extras[it.id] ? fmtInt(p.extras[it.id]) : draft.includes(it.label) ? "—" : "0"}</td>)}
              <td style={{ ...td, paddingRight: 24, fontWeight: 700 }}>{fmtInt(p.total)}</td>
            </tr>
          ))}
          {staff.length === 0 && <tr><td colSpan={9 + items.length} style={{ ...td, textAlign: "center", color: C.ink2 }}>名冊裡沒有本店人員</td></tr>}
        </tbody>
        <tfoot><tr>
          <td colSpan={7} style={{ ...td, textAlign: "left", paddingLeft: 24, fontWeight: 700, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>全店合計（{staff.length} 人）</td>
          <td style={{ ...td, fontWeight: 700, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>{fmtInt(team)}</td>
          {items.map((it) => {
            const s = staff.reduce((a, p) => a + (p.extras[it.id] ?? 0), 0);
            return <td key={it.id} style={{ ...td, fontWeight: 700, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>{draft.includes(it.label) && !s ? "待提供" : fmtInt(s)}</td>;
          })}
          <td style={{ ...td, fontWeight: 700, fontSize: 18, paddingRight: 24, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>{fmtInt(total)}</td>
        </tr></tfoot>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "10px 24px 14px", fontSize: 12, color: C.ink2, background: C.soft }}>
        <span>團體獎金＝KPI 後基數 × 計獎率（上限 {Math.round(rules.rate_cap * 100)}%）× 考核比例（一階 1/3、二階 2/3、三階全額）；其他獎金不打折。跨店總毛利包含支援其他門市。</span>
        <span style={{ whiteSpace: "nowrap" }}>產生於 {generated}</span>
      </div>
    </div>
  );
}

/** 第 13 張：沒有本店的人（督導、支援、離職），不領團體獎金，只列其他獎金 */
export function NoStoreCard({ id, month, staff, items, payDate, draft, generated }: {
  id: string; month: string; staff: PersonFig[];
  items: { id: number; label: string }[]; payDate: string; draft: string[]; generated: string;
}) {
  const m = Number(month.slice(5));
  const total = staff.reduce((a, p) => a + p.total, 0);
  const th: React.CSSProperties = { fontWeight: 500, fontSize: 12.5, color: "#fff", background: C.ink, padding: "9px 8px", textAlign: "right", whiteSpace: "nowrap" };
  const td: React.CSSProperties = { padding: "9px 8px", borderBottom: `1px solid ${C.grid}`, textAlign: "right", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };
  const role = (p: PersonFig) => p.leftOn ? `${Number(p.leftOn.slice(5, 7))}/${Number(p.leftOn.slice(8, 10))} 離職` : p.title ?? "—";

  return (
    <div id={id} style={{ width: 1180, background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${C.line}`, fontFamily: FONT, color: C.ink, fontSize: 15, lineHeight: 1.5 }}>
      <div style={{ background: C.primary, color: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot.webp" alt="" width={54} height={54} style={{ borderRadius: "50%", background: "#F4F1EA", padding: 3 }} />
        <div>
          <div style={{ fontSize: 13, opacity: 0.85 }}>富康活力藥局・可能是督導、支援人員、離職人員</div>
          <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap" }}>
            沒有本店，不領團體獎金
            <span style={{ fontWeight: 500, fontSize: 17, opacity: 0.9, marginLeft: 8 }}>{month.slice(0, 4)} 年 {m} 月業績獎金</span>
            {draft.length > 0 && (
              <span style={{ marginLeft: 10, fontSize: 12.5, background: C.warnWash, color: C.ink, padding: "2px 10px", borderRadius: 10, verticalAlign: 3 }}>⚠ 草稿：{draft.join("、")}尚未加入</span>
            )}
          </div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 13.5, whiteSpace: "nowrap", flex: "none" }}>
          共 {staff.length} 人<br />
          <b style={{ display: "inline-block", marginTop: 4, fontSize: 14, background: "rgba(255,255,255,.16)", padding: "2px 10px", borderRadius: 10 }}>{payDate} 發放</b>
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead><tr>
          <th style={{ ...th, textAlign: "left", paddingLeft: 24 }}>員編</th>
          <th style={{ ...th, textAlign: "left" }}>姓名</th>
          <th style={{ ...th, textAlign: "left" }}>身分</th>
          <th style={th}>跨店總毛利</th>
          {items.map((it) => <th key={it.id} style={{ ...th, background: "#4A5A62" }}>{it.label}</th>)}
          <th style={{ ...th, paddingRight: 24 }}>獎金總額</th>
        </tr></thead>
        <tbody>
          {staff.map((p, i) => (
            <tr key={p.id} style={{ background: i % 2 ? "#FBFAF7" : "#fff" }}>
              <td style={{ ...td, textAlign: "left", paddingLeft: 24 }}>{p.code}</td>
              <td style={{ ...td, textAlign: "left" }}><b>{p.name}</b></td>
              <td style={{ ...td, textAlign: "left", color: p.leftOn ? C.bad : undefined }}>{role(p)}</td>
              <td style={td}>{p.hasPos ? fmtInt(p.crossGp) : "—"}</td>
              {items.map((it) => <td key={it.id} style={{ ...td, color: p.extras[it.id] ? undefined : "#A39C90" }}>{p.extras[it.id] ? fmtInt(p.extras[it.id]) : draft.includes(it.label) ? "—" : "0"}</td>)}
              <td style={{ ...td, paddingRight: 24, fontWeight: 700 }}>{fmtInt(p.total)}</td>
            </tr>
          ))}
          {staff.length === 0 && <tr><td colSpan={5 + items.length} style={{ ...td, textAlign: "center", color: C.ink2 }}>本月沒有這類人員</td></tr>}
        </tbody>
        <tfoot><tr>
          <td colSpan={4} style={{ ...td, textAlign: "left", paddingLeft: 24, fontWeight: 700, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>合計（{staff.length} 人）</td>
          {items.map((it) => {
            const s = staff.reduce((a, p) => a + (p.extras[it.id] ?? 0), 0);
            return <td key={it.id} style={{ ...td, fontWeight: 700, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>{draft.includes(it.label) && !s ? "待提供" : fmtInt(s)}</td>;
          })}
          <td style={{ ...td, fontWeight: 700, fontSize: 18, paddingRight: 24, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none" }}>{fmtInt(total)}</td>
        </tr></tfoot>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "10px 24px 14px", fontSize: 12, color: C.ink2, background: C.soft }}>
        <span>沒有本店的人不領團體獎金；美妝、單品、團購等其他獎金照發。跨店總毛利包含支援各門市。</span>
        <span style={{ whiteSpace: "nowrap" }}>產生於 {generated}</span>
      </div>
    </div>
  );
}
