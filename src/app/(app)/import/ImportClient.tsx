"use client";

import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  decodeCsvBytes, parseAddon, parseBonusFile, parseCsv, parsePaste, parsePosCashier, parseStoreTraffic,
  type AddonParse, type BonusFileParse, type Grid, type PosParse, type TrafficParse,
} from "@/lib/parsers";
import { fmtInt, fmtMoney } from "@/lib/format";
import { BadIcon, OkIcon, TodoIcon } from "@/components/ui";
import { deleteUpload, importAddon, importBonusFile, importPos, importTraffic, type ImportResult } from "./actions";

export type UploadRow = {
  id: number; kind: string; as_of: string | null; bonus_item_id: number | null; file_name: string | null;
  row_count: number; summary: Record<string, number> | null; created: string; by: string | null;
  region: string | null; mine: boolean;
};

type Kind = "pos" | "traffic" | "addon" | `bonus:${number}`;
type Parsed =
  | { kind: "pos"; data: PosParse }
  | { kind: "traffic"; data: TrafficParse }
  | { kind: "addon"; data: AddonParse }
  | { kind: "bonus"; data: BonusFileParse };

const KIND_DB: Record<string, string> = { pos: "pos_cashier", traffic: "store_traffic", addon: "addon" };
const md = (d: string | null) => (d ? `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}` : "");

