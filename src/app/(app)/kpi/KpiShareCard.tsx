// KPI 追蹤圖（10 日／20 日／月底），下載成圖片傳給門市。純顯示元件，伺服器端渲染。
import type { KpiItem } from "@/lib/data";
import { fmtInt } from "@/lib/format";
import { TIER_NAMES } from "@/lib/rules";
import type { GridStore, Mode } from "./KpiGrid";

export type ShareStore = GridStore & { tier: number | null; tierBonus: number | null };

export const POINT_LABEL: Record<Exclude<Mode, "target">, string> = { a10: "10 日", a20: "20 日", a_end: "月底" };

const C = {
  navy: "#1F3560", ink: "#2F3A40", line: "#D5D9DE", head: "#EEF1F4",
  met: "#CFE4F6", miss: "#F7D4D4", missText: "#B3261E", faint: "#9AA3AA",
};
const FONT = '"PingFang TC","Microsoft JhengHei","Noto Sans CJK TC","Noto Sans TC","WenQuanYi Zen Hei",system-ui,sans-serif';
// 未達標、一～五檻的底色／字色
const TIER_STYLE: [string, string][] = [
  ["#F7D4D4", "#B3261E"], ["#EAF4E4", "#2F5D3A"], ["#D6EBCB", "#2F5D3A"], ["#A9D18E", "#1F4A2A"], ["#6FAE4E", "#fff"], ["#1E6B34", "#fff"],
];

export function KpiShareCard({ id, month, mode, items, stores, asOfDay, generated }: {
  id: string; month: string; mode: Exclude<Mode, "target">; items: KpiItem[]; stores: ShareStore[];
  asOfDay: number | null; generated: string;
}) {
  const m = Number(month.slice(5));
  const cell: React.CSSProperties = { border: `1px solid ${C.line}`, padding: "7px 6px", textAlign: "center", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };
  const th: React.CSSProperties = { ...cell, background: C.head, fontWeight: 700, fontSize: 13.5 };
  const sub: React.CSSProperties = { ...cell, background: C.head, fontWeight: 500, fontSize: 12.5, color: "#55616A" };
  const fmt = (v: number | null | undefined, pct: boolean) => v == null ? "" : pct ? `${(v * 100).toFixed(1)}%` : fmtInt(v);
  const judge = (actual: number | null, target: number | null, met: boolean) =>
    actual == null ? null : met ? true : target == null ? null : actual >= target;
  const paint = (ok: boolean | null): React.CSSProperties =>
    ok == null ? {} : ok ? { background: C.met } : { background: C.miss, color: C.missText };

  return (
    <div id={id} style={{ width: "max-content", minWidth: 1100, background: "#fff", fontFamily: FONT, color: C.ink, fontSize: 14, lineHeight: 1.4, padding: 16 }}>
      <div style={{ background: C.navy, color: "#fff", padding: "10px 18px", display: "flex", alignItems: "baseline", gap: 14 }}>
        <span style={{ fontSize: 22, fontWeight: 700 }}>中南區 KPI 追蹤</span>
        <span style={{ fontSize: 17 }}>{month.slice(0, 4)} 年 {m} 月・{POINT_LABEL[mode]}</span>
        <span style={{ marginLeft: "auto", fontSize: 12.5, opacity: 0.85 }}>產生於 {generated}</span>
      </div>
      <table style={{ borderCollapse: "collapse", width: "100%", marginTop: 0 }}>
        <thead>
          <tr>
            <th rowSpan={2} style={th}>店號</th>
            <th rowSpan={2} style={th}>門市</th>
            {items.map((i) => <th key={i.id} colSpan={2} style={th}>{i.name.replace("固元素", "")}</th>)}
            <th rowSpan={2} style={th}>毛利目標<br />日均</th>
            <th rowSpan={2} style={th}>目前實際<br />日均</th>
            <th rowSpan={2} style={{ ...th, minWidth: 130 }}>目前達標檻數</th>
          </tr>
          <tr>
            {items.map((i) => [<th key={`${i.id}t`} style={sub}>目標</th>, <th key={`${i.id}a`} style={sub}>實際</th>])}
          </tr>
        </thead>
        <tbody>
          {stores.map((s) => {
            const gpOk = s.dailyActual == null || s.dailyTarget == null ? null : s.dailyActual >= s.dailyTarget;
            const [tbg, tfg] = s.tier == null ? ["transparent", C.faint] : TIER_STYLE[s.tier];
            return (
              <tr key={s.id}>
                <td style={cell}>{s.code}</td>
                <td style={{ ...cell, fontWeight: 700 }}>{s.name}</td>
                {items.map((i) => {
                  const e = s.entries[i.id];
                  const auto = i.auto === "addon_rate" && mode === "a_end" && s.addonRate != null;
                  const actual = auto ? s.addonRate : e?.[mode] ?? null;
                  const ok = judge(actual, e?.target ?? null, !!e?.target_met);
                  return [
                    <td key={`${i.id}t`} style={cell}>{e?.target_met ? "已達標" : fmt(e?.target, i.is_percent)}</td>,
                    <td key={`${i.id}a`} style={{ ...cell, ...paint(ok) }}>{fmt(actual, i.is_percent)}</td>,
                  ];
                })}
                <td style={cell}>{fmtInt(s.dailyTarget)}</td>
                <td style={{ ...cell, ...paint(gpOk) }}>{fmtInt(s.dailyActual)}</td>
                <td style={{ ...cell, background: tbg, color: tfg, fontWeight: 700 }}>
                  {s.tier == null ? "—" : s.tier === 0 ? "未達標" : `第${TIER_NAMES[s.tier].slice(0, 1)}檻－${fmtInt(s.tierBonus)}元`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ display: "flex", gap: 18, marginTop: 8, fontSize: 12.5, color: "#55616A" }}>
        <span><i style={{ display: "inline-block", width: 12, height: 12, background: C.met, verticalAlign: -1, marginRight: 4 }} />已達目標</span>
        <span><i style={{ display: "inline-block", width: 12, height: 12, background: C.miss, verticalAlign: -1, marginRight: 4 }} />未達目標</span>
        <span>空白＝尚未填寫</span>
        <span>{mode === "a_end" ? "" : "月中以整月目標比較・"}日均毛利與檻數截至 {m}/{asOfDay ?? "—"}</span>
      </div>
    </div>
  );
}
