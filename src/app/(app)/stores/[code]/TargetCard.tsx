// 月初目標圖（傳給門市）：本月日均毛利目標與檻數、各項 KPI 目標、個人毛利目標，加上依上個月結果的勉勵。
// 樣式跟門市獎金報表同一套。純顯示元件，伺服器端渲染。
import { fmtInt } from "@/lib/format";
import { TIER_NAMES } from "@/lib/rules";

export type TargetKpi = {
  name: string; unit: string | null; pct: boolean; counts: boolean; auto: string | null;
  target: number | null; targetMet: boolean;
  prevTarget: number | null; prevMet: boolean; prevActual: number | null;
};
export type TargetPerson = {
  id: number; code: string; name: string; title: string | null; eligible: boolean; level: number; target: number | null;
};
export type TargetCardData = {
  code: string; name: string; kpiAdjust: boolean;
  dailyTarget: number | null; days: number;
  prev: { dailyTarget: number | null; dailyActual: number | null; tier: number | null } | null;
  kpis: TargetKpi[]; staff: TargetPerson[];
};

const C = {
  primary: "#536B78", ink: "#35434A", ink2: "#6B7780", line: "#E7E2D8", grid: "#EEEAE2", soft: "#F8F6F1",
  good: "#3F7452", bad: "#A24A3F", goodWash: "#E6F0E8", badWash: "#F6E5E1", accentWash: "#F3E6DF",
};
const FONT = '"PingFang TC","Microsoft JhengHei","Noto Sans CJK TC","Noto Sans TC","WenQuanYi Zen Hei",system-ui,sans-serif';

const LEVELS = ["零階", "一階", "二階", "三階"];

function Cheer({ ok, text }: { ok: boolean | null; text?: string }) {
  if (ok == null) return <span style={{ color: C.ink2, fontSize: 12.5 }}>{text ?? "—"}</span>;
  return (
    <span style={{ display: "inline-block", fontSize: 12.5, fontWeight: 700, padding: "2px 10px", borderRadius: 10, background: ok ? C.goodWash : C.badWash, color: ok ? C.good : C.bad }}>
      {text ?? (ok ? "👍 繼續維持" : "🔥 加緊努力")}
    </span>
  );
}

