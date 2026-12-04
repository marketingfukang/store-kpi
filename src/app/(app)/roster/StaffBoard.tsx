"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import type { PersonFig } from "@/lib/data";
import { addPerson, updatePerson } from "./actions";

type BoardStore = { id: number; code: string; name: string; region: string; editable: boolean };
type Col = { key: string; label: string; match: (shift: string | null) => boolean };

const COLS: Col[] = [
  { key: "大夜", label: "大夜", match: (s) => !!s && s.includes("大夜") },
  { key: "早班", label: "早班", match: (s) => !!s && s.startsWith("早") },
  { key: "晚班", label: "晚班／輪班", match: (s) => !!s && (s.startsWith("晚") || s.startsWith("輪")) },
  { key: "", label: "未排班", match: () => true },
];
const LV = ["零階", "一階", "二階", "三階"];
const TITLES = ["店長", "副店長", "主任", "組長", "專員", "行政", "藥師", "兼職人員"];
const SHIFT_OPTS = ["大夜", "早班", "晚班", "輪班", "早班PT", "晚班PT"];
type Draft = { code: string; name: string; storeId: string; shift: string; title: string; level: string };
const colOf = (shift: string | null) => COLS.find((c) => c.match(shift))!.key;
const isPT = (p: PersonFig) => /PT/i.test(p.code) || /PT/i.test(p.shift ?? "") || /兼職/.test(p.title ?? "");

/**
 * 人力配置：列＝門市、欄＝大夜／早班／晚班，人可以拖到別格（換班別或調店）。
 * 手機不能拖：點一下人選取，再點要放的格子。
 */
