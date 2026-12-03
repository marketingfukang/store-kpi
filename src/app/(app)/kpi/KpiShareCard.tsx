// KPI 追蹤圖（10 日／20 日／月底），下載成圖片傳給門市。純顯示元件，伺服器端渲染。
// 樣式跟門市獎金報表同一套（ReportCard）。
import type { KpiItem } from "@/lib/data";
import { fmtInt } from "@/lib/format";
import { CARRY_TARGET, TIER_NAMES, kpiAdjust, type Rules } from "@/lib/rules";
import type { GridStore, Mode } from "./KpiGrid";

export type ShareStore = GridStore & { tier: number | null; tierBonus: number | null };
type Point = Exclude<Mode, "target">;

export const POINT_LABEL: Record<Point, string> = { a10: "10 日", a20: "20 日", a_end: "月底" };

const C = {
  primary: "#536B78", ink: "#35434A", ink2: "#6B7780", line: "#E7E2D8", grid: "#EEEAE2", soft: "#F8F6F1",
  good: "#3F7452", bad: "#A24A3F", goodWash: "#E6F0E8", badWash: "#F6E5E1", track: "#ECE8E0", headAlt: "#4A5A62",
};
const FONT = '"PingFang TC","Microsoft JhengHei","Noto Sans CJK TC","Noto Sans TC","WenQuanYi Zen Hei",system-ui,sans-serif';
// 未達標、一～五檻：底色／字色（檻數越高越深）
const TIER_STYLE: [string, string][] = [
  [C.badWash, C.bad], ["#EEF3EC", C.good], ["#DCEADF", C.good], ["#C3DCC9", "#2E5A3D"], ["#7FAE8C", "#fff"], [C.good, "#fff"],
];