export function ImportClient(props: {
  month: string; defaultAsOf: string; lastDay: string;
  stores: { code: string; name: string }[]; knownCodes: string[];
  bonusItems: { id: number; label: string }[]; uploads: UploadRow[]; initialKind?: string;
  scopeLabel: string; canImport: boolean; scopeCodes: string[];
}) {
  const { month, stores, bonusItems, uploads } = props;
  const router = useRouter();
  const cards: { kind: Kind; title: string; desc: string }[] = [
    { kind: "pos", title: "2B個人績效統計", desc: "門市毛利、個人跨店毛利" },
    { kind: "traffic", title: "2B營業收入統計", desc: "總來客數（加購率分母）" },
    { kind: "addon", title: "2B有加價購的銷售明細", desc: "店號＋發票編號，自動去重" },
    ...bonusItems.map((b) => ({ kind: `bonus:${b.id}` as Kind, title: b.label, desc: "經理提供的獎金檔（工號＋金額）" })),
  ];
  const [kind, setKind] = useState<Kind>((cards.find((c) => c.kind === props.initialKind)?.kind) ?? "pos");
  const [asOf, setAsOf] = useState(props.defaultAsOf);
  const [mode, setMode] = useState<"file" | "paste">("file");
  const [paste, setPaste] = useState("");
  const [fileName, setFileName] = useState("");
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const storeName = useMemo(() => new Map(stores.map((s) => [s.code, s.name])), [stores]);
  const known = useMemo(() => new Set(props.knownCodes), [props.knownCodes]);

  const latest = (k: Kind) => {
    if (k.startsWith("bonus:")) return uploads.find((u) => u.kind === "bonus_item" && u.bonus_item_id === Number(k.slice(6)));
    return uploads.filter((u) => u.kind === KIND_DB[k]).sort((a, b) => (b.as_of ?? "").localeCompare(a.as_of ?? ""))[0];
  };

  const reset = () => {
    setParsed(null); setError(null); setFileName(""); setPaste("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const runParse = (grid: Grid, name: string) => {
    setError(null); setResult(null); setFileName(name);
    try {
      if (kind === "pos") setParsed({ kind: "pos", data: parsePosCashier(grid) });
      else if (kind === "traffic") setParsed({ kind: "traffic", data: parseStoreTraffic(grid) });
      else if (kind === "addon") setParsed({ kind: "addon", data: parseAddon(grid) });
      else setParsed({ kind: "bonus", data: parseBonusFile(grid) });
    } catch (e) {
      setParsed(null);
      setError((e as Error).message);
    }
  };

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try {
      const lower = f.name.toLowerCase();
      let grid: Grid;
      if (lower.endsWith(".csv") || lower.endsWith(".txt")) grid = parseCsv(decodeCsvBytes(await f.arrayBuffer()));
      else if (lower.endsWith(".xlsx")) {
        const { readSheet } = await import("read-excel-file/browser");
        grid = (await readSheet(f)) as Grid;
      } else if (lower.endsWith(".xls")) {
        throw new Error("舊版 .xls 無法直接讀取：請在 Excel 打開後全選複製，改用「直接貼上」，或另存成 .xlsx");
      } else throw new Error("請選擇 .xlsx 或 .csv 檔");
      runParse(grid, f.name);
    } catch (e) {
      setParsed(null);
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const unknownStores = (codes: string[]) => [...new Set(codes.filter((c) => !storeName.has(c)))];
  // 範圍外（其他區）的門市：匯入時會略過
  const outside = (codes: string[]) => [...new Set(codes.filter((c) => storeName.has(c) && !props.scopeCodes.includes(c)))];
  const outsideNote = (codes: string[]) => {
    const o = outside(codes);
    return o.length ? <div className="muted small">⚠ 有 {o.length} 家不是{props.scopeLabel}的門市（{o.slice(0, 6).map((c) => storeName.get(c)).join("、")}{o.length > 6 ? "…" : ""}），匯入時會略過。</div> : null;
  };

  const commit = async () => {
    if (!parsed) return;
    setBusy(true); setResult(null);
    const name = fileName || "貼上的資料";
    let r: ImportResult;
    if (parsed.kind === "pos") r = await importPos(month, asOf, name, parsed.data.rows);
    else if (parsed.kind === "traffic") r = await importTraffic(month, asOf, name, parsed.data.rows);
    else if (parsed.kind === "addon") r = await importAddon(month, asOf, name, parsed.data.counts, parsed.data.totalRows);
    else r = await importBonusFile(month, Number(kind.slice(6)), name, parsed.data.amounts);
    setBusy(false);
    setResult(r);
    if (r.ok) { reset(); router.refresh(); }
  };

  const needsAsOf = !kind.startsWith("bonus:");
  const current = cards.find((c) => c.kind === kind)!;

  // ---------- 預覽 ----------
  let preview: React.ReactNode = null;
  let blockers: string[] = [];
  let rowErrors: { row: number; message: string }[] = [];
  if (parsed?.kind === "pos") {
    const d = parsed.data;
    rowErrors = d.errors;
    const miss = unknownStores(d.storeCodes);
    if (miss.length) blockers.push(`系統裡沒有這些店號：${miss.join("、")}（請先到設定新增門市）`);
    const byStore = new Map<string, { gp: number; tx: number; people: Set<string> }>();
    for (const r of d.rows) {
      const s = byStore.get(r.storeCode) ?? { gp: 0, tx: 0, people: new Set() };
      s.gp += r.gp; s.tx += r.transactions ?? 0; s.people.add(r.empCode);
      byStore.set(r.storeCode, s);
    }
    const fresh = [...new Map(d.rows.filter((r) => !known.has(r.empCode)).map((r) => [r.empCode, r.empName])).entries()];
    const total = d.rows.reduce((a, r) => a + r.gp, 0);
    preview = (
      <>
        <div className="row small" style={{ gap: "4px 18px" }}>
          <span>共 <b className="num">{d.rows.length}</b> 列</span>
          <span><b className="num">{byStore.size}</b> 家門市</span>
          <span>毛利合計 <b className="num">{fmtMoney(total)}</b></span>
          {d.skipped > 0 && <span className="muted">略過空白／合計列 {d.skipped} 列</span>}
        </div>
        {fresh.length > 0 && (
          <div className="notice warn small">
            名冊裡沒有的員編 {fresh.length} 位，匯入後會自動加入名冊並標示「待補資料」：
            {fresh.map(([c, n]) => `${c} ${n}`).join("、")}
          </div>
        )}
        <StoreTable
          head={["門市", "人數", "交易次數", "毛利合計"]}
          rows={[...byStore].sort().map(([c, s]) => [c, s.people.size, fmtInt(s.tx), fmtMoney(s.gp)])}
          storeName={storeName}
        />
      </>
    );
  } else if (parsed?.kind === "traffic") {
    const d = parsed.data;
    rowErrors = d.errors;
    const miss = unknownStores(d.rows.map((r) => r.storeCode));
    if (miss.length) blockers.push(`系統裡沒有這些店號：${miss.join("、")}`);
    const wrong = d.periods.filter((p) => /^\d{6}$/.test(p) && p !== month.replace("-", ""));
    preview = (
      <>
        <div className="row small" style={{ gap: "4px 18px" }}>
          <span><b className="num">{d.rows.length}</b> 家門市</span>
          <span>總來客數 <b className="num">{fmtInt(d.rows.reduce((a, r) => a + r.customers, 0))}</b></span>
          {d.periods.length > 0 && <span className="muted">報表日期區間：{d.periods.join("、")}</span>}
        </div>
        {wrong.length > 0 && <div className="notice warn small">報表的日期區間是 {wrong.join("、")}，跟目前選的 {month} 不同，請確認沒有選錯月份。</div>}
        <StoreTable head={["門市", "總來客數", "毛利"]} rows={d.rows.map((r) => [r.storeCode, fmtInt(r.customers), fmtMoney(r.gp)])} storeName={storeName} />
      </>
    );
  } else if (parsed?.kind === "addon") {
    const d = parsed.data;
    rowErrors = d.errors;
    const miss = unknownStores(Object.keys(d.counts));
    if (miss.length) blockers.push(`系統裡沒有這些店號：${miss.join("、")}`);
    preview = (
      <>
        <div className="row small" style={{ gap: "4px 18px" }}>
          <span>明細 <b className="num">{fmtInt(d.totalRows)}</b> 列</span>
          <span>去重後 <b className="num">{fmtInt(d.uniqueInvoices)}</b> 張發票</span>
          <span className="muted">（依「店號＋發票編號」去除重複）</span>
        </div>
        <StoreTable head={["門市", "加購發票數"]} rows={Object.entries(d.counts).sort().map(([c, n]) => [c, fmtInt(n)])} storeName={storeName} />
      </>
    );
  } else if (parsed?.kind === "bonus") {
    const d = parsed.data;
    rowErrors = d.errors;
    const miss = Object.keys(d.amounts).filter((c) => !known.has(c));
    if (miss.length) blockers.push(`名冊裡找不到這些工號：${miss.join("、")}（請先到人員名冊新增）`);
    preview = (
      <>
        <div className="row small" style={{ gap: "4px 18px" }}>
          <span><b className="num">{d.rows}</b> 列</span>
          <span><b className="num">{Object.keys(d.amounts).length}</b> 人（同工號已加總）</span>
          <span>金額合計 <b className="num">{fmtMoney(d.total)}</b></span>
        </div>
        <div className="muted small">重新匯入會整批取代這個月份這項獎金的金額。</div>
      </>
    );
  }

  if (!props.canImport) {
    return <div className="card empty"><b>這裡只能看，不能匯入</b><span>要匯入報表，請在上方選回自己的區域。</span></div>;
  }

  return (
    <>
      <div className="readonly-note" style={{ background: "#EEF3F5", borderColor: "#D3DEE3" }}>
        📥 匯入範圍：<b>{props.scopeLabel}</b>。檔案裡如果有其他區的門市，會自動略過，不會動到別區的資料；
        同一個截止日重新匯入，只會取代這次檔案裡有的門市。
      </div>
      <section className="card">
        <div className="card-head"><h2>本月報表狀態</h2><span className="muted small">點卡片選擇要匯入哪一份</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
          {cards.map((c) => {
            const u = latest(c.kind);
            const on = c.kind === kind;
            return (
              <button
                key={c.kind}
                onClick={() => { setKind(c.kind); reset(); setResult(null); }}
                style={{
                  textAlign: "left", border: `1.5px solid ${on ? "var(--primary)" : "var(--line)"}`, borderRadius: 12, padding: 12,
                  background: u ? "var(--good-wash)" : "#fff", cursor: "pointer", display: "grid", gap: 4,
                  boxShadow: on ? "0 0 0 3px var(--primary-wash)" : "none",
                }}
              >
                <span className="row" style={{ fontWeight: 600, gap: 6 }}>{u ? <OkIcon /> : <TodoIcon />}{c.title}</span>
                <span className="muted small">{u ? `${u.as_of ? `截至 ${md(u.as_of)}・` : ""}${u.created} 匯入${u.by ? `（${u.by}）` : ""}` : "尚未匯入"}</span>
                <span className="faint small">{c.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="card stack">
        <div className="row">
          <h2>匯入：{current.title}</h2>
          <span className="spacer" />
          {needsAsOf && (
            <label className="row small muted" style={{ gap: 6 }}>
              資料截止日
              <input
                type="date" className="input" value={asOf} min={`${month}-01`} max={props.lastDay}
                onChange={(e) => setAsOf(e.target.value)} style={{ height: 34 }}
              />
            </label>
          )}
          <div className="tabs" role="tablist">
            <button role="tab" aria-selected={mode === "file"} onClick={() => setMode("file")}>上傳檔案</button>
            <button role="tab" aria-selected={mode === "paste"} onClick={() => setMode("paste")}>直接貼上</button>
          </div>
        </div>
        {needsAsOf && (
          <div className="muted small">
            月底請選 {md(props.lastDay)}；月中（例如 10 日、20 日）選當天，系統會用截止日算天數與日均。不同截止日的資料會分開保存。
          </div>
        )}
        {kind === "pos" && (
          <div className="notice warn small">
            💡 小提醒：匯出 2B個人績效統計後，記得先在 Excel 的<b>「門市別」</b>欄位按<b>右鍵 →「解除資料群組設定」</b>，再上傳或複製貼上。
          </div>
        )}

        {mode === "file" ? (
          <label
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files[0]); }}
            style={{
              border: `1.5px dashed ${drag ? "var(--primary)" : "#CFC8BB"}`, background: drag ? "var(--primary-wash)" : "var(--soft)",
              borderRadius: 12, padding: "26px 16px", textAlign: "center", display: "grid", gap: 6, justifyItems: "center", cursor: "pointer",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--ink-2)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            <b>{fileName || "選擇檔案，或拖曳到這裡"}</b>
            <span className="muted small">支援 .xlsx、.csv（舊版 .xls 請改用「直接貼上」）</span>
            <input ref={fileRef} type="file" accept=".xlsx,.csv,.txt,.xls" hidden onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
        ) : (
          <div className="stack" style={{ gap: 8 }}>
            <textarea
              className="textarea" rows={8} value={paste} onChange={(e) => setPaste(e.target.value)}
              placeholder="在 Excel 選取整份報表（含標題列）→ 複製 → 貼到這裡"
            />
            <div className="row">
              <button className="btn" disabled={!paste.trim()} onClick={() => runParse(parsePaste(paste), "貼上的資料")}>檢查貼上的資料</button>
            </div>
          </div>
        )}

        {busy && <div className="notice">處理中…</div>}
        {error && <div className="notice error">{error}</div>}
        {result && <div className={`notice ${result.ok ? "ok" : "error"}`}>{result.ok ? `✓ ${result.message}` : result.error}</div>}

        {parsed && (
          <div className="stack" style={{ borderTop: "1px solid var(--grid)", paddingTop: 14 }}>
            {preview}
            {blockers.map((b) => <div key={b} className="notice error small"><BadIcon size={14} /> {b}</div>)}
            {parsed && parsed.kind !== "bonus" && outsideNote(parsed.kind === "pos" ? parsed.data.storeCodes : parsed.kind === "traffic" ? parsed.data.rows.map((r) => r.storeCode) : Object.keys(parsed.data.counts))}
            {rowErrors.length > 0 && (
              <details className="notice warn small">
                <summary>有 {rowErrors.length} 列看不懂，匯入時會略過（點開看明細）</summary>
                <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
                  {rowErrors.slice(0, 50).map((e, i) => <li key={i}>第 {e.row} 列：{e.message}</li>)}
                </ul>
              </details>
            )}
            <div className="row">
              <button className="btn primary" disabled={busy || blockers.length > 0} onClick={commit}>
                {rowErrors.length ? `略過錯誤列，確認匯入` : `確認匯入`}
                {needsAsOf ? `（截至 ${md(asOf)}）` : ""}
              </button>
              <button className="btn" onClick={reset} disabled={busy}>取消</button>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-head"><h2>本月匯入紀錄</h2></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>匯入時間</th><th>報表</th><th>截止日</th><th>檔案</th><th className="r">列數</th><th>區域・匯入者</th><th></th></tr></thead>
            <tbody>
              {uploads.map((u) => (
                <tr key={u.id}>
                  <td className="num">{u.created}</td>
                  <td>{u.kind === "bonus_item" ? bonusItems.find((b) => b.id === u.bonus_item_id)?.label ?? "獎金檔" : cards.find((c) => KIND_DB[c.kind] === u.kind)?.title}</td>
                  <td className="num">{md(u.as_of) || "—"}</td>
                  <td style={{ maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis" }} title={u.file_name ?? ""}>{u.file_name}</td>
                  <td className="r num">{fmtInt(u.row_count)}</td>
                  <td>{u.region ?? "全公司"}・{u.by ?? "—"}</td>
                  <td className="r">
                    {u.mine && <button
                      className="btn sm danger"
                      onClick={async () => {
                        if (!confirm("確定刪除這筆匯入？相關的數字會一起移除。")) return;
                        const r = await deleteUpload(u.id);
                        setResult(r);
                        router.refresh();
                      }}
                    >刪除</button>}
                  </td>
                </tr>
              ))}
              {uploads.length === 0 && <tr><td colSpan={7} className="muted" style={{ textAlign: "center", padding: 22 }}>這個月份還沒有匯入任何報表</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function StoreTable({ head, rows, storeName }: { head: string[]; rows: (string | number)[][]; storeName: Map<string, string> }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{head.map((h, i) => <th key={h} className={i ? "r" : ""}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={String(r[0])} className="zebra">
              <td className="store-cell">
                <span>{r[0]}</span>
                {storeName.get(String(r[0])) ? <b>{storeName.get(String(r[0]))}</b> : <b style={{ color: "var(--bad-text)" }}>（系統沒有這家店）</b>}
              </td>
              {r.slice(1).map((c, i) => <td key={i} className="r num">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
