"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState, useTransition } from "react";
import { flushSync } from "react-dom";
import { saveBlob, snap } from "@/lib/snap";
import { CITY_ORDER, CLOSED, NORMAL, cellColor, grouped, lines, sortPresets, type SpStore, type Spring } from "@/lib/spring-types";
import { loadSpring, saveSpring } from "./actions";

const TYPE = "__type";   // 「打字」模式
const clone = (b: Spring): Spring => JSON.parse(JSON.stringify(b));
const uid = () => Math.random().toString(36).slice(2, 10);

function twTime(iso: string) {
  const d = new Date(new Date(iso).getTime() + 8 * 3600_000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

/** 同一縣市裡，上下相同的格子合併（下載的圖用，像海報的色塊） */
function spans(rows: SpStore[], get: (s: SpStore) => string) {
  const out = rows.map(() => 1);
  for (let i = 0; i < rows.length; ) {
    let j = i;
    while (j + 1 < rows.length && get(rows[j + 1]) === get(rows[i])) j++;
    out[i] = j - i + 1;
    for (let k = i + 1; k <= j; k++) out[k] = 0;
    i = j + 1;
  }
  return out;
}

export function SpringBoard({ initial, preset }: { initial: Spring; preset: Spring }) {
  const [saved, setSaved] = useState<Spring>(initial);
  const [b, setB] = useState<Spring>(() => clone(initial));
  const [dirty, setDirty] = useState(false);
  const [brush, setBrush] = useState<string>(initial.presets[1] ?? TYPE);
  const [edit, setEdit] = useState<{ id: string; d: number; text: string } | null>(null);
  const [newPreset, setNewPreset] = useState("");
  const [adding, setAdding] = useState<{ city: string; district: string; code: string; name: string } | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const [snapping, setSnapping] = useState(false);
  const painting = useRef(false);
  const editRef = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState(false);   // 平常只能看，按「修改」才能改
  const ro = snapping || !editing;
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const measure = useRef<(() => void) | null>(null);

  // 凍結：上方工具列固定在頂端選單下面，表頭再固定在工具列下面
  useLayoutEffect(() => {
    const sec = sectionRef.current, bar = barRef.current;
    if (!sec || !bar) return;
    const set = () => {
      const top = (document.querySelector(".topbar") as HTMLElement | null)?.offsetHeight ?? 0;
      sec.style.setProperty("--sp-bar-top", `${top}px`);
      sec.style.setProperty("--sp-head-top", `${top + bar.offsetHeight}px`);
    };
    set();
    measure.current = set;
    const ro = new ResizeObserver(set);
    ro.observe(bar);
    window.addEventListener("resize", set);
    return () => { ro.disconnect(); window.removeEventListener("resize", set); };
  }, []);
  // 工具列高度會變（進入修改、訊息、按鈕增減），每次都重量一次
  useLayoutEffect(() => { measure.current?.(); }, [editing, msg, dirty, b.presets.length]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);
  useEffect(() => {
    const up = () => { painting.current = false; };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, []);
  useEffect(() => { editRef.current?.focus(); editRef.current?.select(); }, [edit?.id, edit?.d]);

  const change = (f: (d: Spring) => void) => { setB((cur) => { const d = clone(cur); f(d); return d; }); setDirty(true); setMsg(null); };

  const paint = (id: string, d: number, v: string) => {
    const s = b.stores.find((x) => x.id === id);
    if (!s || s.hours[d] === v) return;
    change((x) => { const t = x.stores.find((y) => y.id === id); if (t) t.hours[d] = v; });
  };

  const commitEdit = () => {
    if (!edit) return;
    const v = lines(edit.text).join("、");
    paint(edit.id, edit.d, v);
    setEdit(null);
  };

  const addPreset = () => {
    const v = lines(newPreset).join("、");
    if (!v) return;
    if (!b.presets.includes(v)) change((d) => { d.presets.push(v); });
    setBrush(v); setNewPreset("");
  };

  // 表格裡有幾格正在用這個時段；有在用就不能從按鈕刪掉
  const usedCount = (v: string) => b.stores.reduce((a, s) => a + s.hours.filter((h) => lines(h).join("、") === lines(v).join("、")).length, 0);

  const removePreset = (v: string) => {
    if (usedCount(v) > 0) { setMsg({ ok: false, text: "這個時段還有格子在使用，不能刪除" }); return; }
    change((d) => { d.presets = d.presets.filter((p) => p !== v); });
    setBrush(TYPE);
  };

  const addStore = () => {
    if (!adding) return;
    const name = adding.name.trim();
    if (!name || !adding.city.trim()) { setMsg({ ok: false, text: "請填縣市和門市名稱" }); return; }
    change((d) => {
      d.stores.push({ id: uid(), code: adding.code.trim(), name, city: adding.city.trim(), district: adding.district.trim(), hours: ["", "", "", "", ""], last: null });
    });
    setAdding(null);
  };

  const removeStore = (s: SpStore) => {
    if (!confirm(`從表上拿掉「${s.code} ${s.name}」？（按儲存後才生效）`)) return;
    change((d) => { d.stores = d.stores.filter((x) => x.id !== s.id); });
  };

  const save = () => {
    setMsg({ ok: true, text: "儲存中…" });
    start(async () => {
      const r = await saveSpring(b, saved.savedAt);
      if (r.ok) { setSaved(r.board); setB(clone(r.board)); setDirty(false); setEditing(false); setEdit(null); setAdding(null); setMsg({ ok: true, text: "已儲存" }); }
      else setMsg({ ok: false, text: r.error });
    });
  };

  // 按「修改」：先拿最新版本（可能別人剛改過），再開始改
  const startEdit = () => {
    setMsg({ ok: true, text: "讀取最新版本…" });
    start(async () => {
      const r = await loadSpring();
      if (!r.ok) { setMsg({ ok: false, text: r.error }); return; }
      const changed = r.board.savedAt !== saved.savedAt;
      setSaved(r.board); setB(clone(r.board)); setDirty(false); setEditing(true);
      setMsg(changed ? { ok: true, text: `已更新成最新版本（${r.board.savedBy ?? "別人"} ${r.board.savedAt ? twTime(r.board.savedAt) : ""} 改過）` } : null);
    });
  };

  // 取消：放棄這次的修改，回到只能看
  const cancel = () => {
    if (dirty && !confirm("放棄這次還沒儲存的修改？")) return;
    setB(clone(saved)); setDirty(false); setEdit(null); setAdding(null); setEditing(false); setMsg(null);
  };

  const reset = () => {
    if (!confirm("整張表回到一開始的樣子（官網門市＋去年時段，去年沒有的店空白）？目前填的會被蓋掉（按儲存後才生效）")) return;
    setB({ ...clone(preset), title: b.title }); setDirty(true); setEdit(null); setMsg(null);
  };

  const download = async () => {
    flushSync(() => { setEdit(null); setSnapping(true); });
    try {
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const name = (b.title.trim() || "春節營業時間").replace(/[\\/:*?"<>|]/g, "-");
      saveBlob(await snap("sp-snap", 3), `${name}.png`);
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message || "產生圖片失敗" });
    } finally {
      setSnapping(false);
    }
  };

  const groups = grouped(b.stores);
  const empty = b.stores.reduce((a, s) => a + s.hours.filter((v) => !v).length, 0);
  const diff = b.stores.reduce((a, s) => a + (s.last ? s.hours.filter((v, i) => v !== s.last![i]).length : 0), 0);
  const cities = [...new Set([...CITY_ORDER, ...b.stores.map((s) => s.city)])];
  const savedInfo = saved.savedAt ? `上次儲存 ${twTime(saved.savedAt)}${saved.savedBy ? `・${saved.savedBy}` : ""}` : "還沒儲存過（目前是照官網門市和去年海報帶入）";

  const cellBody = (v: string) => (v ? lines(v).map((l, i) => <div key={i}>{l}</div>) : <span className="sp-todo">{ro ? "" : "待填"}</span>);

  return (
    <section ref={sectionRef} className={`card sp${editing ? " sp-editing" : ""}`}>
      <div ref={barRef} className="sp-bar">
      <div className="wb-head">
        <div style={{ flex: 1, minWidth: 260 }}>
          {editing
            ? <input className="wb-title" value={b.title} onChange={(e) => change((d) => { d.title = e.target.value; })} placeholder="輸入標題" aria-label="標題" />
            : <div className="wb-title sp-title-text">{b.title || "春節營業時間"}</div>}
          <div className="sp-status">
            {msg ? <span style={{ color: msg.ok ? "var(--ink-2)" : "var(--bad-text)" }}>{msg.text}</span> : dirty ? <span className="saving">有修改還沒儲存</span> : editing ? <span>修改中：改完按「儲存」，不改了按「取消」</span> : <span>{savedInfo}</span>}
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {editing && <button className="btn sm" onClick={reset} disabled={pending}>重新帶入</button>}
          <button className="btn sm" onClick={download} disabled={snapping}>{snapping ? "產生圖片中…" : "⤓ 下載圖片"}</button>
          {editing ? (
            <>
              <button className="btn sm" onClick={cancel} disabled={pending}>取消</button>
              <button className="btn sm primary" onClick={save} disabled={pending}>💾 儲存</button>
            </>
          ) : (
            <button className="btn sm primary" onClick={startEdit} disabled={pending}>✎ 修改</button>
          )}
        </div>
      </div>

      <div className="sp-stats">
        <span>門市 <b>{b.stores.length}</b> 間</span>
        <span>還沒填 <b>{empty}</b> 格</span>
        <span>跟去年不同 <b>{diff}</b> 格</span>
      </div>

      {editing && <div className="sp-tools">
        <span className="sp-hint">先選時段：</span>
        {sortPresets(b.presets).map((p) => {
          const c = cellColor(p, b.presets);
          const on = brush === p;
          const used = on ? usedCount(p) : 0;
          return (
            <span key={p} className={`sp-chip${on ? " on" : ""}`} style={{ background: c.bg === "transparent" ? "#fff" : c.bg, color: c.fg }}>
              <button onClick={() => setBrush(p)}>{lines(p).join("、")}</button>
              {on && p !== NORMAL && p !== CLOSED && (used > 0
                ? <span className="sp-chip-used" title="下面還有格子在使用，不能刪除">{used} 格使用中</span>
                : <button className="sp-chip-x" title="從按鈕拿掉這個時段" onClick={() => removePreset(p)}>×</button>)}
            </span>
          );
        })}
        <span className={`sp-chip${brush === "" ? " on" : ""}`}><button onClick={() => setBrush("")}>清除</button></span>
        <span className={`sp-chip${brush === TYPE ? " on" : ""}`}><button onClick={() => setBrush(TYPE)}>✎ 打字</button></span>
        <span className="sp-new">
          <input className="input" value={newPreset} onChange={(e) => setNewPreset(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addPreset(); }} placeholder="新增時段，例如 10:30-17:30" />
          <button className="btn sm" onClick={addPreset}>加入</button>
        </span>
      </div>}
      </div>

      <div className="table-wrap">
        <div id="sp-snap" className={`sp-sheet${snapping ? " sp-snapping" : ""}`}>
          {snapping && <div className="sp-snap-title"><b>{b.title || "春節營業時間"}</b></div>}
          <table className="sp-table">
            <thead>
              <tr><th className="sp-dist-th">地區</th><th className="sp-store-th">分店名稱</th>{b.days.map((d, i) => <th key={i}>{d}</th>)}</tr>
            </thead>
            <tbody>
              {groups.map((g) => {
                const dSpan = spans(g.rows, (s) => s.district);
                const cSpan = b.days.map((_, d) => spans(g.rows, (s) => s.hours[d] || `__empty${s.id}`));
                return (
                  <Fragment key={g.city}>
                    <tr className="sp-city"><td colSpan={2 + b.days.length}>{g.city}</td></tr>
                    {g.rows.map((s, ri) => (
                      <tr key={s.id} className={dSpan[ri] > 0 && ri > 0 ? "sp-dist-start" : ""}>
                        {snapping
                          ? dSpan[ri] > 0 && <td className="sp-dist" rowSpan={dSpan[ri]}>{s.district}</td>
                          : <td className="sp-dist">{dSpan[ri] > 0 ? s.district : ""}</td>}
                        <td className="sp-store">
                          <span className="sp-code">{s.code}</span>{s.name}
                          {!ro && <button className="wb-x" title="拿掉這間門市" onClick={() => removeStore(s)}>✕</button>}
                        </td>
                        {s.hours.map((v, d) => {
                          if (snapping && cSpan[d][ri] === 0) return null;
                          const c = cellColor(v, b.presets);
                          const editing = edit && edit.id === s.id && edit.d === d;
                          const old = !snapping && s.last && s.last[d] !== v ? s.last[d] : null;
                          return (
                            <td key={d} className="sp-td" rowSpan={snapping ? cSpan[d][ri] : undefined}>
                              {editing ? (
                                <input ref={editRef} className="input sp-edit" value={edit.text}
                                  onChange={(e) => setEdit({ ...edit, text: e.target.value })}
                                  onKeyDown={(e) => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEdit(null); }}
                                  onBlur={commitEdit} />
                              ) : (
                                <div className={`sp-cell${v ? "" : " empty"}`} style={{ background: c.bg, color: c.fg }}
                                  onPointerDown={ro ? undefined : (e) => {
                                    e.preventDefault();
                                    if (brush === TYPE) { setEdit({ id: s.id, d, text: v }); return; }
                                    painting.current = true; paint(s.id, d, brush);
                                  }}
                                  onPointerEnter={ro ? undefined : () => { if (painting.current && brush !== TYPE) paint(s.id, d, brush); }}>
                                  {cellBody(v)}
                                  {old != null && <div className="sp-old">{old ? lines(old).join("、") : "（空白）"}</div>}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {!editing ? null : adding ? (
        <div className="sp-add">
          <select className="select" value={adding.city} onChange={(e) => setAdding({ ...adding, city: e.target.value })}>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input className="input" placeholder="行政區" value={adding.district} onChange={(e) => setAdding({ ...adding, district: e.target.value })} style={{ width: 90 }} />
          <input className="input" placeholder="店號" value={adding.code} onChange={(e) => setAdding({ ...adding, code: e.target.value })} style={{ width: 70 }} />
          <input className="input" placeholder="門市名稱" value={adding.name} onChange={(e) => setAdding({ ...adding, name: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") addStore(); }} style={{ width: 100 }} />
          <button className="btn sm primary" onClick={addStore}>加入</button>
          <button className="btn sm" onClick={() => setAdding(null)}>取消</button>
        </div>
      ) : (
        <button className="btn sm" style={{ marginTop: 10 }} onClick={() => setAdding({ city: CITY_ORDER[0], district: "", code: "", name: "" })}>＋ 新增門市</button>
      )}
    </section>
  );
}
