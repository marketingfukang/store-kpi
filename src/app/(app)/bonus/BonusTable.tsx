"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { PersonFig } from "@/lib/data";
import { fmtInt, fmtPct } from "@/lib/format";
import { KpiAdj, TierTag } from "@/components/ui";
import { setBonusAmount } from "./actions";

type S = { id: number; code: string; name: string; kpiAdjust: boolean; tier: number | null; tierBonus: number | null; adjust: number | null; base: number | null };
type Item = { id: number; label: string; manual: boolean };
const LV = ["零階", "一階", "二階", "三階"];

export function BonusTable({ month, stores, people, items, readOnly = false }: { month: string; stores: S[]; people: PersonFig[]; items: Item[]; readOnly?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  const groups = [
    ...stores.map((s) => ({ key: s.code, s, people: people.filter((p) => p.storeId === s.id) })),
    { key: "none", s: null as S | null, people: people.filter((p) => p.storeId == null) },
  ].map((g) => ({ ...g, people: g.people.sort((a, b) => Number(b.eligible) - Number(a.eligible) || a.code.localeCompare(b.code)) }));

  const sum = (list: PersonFig[], f: (p: PersonFig) => number) => list.reduce((a, p) => a + f(p), 0);
  const toggle = (k: string) => setOpen((o) => { const n = new Set(o); if (n.has(k)) n.delete(k); else n.add(k); return n; });

  const save = (p: PersonFig, itemId: number, raw: string) => {
    const v = raw.replace(/[,\s]/g, "");
    const n = v === "" ? null : Number(v);
    if ((n ?? 0) === (p.extras[itemId] ?? 0)) return;
    if (n != null && !Number.isFinite(n)) { setMsg("金額必須是數字"); return; }
    setMsg("儲存中…");
    start(async () => {
      const r = await setBonusAmount(month, itemId, p.id, n);
      setMsg(r.ok ? "已儲存" : r.error ?? "儲存失敗");
      router.refresh();
    });
  };

  return (
    <section className="card">
      <div className="card-head">
        <h2>各店獎金</h2>
        <div className="row">
          {msg && <span className={`saving${pending ? " busy" : ""}`}><i />{msg}</span>}
          <span className="muted small">點門市展開人員・灰底欄位為其他獎金</span>
          <button className="btn sm" onClick={() => setOpen(open.size >= groups.length ? new Set() : new Set(groups.map((g) => g.key)))}>
            {open.size >= groups.length ? "全部收合" : "全部展開"}
          </button>
        </div>
      </div>
      <fieldset className="ro table-wrap" disabled={readOnly}>
        <table style={{ minWidth: 1000 }}>
          <thead><tr>
            <th>門市／人員</th>
            <th>達標檻數<small>個人：考核</small></th>
            <th className="r">KPI 加減<small>個人：達成率</small></th>
            <th className="r">KPI 後基數<small>個人：計獎率</small></th>
            <th className="r">{Number(month.slice(5))} 月團體獎金</th>
            {items.map((it, i) => <th key={it.id} className={`r extra${i === 0 ? " sep" : ""}`}>{it.label}</th>)}
            <th className="r sep">獎金總額</th>
          </tr></thead>
          <tbody>
            {groups.map((g) => {
              if (!g.s && !g.people.length) return null;
              const isOpen = open.has(g.key);
              return (
                <Rows key={g.key}>
                  <tr className="group clickable" onClick={() => toggle(g.key)}>
                    <td>
                      <span className="chev">{isOpen ? "▾" : "▸"}</span>
                      {g.s ? <span className="store-cell"><span>{g.s.code}</span><b>{g.s.name}</b></span> : <b>沒有本店，不領團體獎金</b>}
                      <span className="muted small">・{g.s ? `計獎 ${g.people.filter((p) => p.eligible).length} 人` : "可能是督導、支援人員、離職人員"}</span>
                    </td>
                    <td>{g.s ? <TierTag tier={g.s.tier} bonus={g.s.tierBonus ?? undefined} /> : null}</td>
                    <td className="r num">{g.s ? <KpiAdj value={g.s.adjust} applies={g.s.kpiAdjust} /> : null}</td>
                    <td className="r num">{g.s ? fmtInt(g.s.base) : null}</td>
                    <td className="r num"><b>{g.s ? fmtInt(sum(g.people, (p) => p.teamBonus)) : <span className="faint small">不適用</span>}</b></td>
                    {items.map((it, i) => <td key={it.id} className={`r num extra${i === 0 ? " sep" : ""}`}>{fmtInt(sum(g.people, (p) => p.extras[it.id] ?? 0))}</td>)}
                    <td className="r num sep"><b>{fmtInt(sum(g.people, (p) => p.total))}</b></td>
                  </tr>
                  {isOpen && g.people.map((p) => (
                    <tr key={p.id}>
                      <td style={{ paddingLeft: 30 }}>
                        <span className="code num" style={{ marginRight: 6 }}>{p.code}</span>{p.name}
                        {p.title && /兼職|PT/i.test(p.title + p.code) && <span className="tag" style={{ marginLeft: 4 }}>PT</span>}
                        {!g.s && p.title && <span className="tag" style={{ marginLeft: 4 }}>{p.title}</span>}
                        {p.homeStore && p.homeStoreId !== g.s?.id && <span className="tag" style={{ marginLeft: 4 }} title="依人力分配表">所屬 {p.homeStore}</span>}
                        {p.leftOn && <span className="tag" style={{ marginLeft: 4 }}>{Number(p.leftOn.slice(5, 7))}/{Number(p.leftOn.slice(8, 10))} 離職</span>}
                      </td>
                      <td>{p.eligible && g.s ? <>{LV[p.level]} <span className="muted small">{fmtPct(p.ratio, 1)}</span></> : <span className="faint small">不計獎</span>}</td>
                      <td className="r num">{p.achievement == null ? <span className="faint small">{p.hasPos && !(g.s && p.homeStoreId && p.homeStoreId !== g.s.id) ? `毛利 ${fmtInt(p.crossGp)}` : "—"}</span> : <span className={p.achievement >= 1 ? "up" : "down"}>{fmtPct(p.achievement)}</span>}</td>
                      <td className="r num">{p.rate == null || !p.eligible ? <span className="faint">—</span> : fmtPct(p.rate)}</td>
                      <td className="r num">{p.eligible && g.s ? fmtInt(p.teamBonus) : <span className="faint">—</span>}</td>
                      {items.map((it, i) => (
                        <td key={it.id} className={`r extra${i === 0 ? " sep" : ""}`}>
                          {it.manual ? (
                            <input className="cell-input r" style={{ width: 80 }} key={`${p.id}-${it.id}-${p.extras[it.id] ?? 0}`}
                              defaultValue={p.extras[it.id] ? String(p.extras[it.id]) : ""} placeholder="0" inputMode="numeric"
                              onBlur={(e) => save(p, it.id, e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} />
                          ) : <span className="num">{p.extras[it.id] ? fmtInt(p.extras[it.id]) : <span className="faint">—</span>}</span>}
                        </td>
                      ))}
                      <td className="r num sep"><b>{fmtInt(p.total)}</b></td>
                    </tr>
                  ))}
                </Rows>
              );
            })}
          </tbody>
          <tfoot><tr>
            <td>合計</td><td /><td /><td />
            <td className="r num">{fmtInt(sum(people, (p) => p.teamBonus))}</td>
            {items.map((it, i) => <td key={it.id} className={`r num extra${i === 0 ? " sep" : ""}`}>{fmtInt(sum(people, (p) => p.extras[it.id] ?? 0))}</td>)}
            <td className="r num sep">{fmtInt(sum(people, (p) => p.total))}</td>
          </tr></tfoot>
        </table>
      </fieldset>
    </section>
  );
}

function Rows({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
