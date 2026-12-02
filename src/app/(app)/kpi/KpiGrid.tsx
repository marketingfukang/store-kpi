"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { KpiItem } from "@/lib/data";
import { fmtInt } from "@/lib/format";
import { KpiAdj, BadIcon, OkIcon } from "@/components/ui";
import { saveKpiCells, type KpiCell } from "./actions";

export type Mode = "target" | "a10" | "a20" | "a_end";
type Entry = { target: number | null; target_met: boolean; a10: number | null; a20: number | null; a_end: number | null; note: string | null };
export type GridStore = {
  id: number; code: string; name: string; kpiAdjust: boolean;
  dailyTarget: number | null; dailyActual: number | null;
  chronicTarget: number | null; chronicActual: number | null;
  addonRate: number | null; adjust: number | null; pending: number;
  entries: Record<number, Entry>;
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

function Input({ dirty, onSet, s, keyName, original, pct, placeholder, width = 76 }: {
  dirty: Record<string, string>; onSet: (storeId: number, key: string, value: string, original: string) => void;
  s: GridStore; keyName: string; original: string; pct?: boolean; placeholder?: string; width?: number;
}) {
  const id = cellKey(s.id, keyName);
  return (
    <input
      className={`cell-input r${id in dirty ? " dirty" : ""}`}
      style={{ width }}
      defaultValue={original}
      key={`${id}-${original}`}
      placeholder={placeholder ?? (pct ? "%" : "")}
      inputMode={pct ? "decimal" : "numeric"}
      onChange={(e) => onSet(s.id, keyName, e.target.value, original)}
      onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
    />
  );
}

export function KpiGrid({ month, mode, items, stores }: { month: string; mode: Mode; items: KpiItem[]; stores: GridStore[] }) {
  const router = useRouter();
  const [dirty, setDirty] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const n = Object.keys(dirty).length;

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
        <button className="btn primary" disabled={!n || busy} onClick={save}>{busy ? "儲存中…" : n ? `儲存 ${n} 格修改` : "儲存"}</button>
      </div>
      {mode === "target" && <div className="muted small">目標可以填數字，或填「已達標」（例如 Google 評論已超過累計目標）。加購率填 4 或 4% 都可以。下個月會自動沿用這個月的目標。</div>}
      {mode !== "target" && <div className="legend small"><span><BadIcon size={14} />紅底＝有數字且未達目標</span><span><OkIcon size={14} />已達目標</span><span>加購率由匯入的 2B有加價購的銷售明細 自動計算</span></div>}

      <div className="table-wrap">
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
              {mode === "a_end" && <th className="r">KPI 加減</th>}
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id} className="zebra">
                <td className="store-cell" style={{ position: "sticky", left: 0, background: "#fff", zIndex: 1 }}><span>{s.code}</span><b>{s.name}</b></td>
                <td className="r">
                  {mode === "target"
                    ? <Input dirty={dirty} onSet={set} s={s} keyName="store:daily_target" original={s.dailyTarget == null ? "" : String(s.dailyTarget)} width={90} />
                    : <span className="num">{fmtInt(s.dailyActual)}<div className="faint" style={{ fontSize: 11.5 }}>目標 {fmtInt(s.dailyTarget)}</div></span>}
                </td>
                {items.map((i) => {
                  const e = s.entries[i.id];
                  const key = `item:${i.id}:${field}`;
                  if (mode === "target") {
                    const orig = e?.target_met ? "已達標" : show(e?.target, i.is_percent);
                    return <td key={i.id} className="r"><Input dirty={dirty} onSet={set} s={s} keyName={key} original={orig} pct={i.is_percent} /></td>;
                  }
                  const targetText = e?.target_met ? "已達標" : e?.target != null ? show(e.target, i.is_percent) : "未設";
                  if (i.auto === "addon_rate" && mode === "a_end" && s.addonRate != null) {
                    const bad = e?.target != null && s.addonRate < e.target;
                    return (
                      <td key={i.id} className="r num">
                        <span className={bad ? "down" : ""}>{(s.addonRate * 100).toFixed(2)}%</span>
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
                        <Input dirty={dirty} onSet={set} s={s} keyName={key} original={show(actual, i.is_percent)} pct={i.is_percent} width={70} />
                      </div>
                      <div className="faint" style={{ fontSize: 11.5 }}>目標 {targetText}</div>
                    </td>
                  );
                })}
                <td className="r">
                  {mode === "target"
                    ? <Input dirty={dirty} onSet={set} s={s} keyName="store:chronic_target" original={s.chronicTarget == null ? "" : String(s.chronicTarget)} />
                    : mode === "a_end"
                      ? <Input dirty={dirty} onSet={set} s={s} keyName="store:chronic_actual" original={s.chronicActual == null ? "" : String(s.chronicActual)} />
                      : <span className="faint">—</span>}
                </td>
                {mode === "a_end" && (
                  <td className="r num">
                    <KpiAdj value={s.adjust} applies={s.kpiAdjust} />
                    {s.kpiAdjust && s.pending > 0 && <div className="faint" style={{ fontSize: 11.5 }}>還有 {s.pending} 項未填</div>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