export function TargetCard({ id, month, d, tierStep, tierBonuses, kpiStep, generated }: {
  id: string; month: string; d: TargetCardData; tierStep: number; tierBonuses: number[]; kpiStep: number; generated: string;
}) {
  const m = Number(month.slice(5));
  const pm = m === 1 ? 12 : m - 1;
  const fmt = (v: number | null, pct: boolean) => v == null ? "—" : pct ? `${+(v * 100).toFixed(1)}%` : fmtInt(v);
  const step = Math.round(kpiStep * 100);

  // 整體勉勵：看上個月檻數
  const p = d.prev;
  let message = `💪 ${m} 月新的開始，大家一起加油！`;
  if (p?.tier != null && p.tier > 0) {
    message = `🎉 ${pm} 月達到${TIER_NAMES[p.tier]}（日均 ${fmtInt(p.dailyActual)}），${m} 月繼續維持，挑戰更高的檻數！`;
  } else if (p?.tier === 0 && p.dailyTarget != null && p.dailyActual != null) {
    message = `💪 ${pm} 月日均 ${fmtInt(p.dailyActual)}，離目標還差 ${fmtInt(p.dailyTarget - p.dailyActual)}／日，${m} 月一起加緊努力，衝上第一檻！`;
  }

  const th: React.CSSProperties = { fontWeight: 500, fontSize: 12.5, color: "#fff", background: C.ink, padding: "8px 8px", textAlign: "right", whiteSpace: "nowrap" };
  const td: React.CSSProperties = { padding: "8px 8px", borderBottom: `1px solid ${C.grid}`, textAlign: "right", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };
  const h2: React.CSSProperties = { fontSize: 15, fontWeight: 700, marginBottom: 8 };

  return (
    <div id={id} style={{ width: 1180, background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${C.line}`, fontFamily: FONT, color: C.ink, fontSize: 14.5, lineHeight: 1.5 }}>
      {/* 抬頭 */}
      <div style={{ background: C.primary, color: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot.webp" alt="" width={54} height={54} style={{ borderRadius: "50%", background: "#F4F1EA", padding: 3 }} />
        <div>
          <div style={{ fontSize: 13, opacity: 0.85 }}>富康活力藥局・{m} 月目標與勉勵</div>
          <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap" }}>
            {d.code} {d.name}
            <span style={{ fontWeight: 500, fontSize: 17, opacity: 0.9, marginLeft: 8 }}>{month.slice(0, 4)} 年 {m} 月目標</span>
          </div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 13.5, whiteSpace: "nowrap" }}>
          目標期間 {m}/1–{m}/{d.days}<br />
          <b style={{ display: "inline-block", marginTop: 4, background: "rgba(255,255,255,.16)", padding: "2px 10px", borderRadius: 10 }}>產生於 {generated}</b>
        </div>
      </div>

      {/* 勉勵 */}
      <div style={{ margin: "16px 24px 0", fontSize: 16, fontWeight: 600, background: C.accentWash, borderRadius: 12, padding: "12px 16px" }}>{message}</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 24, padding: "16px 24px" }}>
        {/* 日均毛利目標與檻數 */}
        <div>
          <div style={h2}>{m} 月日均毛利目標</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: C.primary, fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>{fmtInt(d.dailyTarget)}</span>
            <span style={{ fontSize: 15, color: C.ink2 }}>元／日</span>
          </div>
          <div style={{ fontSize: 13.5, color: C.ink2, marginTop: 2 }}>
            整月毛利目標 <b style={{ color: C.ink }}>{d.dailyTarget != null ? fmtInt(d.dailyTarget * d.days) : "—"}</b>（{d.days} 天）
            {p?.dailyTarget != null && <>・{pm} 月目標 {fmtInt(p.dailyTarget)}，實際 <b style={{ color: p.dailyActual != null && p.dailyActual >= p.dailyTarget ? C.good : C.bad }}>{fmtInt(p.dailyActual)}</b></>}
          </div>
          {d.dailyTarget != null && (
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 14 }}>
              <thead><tr>
                <th style={{ ...th, textAlign: "left" }}>檻別</th><th style={th}>日均毛利</th><th style={th}>整月毛利</th><th style={th}>檻別獎金</th>
              </tr></thead>
              <tbody>
                {tierBonuses.map((b, i) => {
                  const v = d.dailyTarget! + i * tierStep;
                  return (
                    <tr key={i} style={{ background: i % 2 ? "#FBFAF7" : "#fff" }}>
                      <td style={{ ...td, textAlign: "left", fontWeight: 700 }}>{TIER_NAMES[i + 1]}</td>
                      <td style={td}>{fmtInt(v)}</td>
                      <td style={td}>{fmtInt(v * d.days)}</td>
                      <td style={{ ...td, fontWeight: 700, color: C.good }}>{fmtInt(b)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* 各項 KPI 目標 */}
        <div>
          <div style={h2}>{m} 月各項 KPI 目標{d.kpiAdjust ? `（標 ±${step}% 的項目：達標 +${step}%、未達 −${step}%）` : "（本店不適用 KPI 加減）"}</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead><tr>
              <th style={{ ...th, textAlign: "left" }}>項目</th><th style={th}>{m} 月目標</th><th style={th}>{pm} 月 目標 → 實際</th><th style={{ ...th, textAlign: "center" }}>勉勵</th>
            </tr></thead>
            <tbody>
              {d.kpis.map((k, i) => {
                const ok = k.prevActual == null ? null : k.prevMet ? true : k.prevTarget == null ? null : k.prevActual >= k.prevTarget;
                return (
                  <tr key={k.name} style={{ background: i % 2 ? "#FBFAF7" : "#fff" }}>
                    <td style={{ ...td, textAlign: "left" }}>
                      <b>{k.name.replace("固元素", "")}</b>
                      {k.counts && d.kpiAdjust && <span style={{ fontSize: 11, marginLeft: 6, padding: "0 6px", borderRadius: 8, background: C.accentWash }}>±{step}%</span>}
                    </td>
                    <td style={{ ...td, fontSize: 16, fontWeight: 700 }}>
                      {k.targetMet ? <span style={{ color: C.good }}>已達標</span> : k.target == null ? <span style={{ color: C.ink2, fontWeight: 400, fontSize: 13 }}>未設</span> : fmt(k.target, k.pct)}
                      {k.auto && <div style={{ fontSize: 11, fontWeight: 400, color: C.ink2 }}>{k.auto}</div>}
                    </td>
                    <td style={{ ...td, color: C.ink2 }}>
                      {k.prevMet ? "已達標" : fmt(k.prevTarget, k.pct)} → <b style={{ color: ok == null ? C.ink : ok ? C.good : C.bad }}>{fmt(k.prevActual, k.pct)}</b>
                    </td>
                    <td style={{ ...td, textAlign: "center" }}><Cheer ok={ok} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 個人毛利目標 */}
      <div style={{ padding: "0 24px 16px" }}>
        <div style={h2}>{m} 月個人毛利目標</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14.5 }}>
          <thead><tr>
            {["員編", "姓名", "職稱", "考核"].map((t) => <th key={t} style={{ ...th, textAlign: "center" }}>{t}</th>)}
            <th style={{ ...th, textAlign: "center", background: C.primary }}>{m} 月個人毛利目標</th>
            <th style={{ ...th, textAlign: "center" }}>每日平均要做</th>
            <th style={{ ...th, textAlign: "center" }}>{m}/10 前要達到</th>
            <th style={{ ...th, textAlign: "center" }}>{m}/20 前要達到</th>
          </tr></thead>
          <tbody>
            {d.staff.map((s, i) => {
              const c: React.CSSProperties = { ...td, textAlign: "center" };
              const at = (day: number) => s.target ? fmtInt(Math.round(s.target * day / d.days)) : "—";
              return (
                <tr key={s.id} style={{ background: i % 2 ? "#FBFAF7" : "#fff" }}>
                  <td style={{ ...c, color: C.ink2 }}>{s.code}</td>
                  <td style={c}><b style={{ fontSize: 15.5 }}>{s.name}</b></td>
                  <td style={{ ...c, color: C.ink2 }}>{s.title ?? "—"}</td>
                  <td style={c}>{s.eligible ? <span style={{ fontSize: 12.5, padding: "1px 9px", borderRadius: 9, background: C.accentWash }}>{LEVELS[s.level] ?? "—"}</span> : <span style={{ color: C.ink2, fontSize: 13 }}>不計獎</span>}</td>
                  <td style={{ ...c, fontSize: 17, fontWeight: 800, color: C.primary, background: "#F1F4F5" }}>
                    {s.target ? fmtInt(s.target) : <span style={{ fontSize: 13, fontWeight: 400, color: C.ink2 }}>未設定</span>}
                  </td>
                  <td style={{ ...c, fontWeight: 700 }}>{s.target ? fmtInt(Math.round(s.target / d.days)) : "—"}</td>
                  <td style={c}>{at(10)}</td>
                  <td style={c}>{at(20)}</td>
                </tr>
              );
            })}
            {d.staff.length === 0 && <tr><td colSpan={8} style={{ ...td, textAlign: "center", color: C.ink2 }}>名冊裡沒有本店人員</td></tr>}
          </tbody>
          {d.staff.some((s) => s.target) && (() => {
            const sum = d.staff.reduce((a, s) => a + (s.target ?? 0), 0);
            const f: React.CSSProperties = { ...td, textAlign: "center", fontWeight: 700, borderTop: `1.5px solid ${C.ink}`, borderBottom: "none", background: C.soft };
            return (
              <tfoot><tr>
                <td colSpan={4} style={f}>全店個人目標合計（{d.staff.filter((s) => s.target).length} 人）</td>
                <td style={{ ...f, fontSize: 17, color: C.primary }}>{fmtInt(sum)}</td>
                <td style={f}>{fmtInt(Math.round(sum / d.days))}</td>
                <td style={f}>{fmtInt(Math.round(sum * 10 / d.days))}</td>
                <td style={f}>{fmtInt(Math.round(sum * 20 / d.days))}</td>
              </tr></tfoot>
            );
          })()}
        </table>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "10px 24px 14px", fontSize: 12, color: C.ink2, background: C.soft }}>
        <span>檻數：日均毛利達目標為一檻，之後每多 {fmtInt(tierStep)} 元升一檻。個人毛利包含到其他門市支援的毛利；10 日、20 日要達到的數字是依天數平均分配，給大家月中自我檢查用。</span>
        <span style={{ whiteSpace: "nowrap" }}>產生於 {generated}</span>
      </div>
    </div>
  );
}
