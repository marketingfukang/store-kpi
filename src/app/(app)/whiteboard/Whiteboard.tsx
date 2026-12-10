"use client";

import { Fragment, useEffect, useRef, useState, useTransition } from "react";
import { WB_COLS, type WbColKey, type WbPerson, type Whiteboard as Board } from "@/lib/whiteboard-types";
import { flushSync } from "react-dom";
import { saveBlob, snap } from "@/lib/snap";
import { useRouter } from "next/navigation";
import { loadRegionGroup, removeWhiteboard, saveWhiteboard } from "./actions";

const uid = () => Math.random().toString(36).slice(2, 10);
const emptyCells = (): Record<WbColKey, WbPerson[]> => ({ night: [], early: [], late: [], other: [] });
const clone = (b: Board): Board => JSON.parse(JSON.stringify(b));

/**
 * 「黃意文 藥師 二階」「黃意文"藥師"」「黃意文（藥師）」→ 姓名＋標示＋考核階數。
 * 「二階」「2階」這種字會當成階數，其他的字當成標示。
 */
function parse(text: string): { name: string; note: string; level: string } {
  const tokens = text.replace(/["'“”「」()（）]/g, " ").trim().split(/\s+/).filter(Boolean);
  const name = (tokens.shift() ?? "").slice(0, 20);
  let level = "";
  const rest: string[] = [];
  for (const t of tokens) {
    const m = t.match(/^([零一二三0-3])階$/);
    if (m && !level) level = `${"零一二三"["0123".indexOf(m[1])] ?? m[1]}階`;
    else rest.push(t);
  }
  return { name, note: rest.join(" ").slice(0, 20), level };
}
const unparse = (p: WbPerson) => [p.name, p.note, p.level].filter(Boolean).join(" ");

/** 台灣時間「12/10 14:03」：伺服器和瀏覽器算出來一樣，避免畫面對不上 */
function twTime(iso: string) {
  const d = new Date(new Date(iso).getTime() + 8 * 3600_000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

type Pos = { g: number; s: number; c: WbColKey; i: number };
type Editing = { g: number; s: number; c: WbColKey; i: number | null; text: string };

/**
 * 人力白板：標題、門市、人員都是手打的文字，可以拖拉、刪改，按「儲存」才會存。
 * 跟名冊資料沒有連動。
 */
export function Whiteboard({ initial, regions, readOnly, deletable }: {
  initial: Board; regions: { id: number; name: string }[]; readOnly: boolean; deletable: boolean;
}) {
  const router = useRouter();
  const snapId = `wb-snap-${initial.key.replace(/[^a-z0-9]/g, "-")}`;
  const [saved, setSaved] = useState<Board>(initial);
  const [b, setB] = useState<Board>(() => clone(initial));
  const [dirty, setDirty] = useState(false);
  const [picked, setPicked] = useState<Pos | null>(null);
  const [drag, setDrag] = useState<Pos | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [edit, setEdit] = useState<Editing | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const editRef = useRef<HTMLInputElement>(null);
  const [snapping, setSnapping] = useState(false);   // 產生圖片中：隱藏按鈕、輸入框改成文字
  const ro = readOnly || snapping;

  // 有沒存的修改時，離開頁面前提醒
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);
  useEffect(() => { editRef.current?.focus(); }, [edit?.g, edit?.s, edit?.c, edit?.i]);

  const change = (f: (d: Board) => void) => { setB((cur) => { const d = clone(cur); f(d); return d; }); setDirty(true); setMsg(null); };

  const move = (from: Pos, g: number, s: number, c: WbColKey) => {
    if (from.g === g && from.s === s && from.c === c) return;
    change((d) => {
      const [p] = d.groups[from.g].stores[from.s].cells[from.c].splice(from.i, 1);
      if (p) d.groups[g].stores[s].cells[c].push(p);
    });
    setPicked(null);
  };

  const commitEdit = (again = false) => {
    if (!edit) return;
    const { name, note, level } = parse(edit.text);
    const e = edit;
    if (e.i == null) {
      if (name) change((d) => { d.groups[e.g].stores[e.s].cells[e.c].push({ id: uid(), name, note, level }); });
    } else {
      change((d) => {
        const list = d.groups[e.g].stores[e.s].cells[e.c];
        if (name) list[e.i!] = { ...list[e.i!], name, note, level }; else list.splice(e.i!, 1);
      });
    }
    setEdit(again ? { ...e, text: "" } : null);   // 新增時按 Enter：留著輸入框接著打下一個
  };

  const removePerson = (p: Pos) => { change((d) => { d.groups[p.g].stores[p.s].cells[p.c].splice(p.i, 1); }); setPicked(null); };

  const save = () => {
    setMsg({ ok: true, text: "儲存中…" });
    start(async () => {
      const r = await saveWhiteboard(b.key, b, saved.savedAt);
      if (r.ok) {
        setSaved(r.board); setB(clone(r.board)); setDirty(false);
        setMsg({ ok: true, text: "已儲存" });
      } else setMsg({ ok: false, text: r.error });
    });
  };

  const discard = () => {
    if (!confirm("放棄還沒儲存的修改，回到上次儲存的樣子？")) return;
    setB(clone(saved)); setDirty(false); setEdit(null); setPicked(null); setMsg(null);
  };

  // 下載成圖片（畫面上目前的樣子，包含還沒儲存的修改）
  const download = async () => {
    flushSync(() => { setPicked(null); setEdit(null); setSnapping(true); });
    try {
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const name = (b.title.trim() || "人力白板").replace(/[\\/:*?"<>|]/g, "-");
      saveBlob(await snap(snapId, 3), `${name}.png`);
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message || "產生圖片失敗" });
    } finally {
      setSnapping(false);
    }
  };

  const savedInfo = saved.savedAt
    ? `上次儲存 ${twTime(saved.savedAt)}${saved.savedBy ? `・${saved.savedBy}` : ""}`
    : "";

  const regionOn = (id: number) => b.groups.some((g) => g.regionId === id);
  const order = (g: { regionId?: number | null }) => { const i = regions.findIndex((r) => r.id === g.regionId); return i < 0 ? 999 : i; };
  const toggleRegion = (r: { id: number; name: string }, on: boolean) => {
    if (!on) {
      if (!confirm(`拿掉「${r.name}」這一塊？裡面的門市和人也會從這塊白板拿掉（按儲存後才生效）`)) return;
      change((d) => { d.groups = d.groups.filter((g) => g.regionId !== r.id); });
      return;
    }
    setMsg({ ok: true, text: `帶入${r.name}…` });
    start(async () => {
      const res = await loadRegionGroup(r.id);
      if (!res.ok || !res.group) { setMsg({ ok: false, text: res.ok ? "這個區沒有門市" : res.error }); return; }
      const g = res.group;
      change((d) => { d.groups = [...d.groups.filter((x) => x.regionId !== r.id), g].sort((x, y) => order(x) - order(y)); });
    });
  };

  const del = () => {
    if (!confirm(`刪除整塊白板「${b.title || "未命名"}」？刪除後不能復原`)) return;
    start(async () => {
      const r = await removeWhiteboard(b.key);
      if (!r.ok) { setMsg({ ok: false, text: r.error }); return; }
      setDirty(false);
      router.refresh();
    });
  };

  return (
    <section className="card wb">
      <div className="wb-head">
        <div style={{ flex: 1, minWidth: 260 }}>
          {readOnly
            ? <h2 className="wb-title-text">{b.title || "人力白板"}</h2>
            : <input className="wb-title" value={b.title} placeholder="輸入白板標題" maxLength={60}
                onChange={(e) => change((d) => { d.title = e.target.value; })} aria-label="白板標題" />}
        </div>
        <div className="row">
          {msg ? <span className={`saving${pending ? " busy" : ""}`} style={msg.ok ? undefined : { color: "var(--bad-text)" }}><i />{msg.text}</span>
            : dirty ? <span className="saving busy"><i />有修改還沒儲存</span>
            : <span className="muted small">{saved.savedAt ? savedInfo : "還沒儲存過（目前是照名冊帶入的人員）"}</span>}
          {!readOnly && dirty && <button className="btn sm" onClick={discard} disabled={pending}>放棄修改</button>}
          {!readOnly && deletable && <button className="btn sm danger" onClick={del} disabled={pending}>刪除白板</button>}
          <button className="btn sm" onClick={download} disabled={snapping}>{snapping ? "產生圖片中…" : "⤓ 下載圖片"}</button>
          {!readOnly && <button className="btn sm primary" onClick={save} disabled={(!dirty && !!saved.savedAt) || pending}>💾 儲存</button>}
        </div>
      </div>
      {!readOnly && (
        <div className="wb-regions">
          <span className="muted small">顯示的區：</span>
          {regions.map((r) => (
            <label key={r.id} className="wb-check">
              <input type="checkbox" checked={regionOn(r.id)} disabled={pending} onChange={(e) => toggleRegion(r, e.target.checked)} />
              {r.name}
            </label>
          ))}
        </div>
      )}

      <div className={`wb-sheet${snapping ? " wb-snapping" : ""}`} id={snapId}>
        {snapping && <div className="wb-snap-title"><b>{b.title || "人力白板"}</b><span>{savedInfo}</span></div>}
        <div className="table-wrap">
          <table className="wb-table">
            <thead><tr><th className="wb-store-th">門市</th>{WB_COLS.map((c) => <th key={c.key} className={`wb-th-${c.key}`}>{c.label}</th>)}</tr></thead>
            <tbody>
              {b.groups.map((g, gi) => <Fragment key={g.id}>{groupRows(gi)}</Fragment>)}
            </tbody>
          </table>
          {b.groups.length === 0 && <div className="muted small" style={{ padding: 14 }}>還沒有任何區，請在上面勾選要顯示的區</div>}
        </div>
      </div>
    </section>
  );

  // 區塊（例如阿棉區）的標題列＋各門市列
  function groupRows(gi: number) {
    const g = b.groups[gi];
    return (
      <>
        <tr className="wb-group">
          <td colSpan={WB_COLS.length + 1}>
            <div className="row" style={{ gap: 8 }}>
              {ro ? <b>{g.name}</b> : <input className="wb-input wb-group-name" value={g.name} placeholder="區塊名稱" maxLength={30}
                onChange={(e) => change((d) => { d.groups[gi].name = e.target.value; })} aria-label="區塊名稱" />}
              <span className="muted small">{g.stores.length} 間</span>
              {!ro && <button className="btn sm" onClick={() => change((d) => { d.groups[gi].stores.push({ id: uid(), name: "", cells: emptyCells() }); })}>＋ 新增門市</button>}
            </div>
          </td>
        </tr>
        {g.stores.map((st, si) => (
          <tr key={st.id}>
            <td className="wb-store">
              {ro ? <b>{st.name}</b> : (
                <div className="row" style={{ gap: 4, flexWrap: "nowrap" }}>
                  <input className="wb-input" value={st.name} placeholder="門市名稱" maxLength={30} autoFocus={!st.name}
                    onChange={(e) => change((d) => { d.groups[gi].stores[si].name = e.target.value; })} aria-label="門市名稱" />
                  <button className="wb-x" title="刪除這間門市" aria-label="刪除這間門市"
                    onClick={() => { if (confirm(`刪除「${st.name || "這一列"}」？這一列的人也會一起刪掉（按儲存後才生效）`)) change((d) => { d.groups[gi].stores.splice(si, 1); }); }}>✕</button>
                </div>
              )}
            </td>
            {WB_COLS.map(({ key: c }) => {
              const cellKey = `${gi}|${si}|${c}`;
              const list = st.cells[c];
              const target = !ro && (picked || drag);
              return (
                <td key={c} className={`wb-cell${over === cellKey ? " over" : ""}${picked && target ? " can-drop" : ""}`}
                  onClick={(e) => { if (picked && (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("wb-box"))) move(picked, gi, si, c); }}
                  onDragOver={(e) => { if (drag) { e.preventDefault(); setOver(cellKey); } }}
                  onDragLeave={() => setOver((o) => (o === cellKey ? null : o))}
                  onDrop={(e) => { e.preventDefault(); setOver(null); if (drag) move(drag, gi, si, c); setDrag(null); }}>
                  <div className="wb-box">
                  {list.map((p, i) => {
                    const pos: Pos = { g: gi, s: si, c, i };
                    const isEdit = edit && edit.g === gi && edit.s === si && edit.c === c && edit.i === i;
                    const isPicked = picked && picked.g === gi && picked.s === si && picked.c === c && picked.i === i;
                    if (isEdit) return <Fragment key={p.id}>{editBox()}</Fragment>;
                    return (
                      <span key={p.id} className={`wb-chip${isPicked ? " picked" : ""}`} draggable={!ro}
                        onDragStart={(e) => { setDrag(pos); e.dataTransfer.effectAllowed = "move"; }}
                        onDragEnd={() => { setDrag(null); setOver(null); }}
                        onClick={() => { if (ro) return; setEdit(null); setPicked(isPicked ? null : pos); }}>
                        <span className="wb-who"><b>{p.name}</b>{p.note && <small className="wb-note">{p.note}</small>}</span>{p.level && <span className="wb-level">{p.level}</span>}
                        {isPicked && (
                          <>
                            <button className="wb-mini" title="修改" onClick={(e) => { e.stopPropagation(); setPicked(null); setEdit({ g: gi, s: si, c, i, text: unparse(p) }); }}>✎</button>
                            <button className="wb-mini" title="刪除" onClick={(e) => { e.stopPropagation(); removePerson(pos); }}>✕</button>
                          </>
                        )}
                      </span>
                    );
                  })}
                  {edit && edit.g === gi && edit.s === si && edit.c === c && edit.i == null && editBox()}
                  {!ro && !(edit && edit.g === gi && edit.s === si && edit.c === c) && (
                    picked
                      ? (picked.g === gi && picked.s === si && picked.c === c ? null : <button className="wb-add drop" onClick={() => move(picked, gi, si, c)}>放這裡</button>)
                      : c === WB_COLS[WB_COLS.length - 1].key   // ＋ 只放在每列最後一格，打好再拖到正確的班別
                        ? <button className="wb-add" title="新增人員" onClick={() => setEdit({ g: gi, s: si, c, i: null, text: "" })}>＋</button>
                        : null
                  )}
                  </div>
                </td>
              );
            })}
          </tr>
        ))}
        {g.stores.length === 0 && <tr><td colSpan={WB_COLS.length + 1} className="muted small" style={{ padding: 10 }}>這個區塊沒有門市，按「＋ 新增門市」加一間</td></tr>}
      </>
    );
  }

  function editBox() {
    if (!edit) return null;
    return (
      <input ref={editRef} className="wb-input wb-edit" value={edit.text} placeholder="姓名 標示 階數" maxLength={42}
        onChange={(e) => setEdit({ ...edit, text: e.target.value })}
        onBlur={() => commitEdit()}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); commitEdit(edit.i == null); }
          if (e.key === "Escape") setEdit(null);
        }} />
    );
  }
}
