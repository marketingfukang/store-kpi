// 個人業績圖（傳給門市）：每個人目前跨店毛利、個人目標、達成率、依天數應達進度、剩下每天要做多少。
// 樣式跟月初目標圖同一套。純顯示元件，伺服器端渲染。
import { fmtInt } from "@/lib/format";

export type PerfPerson = {
  id: number; code: string; name: string; title: string | null; eligible: boolean; target: number | null; gp: number | null;
};
export type PerfCardData = {
  code: string; name: string;
  days: number;              // 當月天數
  done: number | null;       // 已統計天數（POS 截止日）
  asOf: string | null;       // POS 截止日 YYYY-MM-DD
  staff: PerfPerson[];
};

const C = {
  primary: "#536B78", ink: "#35434A", ink2: "#6B7780", line: "#E7E2D8", grid: "#EEEAE2", soft: "#F8F6F1",
  good: "#3F7452", bad: "#A24A3F", goodWash: "#E6F0E8", badWash: "#F6E5E1", accentWash: "#F3E6DF", track: "#ECE8E0",
};
const FONT = '"PingFang TC","Microsoft JhengHei","Noto Sans CJK TC","Noto Sans TC","WenQuanYi Zen Hei",system-ui,sans-serif';

/** 達成率進度條：實心＝目前達成，直線＝依天數應達到的位置 */
function Bar({ value, pace }: { value: number; pace: number | null }) {
  const w = Math.min(value, 1) * 100;
  const ok = pace == null ? value >= 1 : value >= pace;
  return (
    <div style={{ position: "relative", height: 10, borderRadius: 5, background: C.track, width: 150 }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${w}%`, borderRadius: 5, background: ok ? C.good : "#C98F84" }} />
      {pace != null && pace < 1 && <div style={{ position: "absolute", top: -3, bottom: -3, left: `calc(${pace * 100}% - 1px)`, width: 2, borderRadius: 1, background: C.ink }} />}
    </div>
  );
}

export function PerfCard({ id, month, d, generated }: { id: string; month: string; d: PerfCardData; generated: string }) {
  const m = Number(month.slice(5));
  const done = d.done ?? 0;
  const pace = d.done ? Math.min(d.done / d.days, 1) : null;   // 依天數應達的比例
  const left = d.days - done;
  const has = (s: PerfPerson) => s.target != null && s.target > 0;
  const withT = d.staff.filter(has);
  const sumT = withT.reduce((a, s) => a + s.target!, 0);
  const sumG = withT.reduce((a, s) => a + (s.gp ?? 0), 0);
  const hit = withT.filter((s) => (s.gp ?? 0) >= s.target!).length;
  const onPace = pace == null ? 0 : withT.filter((s) => (s.gp ?? 0) >= s.target! * pace).length;
  const asOf = d.asOf ? `${Number(d.asOf.slice(5, 7))}/${Number(d.asOf.slice(8, 10))}` : null;

  const th: React.CSSProperties = { fontWeight: 500, fontSize: 12.5, color: "#fff", background: C.ink, padding: "8px 8px", textAlign: "center", whiteSpace: "nowrap" };
  const td: React.CSSProperties = { padding: "9px 8px", borderBottom: `1px solid ${C.grid}`, textAlign: "center", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };
  const stat = (label: string, value: React.ReactNode, sub?: React.ReactNode) => (
    <div style={{ background: C.soft, borderRadius: 12, padding: "10px 14px" }}>
      <div style={{ fontSize: 12.5, color: C.ink2 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.25, fontVariantNumeric: "tabular-nums" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: C.ink2 }}>{sub}</div>}
    </div>
  );
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

  return (
    <div id={id} style={{ width: 1180, background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${C.line}`, fontFamily: FONT, color: C.ink, fontSize: 14.5, lineHeight: 1.5 }}>
      {/* 抬頭 */}
      <div style={{ background: C.primary, color: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot.webp" alt="" width={54} height={54} style={{ borderRadius: "50%", background: "#F4F1EA", padding: 3 }} />
        <div>
          <div style={{ fontSize: 13, opacity: 0.85 }}>富康活力藥局・{m} 月個人業績</div>
          <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap" }}>
            {d.code} {d.name}
            <span style={{ fontWeight: 500, fontSize: 17, opacity: 0.9, marginLeft: 8 }}>{month.slice(0, 4)} 年 {m} 月個人目標達成</span>
          </div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 13.5, whiteSpace: "nowrap" }}>
          {asOf ? <>統計至 {asOf}（第 {done} 天，共 {d.days} 天）</> : "尚未匯入本月 POS"}<br />
          <b style={{ display: "inline-block", marginTop: 4, background: "rgba(255,255,255,.16)", padding: "2px 10px", borderRadius: 10 }}>產生於 {generated}</b>
        </div>
      </div>

      {/* 全店摘要 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, padding: "16px 24px 4px" }}>
        {stat("全店個人目標合計", fmtInt(sumT), `${withT.length} 人有個人目標`)}
        {stat("目前合計毛利", fmtInt(sumG), sumT ? <>達成 <b style={{ color: C.ink }}>{pct(sumG / sumT)}</b>{pace != null && pace < 1 ? `・依天數應達 ${pct(pace)}` : ""}</> : undefined)}
        {stat("已達成個人目標", <>{hit}<span style={{ fontSize: 15, fontWeight: 500, color: C.ink2 }}> ／{withT.length} 人</span></>, hit ? "🎉 恭喜！" : "加油，第一位就是你！")}
        {pace != null && pace < 1
          ? stat("進度超前（含已達成）", <>{onPace}<span style={{ fontSize: 15, fontWeight: 500, color: C.ink2 }}> ／{withT.length} 人</span></>, `還剩 ${left} 天`)
          : stat("本月剩下", <>{left}<span style={{ fontSize: 15, fontWeight: 500, color: C.ink2 }}> 天</span></>)}
      </div>

      {/* 個人明細 */}
      <div style={{ padding: "12px 24px 16px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14.5 }}>
          <thead><tr>
            {["員編", "姓名", "職稱"].map((t) => <th key={t} style={th}>{t}</th>)}
            <th style={{ ...th, background: C.primary }}>個人目標</th>
            <th style={th}>目前毛利</th>
            <th style={th}>達成率{pace != null && pace < 1 ? "（｜＝依天數應達）" : ""}</th>
            <th style={th}>比進度</th>
            <th style={th}>剩下每天要做</th>
          </tr></thead>
          <tbody>
            {d.staff.map((s, i) => {
              const t = has(s) ? s.target! : null;
              const gp = s.gp;
              const a = t != null && gp != null ? gp / t : null;
              const diff = t != null && gp != null && pace != null ? gp - t * pace : null;
              const met = t != null && gp != null && gp >= t;
              return (
                <tr key={s.id} style={{ background: i % 2 ? "#FBFAF7" : "#fff" }}>
                  <td style={{ ...td, color: C.ink2 }}>{s.code}</td>
                  <td style={td}><b style={{ fontSize: 15.5 }}>{s.name}</b>{!s.eligible && <div style={{ fontSize: 11.5, color: C.ink2 }}>不計獎</div>}</td>
                  <td style={{ ...td, color: C.ink2 }}>{s.title ?? "—"}</td>
                  <td style={{ ...td, fontSize: 16, fontWeight: 700, color: C.primary, background: "#F1F4F5" }}>
                    {t != null ? fmtInt(t) : <span style={{ fontSize: 13, fontWeight: 400, color: C.ink2 }}>未設定</span>}
                  </td>
                  <td style={{ ...td, fontSize: 16, fontWeight: 700 }}>{gp != null ? fmtInt(gp) : "—"}</td>
                  <td style={td}>
                    {a == null ? <span style={{ color: C.ink2 }}>—</span> : (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                        <Bar value={a} pace={pace} />
                        <b style={{ width: 58, textAlign: "right", color: met || (pace != null && a >= pace) ? C.good : C.bad }}>{pct(a)}</b>
                      </div>
                    )}
                  </td>
                  <td style={td}>
                    {met ? <span style={{ fontSize: 12.5, fontWeight: 700, padding: "2px 10px", borderRadius: 10, background: C.goodWash, color: C.good }}>🎉 已達成</span>
                      : diff == null ? <span style={{ color: C.ink2 }}>—</span>
                      : <b style={{ color: diff >= 0 ? C.good : C.bad }}>{diff >= 0 ? "超前 " : "落後 "}{fmtInt(Math.abs(Math.round(diff)))}</b>}
                  </td>
                  <td style={{ ...td, fontWeight: 700 }}>
                    {met ? <span style={{ color: C.good }}>繼續衝！</span>
                      : t == null ? <span style={{ color: C.ink2, fontWeight: 400 }}>—</span>
                      : left > 0 ? fmtInt(Math.ceil((t - (gp ?? 0)) / left))
                      : <span style={{ color: C.bad }}>差 {fmtInt(t - (gp ?? 0))}</span>}
                  </td>
                </tr>
              );
            })}
            {d.staff.length === 0 && <tr><td colSpan={8} style={{ ...td, color: C.ink2 }}>名冊裡沒有本店人員</td></tr>}
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "10px 24px 14px", fontSize: 12, color: C.ink2, background: C.soft }}>
        <span>目前毛利包含到其他門市支援的毛利。比進度＝目前毛利 − 個人目標 × 已統計天數 ÷ 當月天數；剩下每天要做＝還差的毛利 ÷ 剩下天數。</span>
        <span style={{ whiteSpace: "nowrap" }}>產生於 {generated}</span>
      </div>
    </div>
  );
}
