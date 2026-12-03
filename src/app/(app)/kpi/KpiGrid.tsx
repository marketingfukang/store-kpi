"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { KpiItem } from "@/lib/data";
import { fmtInt } from "@/lib/format";
import { KpiAdj, BadIcon, OkIcon } from "@/components/ui";
import { saveKpiCells, type KpiCell } from "./actions";

export type Mode = "target" | "a10" | "a20" | "a_end";
type Entry = { target: number | null; target_met: boolean; target_auto?: boolean; a10: number | null; a20: number | null; a_end: number | null; note: string | null };
export type GridStore = {
  id: number; code: string; name: string; kpiAdjust: boolean;
  dailyTarget: number | null; dailyActual: number | null;
  chronicTarget: number | null; chronicActual: number | null;
  addonRate: number | null; addonByPoint: Partial<Record<Exclude<Mode, "target">, number>>; adjust: number | null; pending: number;
  entries: Record<number, Entry>;
  autoTarget: Record<number, string>;   // 目標可用公式算的項目（Google評論、社群人數）→ 公式說明
  history: { month: string; target: number | null; actual: number | null }[];   // 前幾個月日均毛利（填目標時參考）
  prevItems: Record<number, { target: number | null; met: boolean; actual: number | null }>;   // 上個月各 KPI
};

const MODES: { mode: Mode; label: string }[] = [
  { mode: "target", label: "本月目標" },
  { mode: "a10", label: "10 日實際" },
  { mode: "a20", label: "20 日實際" },
  { mode: "a_end", label: "月底實際" },
];

function show(v: number | null | undefined, pct: boolean) {
  if (v == null) return "";
  return pct ? `${+(v * 100).toFixed(2)}%` : String(+v.toFixed(2));
}


const cellKey = (storeId: number, key: string) => `${storeId}|${key}`;

/** 畫面上某一格的輸入框（沒有輸入框的格子，例如自動計算的加購率，回傳 null） */
const cellInput = (storeId: number, key: string) =>
  document.querySelector<HTMLInputElement>(`input[data-cell="${cellKey(storeId, key)}"]`);

/** Excel 複製的內容：一列一行、欄位用 Tab 分開，最後通常多一個換行 */
function pastedGrid(raw: string): string[][] {
  return raw.replace(/\r/g, "").replace(/\n+$/, "").split("\n").map((line) => line.split("\t"));
}

type Handlers = {
  onSet: (storeId: number, key: string, value: string, original: string) => void;
  onNext: (storeId: number, key: string, step: 1 | -1, from: HTMLInputElement) => void;
  onPaste: (storeId: number, key: string, raw: string) => void;
};

function Input({ dirty, h, s, keyName, original, pct, placeholder, width = 76 }: {
  dirty: Record<string, string>; h: Handlers;
  s: GridStore; keyName: string; original: string; pct?: boolean; placeholder?: string; width?: number;
}) {
  const id = cellKey(s.id, keyName);
  return (
    <input
      className={`cell-input r${id in dirty ? " dirty" : ""}`}
      style={{ width }}
      defaultValue={original}
      key={`${id}-${original}`}
      data-cell={id}
      data-original={original}
      placeholder={placeholder ?? (pct ? "%" : "")}
      inputMode={pct ? "decimal" : "numeric"}
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => h.onSet(s.id, keyName, e.target.value, original)}
      // Enter 跳到下一間店的同一欄，Shift+Enter 回上一間店（跟 Excel 一樣）
      onKeyDown={(e) => {
        if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
        e.preventDefault();
        h.onNext(s.id, keyName, e.shiftKey ? -1 : 1, e.currentTarget);
      }}
      // 從 Excel 複製多格（一整欄或一整塊）：從這一格開始往下、往右依序填入
      onPaste={(e) => {
        const raw = e.clipboardData.getData("text/plain");
        if (!/[\t\n\r]/.test(raw)) return;
        e.preventDefault();
        h.onPaste(s.id, keyName, raw);
      }}
    />
  );
}

/** 填日均毛利目標時參考：前幾個月「目標 → 實際」，實際有達標綠字、沒達標紅字 */
function History({ rows }: { rows: GridStore["history"] }) {
  const shown = rows.filter((r) => r.target != null || r.actual != null);
  if (!shown.length) return null;
  return (
    <div style={{ fontSize: 11, lineHeight: 1.35, marginTop: 3, whiteSpace: "nowrap" }} title="前幾個月：日均毛利目標 → 實際">
      {shown.map((r) => (
        <div key={r.month} className="faint">
          {Number(r.month.slice(5))}月 {fmtInt(r.target)} →{" "}
          <span className={r.actual == null || r.target == null ? "" : r.actual >= r.target ? "up" : "down"}>{fmtInt(r.actual)}</span>
        </div>
      ))}
    </div>
  );
}