export function StaffBoard({ month, stores, people, readOnly }: {
  month: string; stores: BoardStore[]; people: PersonFig[]; readOnly: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [place, setPlace] = useState<Record<number, { storeId: number; shift: string | null }>>({});
  const [picked, setPicked] = useState<number | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState<Draft | null>(null);
  const editableStores = stores.filter((s) => s.editable);
  const newDraft = (storeId?: number, col?: string) => setDraft({
    code: "", name: "", storeId: String(storeId ?? editableStores[0]?.id ?? ""), shift: col ?? "", title: "專員", level: "0",
  });
  const submitDraft = () => {
    if (!draft) return;
    if (!draft.code.trim() || !draft.name.trim()) { setMsg({ ok: false, text: "員編與姓名都要填" }); return; }
    const d = draft;
    setMsg({ ok: true, text: "新增中…" });
    start(async () => {
      const r = await addPerson(month, {
        code: d.code, name: d.name, storeId: Number(d.storeId), title: d.title.trim(), shift: d.shift,
        level: Number(d.level), target: null, eligible: !/PT/i.test(d.shift) && !/兼職/.test(d.title),
      });
      setMsg(r.ok ? { ok: true, text: `已新增 ${d.name}` } : { ok: false, text: r.error ?? "新增失敗" });
      if (r.ok) setDraft(null);
      router.refresh();
    });
  };

  // 伺服器資料更新後，清掉暫時的位置
  useEffect(() => { setPlace({}); }, [people]);

  const where = (p: PersonFig) => place[p.id] ?? { storeId: p.storeId!, shift: p.shift };
  const byCell = useMemo(() => {
    const m = new Map<string, PersonFig[]>();
    for (const p of people) {
      const w = where(p);
      const k = `${w.storeId}|${colOf(w.shift)}`;
      m.set(k, [...(m.get(k) ?? []), p]);
    }
    for (const list of m.values()) list.sort((a, b) => b.level - a.level || a.code.localeCompare(b.code));
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [people, place]);

  const move = (id: number, store: BoardStore, col: string) => {
    const p = people.find((x) => x.id === id);
    if (!p || readOnly || !store.editable) return;
    const cur = where(p);
    const shift = col === "" ? null
      : col === "晚班" && cur.shift?.startsWith("輪") ? cur.shift   // 輪班的人換店時維持輪班
      : `${col}${/PT/i.test(cur.shift ?? "") ? "PT" : ""}`;
    if (cur.storeId === store.id && colOf(cur.shift) === col) return;
    const from = stores.find((s) => s.id === cur.storeId);
    if (from && !from.editable) { setMsg({ ok: false, text: "不能移動別區的人" }); return; }
    setPlace((pl) => ({ ...pl, [id]: { storeId: store.id, shift } }));
    setPicked(null);
    const patch = cur.storeId === store.id ? { shift } : { store_id: store.id, shift };
    setMsg({ ok: true, text: "儲存中…" });
    start(async () => {
      const r = await updatePerson(month, id, patch);
      if (!r.ok) setPlace((pl) => { const n = { ...pl }; delete n[id]; return n; });
      setMsg(r.ok ? { ok: true, text: `已把 ${p.name} 排到 ${store.name}・${shift ?? "未排班"}` } : { ok: false, text: r.error ?? "儲存失敗" });
      router.refresh();
    });
  };

  const regions = [...new Set(stores.map((s) => s.region))];
  const canEdit = !readOnly && stores.some((s) => s.editable);

  return (
    <section className="card">
      <div className="card-head">
        <h2 style={{ cursor: "pointer" }} onClick={() => setOpen((o) => !o)}>
          {open ? "▾" : "▸"} {Number(month.slice(5))} 月人力配置
        </h2>
        <div className="row">
          {msg && <span className={`saving${pending ? " busy" : ""}`} style={msg.ok ? undefined : { color: "var(--bad-text)" }}><i />{msg.text}</span>}
          <span className="muted small">{canEdit ? "把人拖到別格就會換班別或調店（手機：點人，再點格子）" : "只能檢視"}</span>
          {canEdit && open && <button className="btn sm primary" onClick={() => (draft ? setDraft(null) : newDraft())}>{draft ? "取消新增" : "＋ 新增人員"}</button>}
        </div>
      </div>
      {open && draft && (
        <div className="row sb-add" onKeyDown={(e) => { if (e.key === "Enter") submitDraft(); if (e.key === "Escape") setDraft(null); }}>
          <input className="input" placeholder="員編（例如 FK1301）" value={draft.code} autoFocus onChange={(e) => setDraft({ ...draft, code: e.target.value })} style={{ width: 150 }} />
          <input className="input" placeholder="姓名" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} style={{ width: 110 }} />
          <select className="select" value={draft.storeId} onChange={(e) => setDraft({ ...draft, storeId: e.target.value })} aria-label="門市">
            {editableStores.map((s) => <option key={s.id} value={s.id}>{s.code} {s.name}</option>)}
          </select>
          <select className="select" value={draft.shift} onChange={(e) => setDraft({ ...draft, shift: e.target.value })} aria-label="班別">
            <option value="">未排班</option>
            {SHIFT_OPTS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <input className="input" list="sb-titles" placeholder="職稱" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} style={{ width: 96 }} />
          <datalist id="sb-titles">{TITLES.map((t) => <option key={t} value={t} />)}</datalist>
          <select className="select" value={draft.level} onChange={(e) => setDraft({ ...draft, level: e.target.value })} aria-label="考核">
            {LV.map((l, i) => <option key={l} value={i}>{l}</option>)}
          </select>
          <button className="btn primary" disabled={pending} onClick={submitDraft}>新增</button>
          <span className="faint small">個人目標之後在下方名冊填</span>
        </div>
      )}
      {open && (
        <div className="table-wrap">
          <table className="staff-board">
            <thead>
              <tr>
                <th style={{ width: 120 }}>門市</th>
                {COLS.map((c) => <th key={c.key}>{c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {regions.map((rg) => (
                <RegionRows key={rg} region={rg} showTitle={regions.length > 1}>
                  {stores.filter((s) => s.region === rg).map((s) => {
                    const total = COLS.reduce((a, c) => a + (byCell.get(`${s.id}|${c.key}`)?.length ?? 0), 0);
                    return (
                      <tr key={s.id}>
                        <td className="sb-store">
                          <span className="faint small num">{s.code}</span> <b>{s.name}</b>
                          <div className="faint small">{total} 人</div>
                        </td>
                        {COLS.map((c) => {
                          const k = `${s.id}|${c.key}`;
                          const list = byCell.get(k) ?? [];
                          const droppable = canEdit && s.editable;
                          return (
                            <td key={c.key}
                              className={`sb-cell${over === k ? " over" : ""}${picked != null && droppable ? " target" : ""}`}
                              onDragOver={(e) => { if (droppable) { e.preventDefault(); setOver(k); } }}
                              onDragLeave={() => setOver((o) => (o === k ? null : o))}
                              onDrop={(e) => { e.preventDefault(); setOver(null); const id = Number(e.dataTransfer.getData("text/plain")); if (id) move(id, s, c.key); }}
                              onClick={() => { if (picked != null && droppable) move(picked, s, c.key); }}
                            >
                              {list.map((p) => (
                                <span key={p.id}
                                  className={`sb-chip${picked === p.id ? " picked" : ""}${isPT(p) ? " pt" : ""}`}
                                  draggable={droppable}
                                  onDragStart={(e) => { e.dataTransfer.setData("text/plain", String(p.id)); e.dataTransfer.effectAllowed = "move"; }}
                                  onClick={(e) => { if (!droppable) return; e.stopPropagation(); setPicked((x) => (x === p.id ? null : p.id)); }}
                                  title={`${p.code} ${p.name}${p.title ? `・${p.title}` : ""}・${LV[p.level]}${p.shift ? `・${p.shift}` : ""}`}
                                >
                                  <b>{p.name}</b>
                                  <small>{[p.title, isPT(p) ? "PT" : LV[p.level]].filter(Boolean).join("・")}</small>
                                </span>
                              ))}
                              {droppable && picked == null && (
                                <button type="button" className="sb-plus" title={`新增人員到 ${s.name}・${c.label}`}
                                  onClick={(e) => { e.stopPropagation(); newDraft(s.id, c.key === "晚班" ? "晚班" : c.key); }}>＋</button>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </RegionRows>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function RegionRows({ region, showTitle, children }: { region: string; showTitle: boolean; children: React.ReactNode }) {
  return (
    <>
      {showTitle && <tr className="sb-region"><td colSpan={COLS.length + 1}>{region}</td></tr>}
      {children}
    </>
  );
}