function Ok() {
  return <svg width="14" height="14" viewBox="0 0 16 16" style={{ flex: "none" }}><circle cx="8" cy="8" r="8" fill="#4E8A63" /><path d="M4.6 8.2l2.2 2.2 4.6-4.7" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function No() {
  return <svg width="14" height="14" viewBox="0 0 16 16" style={{ flex: "none" }}><circle cx="8" cy="8" r="8" fill="#B5574B" /><path d="M5.3 5.3l5.4 5.4M10.7 5.3l-5.4 5.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}

const pctText = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.round(Math.abs(v) * 100)}%`;

export function KpiShareCard({ id, month, mode, items, stores, rules, label, asOfDay, generated, audience = "manager" }: {
  id: string; month: string; mode: Point; items: KpiItem[]; stores: ShareStore[]; rules: Rules; label: string;
  /** manager＝傳給主管（完整）；store＝傳給門市（不顯示毛利目標、達成檻數） */
  audience?: "manager" | "store";
  asOfDay: number | null; generated: string;
}) {
  const m = Number(month.slice(5));
  const mid = mode !== "a_end";
  const forStore = audience === "store";
  const adjustOn = month >= (rules.kpi_adjust_from || "0000-00");
  // 這一區有沒有門市適用 KPI 加減：沒有就不顯示 KPI 加減欄、也不分組
  const anyAdjust = adjustOn && stores.some((s) => s.kpiAdjust);
  // 計入 KPI 加減的排前面，參考指標排後面
  const counted = anyAdjust ? items.filter((i) => i.counts_for_adjust) : [];
  const others = anyAdjust ? items.filter((i) => !i.counts_for_adjust) : items;
  const cols = [...counted, ...others];

  const fmt = (v: number | null | undefined, pct: boolean) => v == null ? "—" : pct ? `${(v * 100).toFixed(1)}%` : fmtInt(v);
  const actualOf = (s: ShareStore, i: KpiItem) =>
    (i.auto === "addon_rate" ? s.addonByPoint[mode] : undefined) ?? s.entries[i.id]?.[mode] ?? null;
  const judge = (s: ShareStore, i: KpiItem): boolean | null => {
    const e = s.entries[i.id], a = actualOf(s, i);
    if (a == null) return null;
    if (e?.target_met) return true;
    return e?.target == null ? null : a >= e.target;
  };

  const rows = stores.map((s) => {
    const adj = anyAdjust ? kpiAdjust(counted.map((i) => ({
      name: i.name, target: s.entries[i.id]?.target ?? null, targetMet: !!s.entries[i.id]?.target_met, actual: actualOf(s, i),
    })), s.kpiAdjust, rules) : null;
    const ratio = s.dailyActual != null && s.dailyTarget ? s.dailyActual / s.dailyTarget : null;
    return { s, adj, ratio };
  });

  // 上方重點數字
  const withTier = rows.filter((r) => r.s.tier != null);
  const reached = withTier.filter((r) => r.s.tier! > 0);
  const missed = withTier.filter((r) => r.s.tier === 0).map((r) => r.s.name);
  const tierSum = reached.reduce((a, r) => a + (r.s.tierBonus ?? 0), 0);
  const adjRows = rows.filter((r) => r.adj);
  const plus = adjRows.filter((r) => r.adj!.adjust > 0).length, minus = adjRows.filter((r) => r.adj!.adjust < 0).length;
  const best = [...withTier].sort((a, b) => (b.s.tier! - a.s.tier!) || ((b.ratio ?? 0) - (a.ratio ?? 0)))[0];
  // 傳給門市版：KPI 達標數
  const judged = rows.flatMap((r) => cols.map((i) => judge(r.s, i))).filter((x) => x != null);
  const metAll = judged.filter(Boolean).length;
  const metBy = rows.map((r) => ({ s: r.s, n: cols.filter((i) => judge(r.s, i) === true).length })).sort((a, b) => b.n - a.n);
  const fixedCols = 2 + (forStore ? 0 : 1) + (anyAdjust ? 1 : 0);

  const cell: React.CSSProperties = { borderBottom: `1px solid ${C.grid}`, padding: "8px 6px", textAlign: "center", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };
  const th: React.CSSProperties = { background: C.ink, color: "#fff", fontWeight: 500, fontSize: 13, padding: "8px 6px", whiteSpace: "nowrap", textAlign: "center" };
  const small: React.CSSProperties = { display: "block", fontSize: 11, opacity: 0.75, fontWeight: 400 };
  const faint: React.CSSProperties = { fontSize: 11.5, color: C.ink2 };

  const Tile = ({ label, value, sub, color }: { label: string; value: React.ReactNode; sub: string; color?: string }) => (
    <div style={{ padding: "12px 20px", borderRight: `1px solid ${C.grid}` }}>
      <div style={{ fontSize: 12.5, color: C.ink2 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: color ?? C.ink, fontVariantNumeric: "tabular-nums" }}>{value}</div>
      <div style={{ fontSize: 12.5, color: C.ink2 }}>{sub}</div>
    </div>
  );
  const unit = (t: string) => <small style={{ fontSize: 15, color: C.ink2, fontWeight: 500 }}>{t}</small>;

  return (
    <div id={id} style={{ width: "max-content", minWidth: 1400, background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${C.line}`, fontFamily: FONT, color: C.ink, fontSize: 15, lineHeight: 1.45 }}>
      {/* 抬頭 */}
      <div style={{ background: C.primary, color: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot.webp" alt="" width={54} height={54} style={{ borderRadius: "50%", background: "#F4F1EA", padding: 3 }} />
        <div>
          <div style={{ fontSize: 13, opacity: 0.85 }}>富康活力藥局・{label}門市 KPI 追蹤</div>
          <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap" }}>
            {month.slice(0, 4)} 年 {m} 月 KPI 進度
            <span style={{ display: "inline-flex", marginLeft: 12, background: "rgba(255,255,255,.14)", borderRadius: 20, padding: 3, verticalAlign: 4 }}>
              {(Object.keys(POINT_LABEL) as Point[]).map((p) => (
                <span key={p} style={p === mode
                  ? { fontSize: 13.5, fontWeight: 700, padding: "2px 12px", borderRadius: 16, background: "#fff", color: C.primary }
                  : { fontSize: 13.5, fontWeight: 500, padding: "2px 12px", borderRadius: 16, opacity: 0.75 }}>{POINT_LABEL[p]}</span>
              ))}
            </span>
          </div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 13.5, whiteSpace: "nowrap" }}>
          毛利資料截至 {m}/{asOfDay ?? "—"}<br />
          <b style={{ display: "inline-block", marginTop: 4, background: "rgba(255,255,255,.16)", padding: "2px 10px", borderRadius: 10 }}>產生於 {generated}</b>
        </div>
      </div>

      {/* 重點數字 */}
      <div style={{ display: "grid", gridAutoFlow: "column", gridAutoColumns: "1fr", borderBottom: `1px solid ${C.line}` }}>
        {forStore ? <>
          <Tile label="KPI 達標" value={<>{metAll}{unit(`／${judged.length} 項`)}</>} sub={judged.length ? `整體達標率 ${Math.round(metAll / judged.length * 100)}%` : "尚未填寫"} color={C.good} />
          <Tile label="KPI 達標最多的門市" value={metBy[0]?.n ? metBy.filter((x) => x.n === metBy[0].n).map((x) => x.s.name).join("、") : "—"} sub={metBy[0]?.n ? `達標 ${metBy[0].n} 項，大家一起加油！` : ""} />
        </> : <>
          <Tile label="達到檻數的門市" value={<>{reached.length}{unit(`／${withTier.length} 店`)}</>} sub={missed.length ? `未達標：${missed.join("、")}` : "全部門市都達標 🎉"} />
          <Tile label="檻別獎金合計" value={fmtInt(tierSum)} sub={`${withTier.length} 店加總（未含 KPI 加減）`} />
        </>}
        {anyAdjust && <Tile label={`KPI 加減${mid ? "（目前預估）" : ""}`} value={adjRows.length ? <><span style={{ color: C.good }}>+{plus}</span>{unit(" 店 ／ ")}<span style={{ color: C.bad }}>−{minus}</span>{unit(" 店")}</> : "—"}
          sub={adjRows.length ? `加分 ${plus} 店、扣分 ${minus} 店、持平 ${adjRows.length - plus - minus} 店` : "本月不適用"} />}
        {!forStore && <Tile label="目前表現最佳" value={best ? best.s.name : "—"}
          sub={best && best.s.tier ? `${TIER_NAMES[best.s.tier]}・日均超出目標 ${fmtInt((best.s.dailyActual ?? 0) - (best.s.dailyTarget ?? 0))}` : ""} />}
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th rowSpan={2} style={{ ...th, textAlign: "left", paddingLeft: 22 }}>門市</th>
            <th rowSpan={2} style={th}>日均毛利<small style={small}>{forStore ? "實際" : "實際／目標"}</small></th>
            {!forStore && <th rowSpan={2} style={th}>達成檻數</th>}
            {anyAdjust && <th rowSpan={2} style={th}>KPI 加減<small style={small}>{mid ? "目前預估" : "每項 ±" + Math.round(rules.kpi_step * 100) + "%"}</small></th>}
            {counted.length > 0 && <th colSpan={counted.length} style={{ ...th, background: C.headAlt, fontSize: 12, padding: "5px 6px", borderLeft: "2px solid #fff" }}>計入 KPI 加減（每項達標 +{Math.round(rules.kpi_step * 100)}%、未達 −{Math.round(rules.kpi_step * 100)}%）</th>}
            {others.length > 0 && <th colSpan={others.length} style={{ ...th, background: anyAdjust ? "#7A868D" : C.headAlt, fontSize: 12, padding: "5px 6px", borderLeft: "2px solid #fff" }}>{anyAdjust ? "參考指標（不計入加減）" : "各項 KPI"}</th>}
          </tr>
          <tr>
            {cols.map((i, n) => (
              <th key={i.id} style={{ ...th, background: !anyAdjust || i.counts_for_adjust ? C.headAlt : "#7A868D", borderLeft: n === 0 || n === counted.length ? "2px solid #fff" : undefined }}>
                {i.name.replace("固元素", "").replace("總數", "").replace("總人數", "人數").replace(/（.+）/, "")}
                <small style={small}>{i.unit}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ s, adj, ratio }, idx) => {
            const zebra = idx % 2 ? "#FBFAF7" : "#fff";
            const [tbg, tfg] = s.tier == null ? ["transparent", C.ink2] : TIER_STYLE[s.tier];
            const up = ratio != null && ratio >= 1;
            return (
              <tr key={s.id} style={{ background: zebra }}>
                <td style={{ ...cell, textAlign: "left", paddingLeft: 22 }}>
                  <span style={{ fontSize: 12, color: C.ink2, marginRight: 6 }}>{s.code}</span><b style={{ fontSize: 16 }}>{s.name}</b>
                </td>
                <td style={{ ...cell, width: 150, textAlign: "left", padding: "8px 14px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <b style={{ fontSize: 17 }}>{fmtInt(s.dailyActual)}</b>
                    {ratio != null && !forStore && <span style={{ fontSize: 13, fontWeight: 700, color: up ? C.good : C.bad }}>{Math.round(ratio * 100)}%</span>}
                  </div>
                  {ratio != null && (
                    <div style={{ position: "relative", height: 7, borderRadius: 4, background: C.track, margin: "4px 0 2px" }}>
                      <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 4, width: `${Math.min(ratio, 1.25) / 1.25 * 100}%`, background: up ? C.good : C.bad }} />
                      <em style={{ position: "absolute", top: -3, left: "80%", width: 2, height: 13, background: C.ink, borderRadius: 1 }} />
                    </div>
                  )}
                  {!forStore && <div style={faint}>目標 {fmtInt(s.dailyTarget)}/日</div>}
                </td>
                {!forStore && <td style={{ ...cell, width: 96 }}>
                  <span style={{ display: "inline-block", fontWeight: 700, fontSize: 14, padding: "3px 12px", borderRadius: 12, background: tbg, color: tfg }}>
                    {s.tier == null ? "—" : TIER_NAMES[s.tier]}
                  </span>
                  <div style={{ fontSize: 12, marginTop: 2, color: s.tier === 0 ? C.bad : C.ink2 }}>
                    {s.tier ? `${fmtInt(s.tierBonus)}元` : s.tier === 0 && s.dailyTarget != null && s.dailyActual != null ? `差 ${fmtInt(s.dailyTarget - s.dailyActual)}/日` : ""}
                  </div>
                </td>}
                {anyAdjust && <td style={{ ...cell, width: 96 }}>
                  {adj ? <>
                    <b style={{ fontSize: 17, color: adj.adjust > 0 ? C.good : adj.adjust < 0 ? C.bad : C.ink }}>{pctText(adj.adjust)}</b>
                    <div style={faint}>達標 {adj.met.length}・未達 {adj.missed.length}{adj.pending.length ? `・未填 ${adj.pending.length}` : ""}</div>
                  </> : <span style={{ fontSize: 13, color: C.ink2 }}>不適用</span>}
                </td>}
                {cols.map((i, n) => {
                  const e = s.entries[i.id];
                  const ok = judge(s, i);
                  const a = actualOf(s, i);
                  return (
                    <td key={i.id} style={{ ...cell, minWidth: 84, background: ok == null ? undefined : ok ? C.goodWash : C.badWash, borderLeft: n === counted.length && n > 0 ? `2px solid ${C.line}` : "1px solid #fff" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, fontSize: 16, fontWeight: 700, color: ok === false ? C.bad : a == null ? C.ink2 : C.ink }}>
                        {ok === true && <Ok />}{ok === false && <No />}<span>{fmt(a, i.is_percent)}</span>
                      </div>
                      <div style={faint}>目標 {e?.target_met ? "已達標" : e?.target == null ? "未設" : fmt(e.target, i.is_percent)}</div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={fixedCols} style={{ ...cell, textAlign: "left", paddingLeft: 22, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none", background: C.soft }}><b>各項達標店數</b></td>
            {cols.map((i) => {
              const js = rows.map((r) => judge(r.s, i)).filter((x) => x != null);
              return (
                <td key={i.id} style={{ ...cell, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none", background: C.soft, fontSize: 13, color: C.ink2 }}>
                  <b style={{ fontSize: 15, color: C.ink }}>{js.filter(Boolean).length}</b>／{js.length} 店
                </td>
              );
            })}
          </tr>
        </tfoot>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "10px 24px 14px", fontSize: 12, color: C.ink2, background: C.soft }}>
        <span style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, marginRight: 4, verticalAlign: -1, background: C.goodWash, border: "1px solid #CFE0D3" }} />已達目標</span>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, marginRight: 4, verticalAlign: -1, background: C.badWash, border: "1px solid #EBCFC8" }} />未達目標</span>
          <span>「—」＝尚未填寫</span>
          <span>{mid ? `月中以整月目標比較${anyAdjust ? "，KPI 加減為目前預估" : ""}・` : ""}進度條黑線＝目標・Google評論、社群人數目標＝上月底 +{CARRY_TARGET.step}，上月底 ≥{CARRY_TARGET.metAt} 直接算已達標</span>
        </span>
        <span>富康活力藥局 {label}</span>
      </div>
    </div>
  );
}