export function KpiGrid({ month, mode, items, stores, readOnly = false }: { month: string; mode: Mode; items: KpiItem[]; stores: GridStore[]; readOnly?: boolean }) {
  const router = useRouter();
  const [dirty, setDirty] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const n = Object.keys(dirty).length;
  // 這一區沒有門市適用 KPI 加減就不顯示那一欄
  const showAdjust = stores.some((s) => s.kpiAdjust);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (Object.keys(dirty).length) e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (storeId: number, key: string, value: string, original: string) => {
    setDirty((d) => {
      const next = { ...d };
      if (value === original) delete next[cellKey(storeId, key)]; else next[cellKey(storeId, key)] = value;
      return next;
    });
  };

  const save = async () => {
    setBusy(true); setMsg(null);
    const cells: KpiCell[] = Object.entries(dirty).map(([key, value]) => {
      const [storeId, ...rest] = key.split("|");
      return { storeId: Number(storeId), key: rest.join("|"), value };
    });
    const r = await saveKpiCells(month, cells);
    setBusy(false);
    setMsg({ ok: r.ok, text: r.ok ? `已儲存 ${r.saved} 格` : r.error ?? "儲存失敗" });
    if (r.ok) { setDirty({}); router.refresh(); }
  };

  const field = mode === "target" ? "target" : mode;

  // 表格的欄位順序（貼上時往右對應用），跟畫面上的欄一致
  const colKeys = [
    ...(mode === "target" ? ["store:daily_target"] : []),
    ...items.map((i) => `item:${i.id}:${field}`),
    ...(mode === "target" ? ["store:chronic_target"] : mode === "a_end" ? ["store:chronic_actual"] : []),
  ];

  const onNext: Handlers["onNext"] = (storeId, key, step, from) => {
    for (let r = stores.findIndex((s) => s.id === storeId) + step; r >= 0 && r < stores.length; r += step) {
      const el = cellInput(stores[r].id, key);
      if (el) { el.focus(); return; }
    }
    from.blur();
  };

  const onPaste: Handlers["onPaste"] = (storeId, key, raw) => {
    const grid = pastedGrid(raw);
    const r0 = stores.findIndex((s) => s.id === storeId);
    const c0 = colKeys.indexOf(key);
    let filled = 0, outside = 0;
    grid.forEach((line, i) => line.forEach((value, j) => {
      const s = stores[r0 + i], k = colKeys[c0 + j];
      if (!s || !k) { if (value.trim() !== "") outside++; return; }
      const el = cellInput(s.id, k);
      if (!el) return;   // 自動計算的格子不能填
      el.value = value.trim();
      set(s.id, k, el.value, el.dataset.original ?? "");
      filled++;
    }));
    setMsg({ ok: outside === 0, text: `已貼上 ${filled} 格${outside ? `，另有 ${outside} 格超出表格沒有貼上` : ""}，確認後請按「儲存」` });
  };

  const h: Handlers = { onSet: set, onNext, onPaste };

  return (
    <section className="card stack">
      <div className="row">
        <div className="tabs" role="tablist">
          {MODES.map((m) => (
            <Link key={m.mode} href={`/kpi?month=${month}&mode=${m.mode}`} aria-current={m.mode === mode ? "page" : undefined}
              onClick={(e) => { if (n && !confirm("還有沒儲存的修改，確定離開？")) e.preventDefault(); }}>
              {m.label}
            </Link>
          ))}
        </div>
        <span className="spacer" />
        {msg && <span className={msg.ok ? "up small" : "down small"}>{msg.text}</span>}
        {!readOnly && <button className="btn primary" disabled={!n || busy} onClick={save}>{busy ? "儲存中…" : n ? `儲存 ${n} 格修改` : "儲存"}</button>}
      </div>
      {mode === "target" && <div className="muted small">目標可以填數字，或填「已達標」。Google評論、社群人數的目標會自動填「上個月底實際 +100」（上個月底已達 500 的填「已達標」），也可以直接改成別的數字；改過的不會再被自動蓋掉，想改回公式就在格子裡輸入「自動」。加購率填 4 或 4% 都可以。下個月會自動沿用這個月的目標。每格下方的小字是前幾個月「目標 → 實際」，給你參考（綠字＝有達標、紅字＝沒達標）。</div>}
      {mode !== "target" && <div className="legend small"><span><BadIcon size={14} />紅底＝有數字且未達目標</span><span><OkIcon size={14} />已達目標</span><span>加購率由匯入的 2B有加價購的銷售明細 自動計算</span></div>}
      <div className="muted small">💡 按 Enter 跳到下一間店的同一欄（Shift+Enter 回上一間）。從 Excel 複製一整欄，點第一間店的格子按 Ctrl+V，會依上面門市的順序往下填；複製多欄也會往右填。貼上後確認沒錯再按「儲存」。</div>

      <fieldset className="ro table-wrap" disabled={readOnly}>
        <table style={{ minWidth: 980 }}>
          <thead>
            <tr>
              <th style={{ position: "sticky", left: 0, background: "#fff", zIndex: 1 }}>門市</th>
              {mode === "target" ? <th className="r">日均毛利目標</th> : <th className="r">日均毛利<small>目前實際</small></th>}
              {items.map((i) => (
                <th key={i.id} className="r">
                  {i.name.replace("固元素", "")}
                  <small>{i.unit}{i.counts_for_adjust ? "・計入加減" : ""}</small>
                </th>
              ))}
              <th className="r">慢箋<small>{mode === "target" ? "目標" : "月底實際"}</small></th>
              {mode === "a_end" && showAdjust && <th className="r">KPI 加減</th>}
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id} className="zebra">
                <td className="store-cell" style={{ position: "sticky", left: 0, background: "#fff", zIndex: 1 }}><span>{s.code}</span><b>{s.name}</b></td>
                <td className="r">
                  {mode === "target"
                    ? <>
                        <Input dirty={dirty} h={h} s={s} keyName="store:daily_target" original={s.dailyTarget == null ? "" : String(s.dailyTarget)} width={90} />
                        <History rows={s.history} />
                      </>
                    : <span className="num">{fmtInt(s.dailyActual)}<div className="faint" style={{ fontSize: 11.5 }}>目標 {fmtInt(s.dailyTarget)}</div></span>}
                </td>
                {items.map((i) => {
                  const e = s.entries[i.id];
                  const key = `item:${i.id}:${field}`;
                  if (mode === "target") {
                    const orig = e?.target_met ? "已達標" : show(e?.target, i.is_percent);
                    const why = s.autoTarget[i.id];
                    if (why) return (
                      <td key={i.id} className="r">
                        <Input dirty={dirty} h={h} s={s} keyName={key} original={orig} />
                        <div className="faint" style={{ fontSize: 11, whiteSpace: "nowrap" }} title={e?.target_auto ? "依上月底自動算，可以直接改" : `手動設定。公式是：${why}，輸入「自動」可改回`}>
                          {e?.target_auto ? `自動・${why}` : "手動・輸入「自動」可改回"}
                        </div>
                      </td>
                    );
                    const pv = s.prevItems[i.id];
                    return (
                      <td key={i.id} className="r">
                        <Input dirty={dirty} h={h} s={s} keyName={key} original={orig} pct={i.is_percent} />
                        {pv && (pv.met || pv.target != null || pv.actual != null) && (
                          <div className="faint" style={{ fontSize: 11, whiteSpace: "nowrap" }} title="上個月：目標 → 月底實際">
                            上月 {pv.met ? "已達標" : show(pv.target, i.is_percent) || "—"} → <span className={pv.actual == null ? "" : pv.met || (pv.target != null && pv.actual >= pv.target) ? "up" : "down"}>{show(pv.actual, i.is_percent) || "—"}</span>
                          </div>
                        )}
                      </td>
                    );
                  }
                  const targetText = e?.target_met ? "已達標" : e?.target != null ? show(e.target, i.is_percent) : "未設";
                  const autoRate = i.auto === "addon_rate" ? s.addonByPoint[mode] : undefined;
                  if (autoRate != null) {
                    const bad = e?.target != null && autoRate < e.target;
                    return (
                      <td key={i.id} className="r num">
                        <span className={bad ? "down" : ""}>{(autoRate * 100).toFixed(2)}%</span>
                        <div className="faint" style={{ fontSize: 11.5 }}>自動・目標 {targetText}</div>
                      </td>
                    );
                  }
                  const actual = e?.[mode] ?? null;
                  const bad = actual != null && !e?.target_met && e?.target != null && actual < e.target;
                  const good = actual != null && (e?.target_met || (e?.target != null && actual >= e.target));
                  return (
                    <td key={i.id} className="r" style={bad ? { background: "#FBEDEA" } : undefined}>
                      <div className="row" style={{ gap: 4, justifyContent: "flex-end", flexWrap: "nowrap" }}>
                        {good && <OkIcon size={13} />}
                        <Input dirty={dirty} h={h} s={s} keyName={key} original={show(actual, i.is_percent)} pct={i.is_percent} width={70} />
                      </div>
                      <div className="faint" style={{ fontSize: 11.5 }}>目標 {targetText}</div>
                    </td>
                  );
                })}
                <td className="r">
                  {mode === "target"
                    ? <Input dirty={dirty} h={h} s={s} keyName="store:chronic_target" original={s.chronicTarget == null ? "" : String(s.chronicTarget)} />
                    : mode === "a_end"
                      ? <Input dirty={dirty} h={h} s={s} keyName="store:chronic_actual" original={s.chronicActual == null ? "" : String(s.chronicActual)} />
                      : <span className="faint">—</span>}
                </td>
                {mode === "a_end" && showAdjust && (
                  <td className="r num">
                    <KpiAdj value={s.adjust} applies={s.kpiAdjust} />
                    {s.kpiAdjust && s.pending > 0 && <div className="faint" style={{ fontSize: 11.5 }}>還有 {s.pending} 項未填</div>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </fieldset>
    </section>
  );
}
