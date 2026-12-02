// 報表解析（瀏覽器與伺服器共用，不碰資料庫）
// 支援：上傳 .xlsx／.csv 解析出的表格，或從 Excel 直接複製貼上的文字。

export type Cell = string | number | boolean | Date | null | undefined;
export type Grid = Cell[][];

// ---------------------------------------------------------------- 基本工具

export function text(v: Cell): string {
  if (v == null) return "";
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).trim();
}

/** 數字：容許千分位、$、NT$、%（回傳 0.0736 這種比例）、會計括號負數 */
export function num(v: Cell): number | null {
  if (v == null || v === "") return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  let s = String(v).replace(/[,\s$元]|NT/gi, "");
  if (s === "" || s === "-" || s === "—") return null;
  let pct = false;
  if (s.endsWith("%")) { pct = true; s = s.slice(0, -1); }
  s = s.replace(/^\((.*)\)$/, "-$1");
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  return pct ? n / 100 : n;
}

/** 從「[ 0054B ] 永華藥局」「0054B-永華藥局」「0054」「54」取出四碼店號 */
export function storeCodeOf(v: Cell): string | null {
  const s = text(v);
  if (!s) return null;
  const m = s.match(/\[\s*(\d{1,4})[A-Za-z]*\s*\]/) ?? s.match(/^(\d{1,4})[A-Za-z]*(?:\s*[-－_ ]|$)/);
  return m ? m[1].padStart(4, "0") : null;
}

const TOTAL_ROW = /合計|總計|小計|total/i;

/** 貼上的文字：Excel 複製會用 Tab 分隔；沒有 Tab 就當 CSV */
export function parsePaste(raw: string): Grid {
  const content = raw.replace(/^﻿/, "");
  if (content.includes("\t")) {
    return content.split(/\r?\n/).filter((l) => l.trim() !== "").map((l) => l.split("\t"));
  }
  return parseCsv(content);
}

export function parseCsv(content: string): Grid {
  const rows: Grid = [];
  let row: Cell[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < content.length; i++) {
    const c = content[i];
    if (quoted) {
      if (c === '"' && content[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && content[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((c) => text(c) !== ""));
}

/** CSV 檔可能是 UTF-8 或 Big5（台灣 Excel 另存 CSV 常見） */
export function decodeCsvBytes(buf: ArrayBuffer): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf).replace(/^﻿/, "");
  } catch {
    return new TextDecoder("big5").decode(buf);
  }
}

const norm = (v: Cell) => text(v).replace(/[\s（）()]/g, "").toLowerCase();

/** 在前 10 列找標題列：每組別名至少要有一個欄位符合 */
function findHeader(grid: Grid, need: Record<string, string[]>, optional: Record<string, string[]> = {}) {
  for (let r = 0; r < Math.min(grid.length, 10); r++) {
    const cells = (grid[r] ?? []).map(norm);
    const col: Record<string, number> = {};
    let ok = true;
    for (const [key, aliases] of Object.entries(need)) {
      const i = cells.findIndex((c) => aliases.some((a) => c === a || c.includes(a)));
      if (i < 0) { ok = false; break; }
      col[key] = i;
    }
    if (!ok) continue;
    for (const [key, aliases] of Object.entries(optional)) {
      const i = cells.findIndex((c) => aliases.some((a) => c === a || c.includes(a)));
      if (i >= 0) col[key] = i;
    }
    return { row: r, col };
  }
  return null;
}

export type RowError = { row: number; message: string };

// ---------------------------------------------------------------- POS 收銀員報表

export type PosRow = { storeCode: string; empCode: string; empName: string; transactions: number | null; sales: number | null; gp: number };
export type PosParse = { rows: PosRow[]; errors: RowError[]; skipped: number; storeCodes: string[] };

export function parsePosCashier(grid: Grid): PosParse {
  const h = findHeader(
    grid,
    { store: ["門市別", "門市"], code: ["收銀代號", "收銀員代號", "員編"], gp: ["毛利"] },
    { name: ["收銀員姓名", "姓名"], tx: ["交易次數"], sales: ["銷售金額"] },
  );
  if (!h) throw new Error("找不到標題列：需要「門市別」「收銀代號」「毛利」欄位，請確認是 2B個人績效統計");
  // 「毛利」會同時符合「毛利」「毛利佔比」「毛利率」，取完全等於「毛利」的那一欄
  const header = grid[h.row].map(norm);
  const gpCol = header.findIndex((c) => c === "毛利");
  if (gpCol >= 0) h.col.gp = gpCol;

  const out: PosParse = { rows: [], errors: [], skipped: 0, storeCodes: [] };
  for (let i = h.row + 1; i < grid.length; i++) {
    const r = grid[i] ?? [];
    const storeText = text(r[h.col.store]);
    if (!storeText && !text(r[h.col.code])) { out.skipped++; continue; }
    if (TOTAL_ROW.test(storeText) || TOTAL_ROW.test(text(r[0]))) { out.skipped++; continue; }
    const storeCode = storeCodeOf(storeText);
    const empCode = text(r[h.col.code]).toUpperCase();
    const gp = num(r[h.col.gp]);
    if (!storeCode) { out.errors.push({ row: i + 1, message: `看不懂門市「${storeText}」` }); continue; }
    if (!empCode) { out.errors.push({ row: i + 1, message: "缺少收銀代號" }); continue; }
    if (gp == null) { out.errors.push({ row: i + 1, message: `毛利「${text(r[h.col.gp])}」不是數字` }); continue; }
    out.rows.push({
      storeCode, empCode, empName: h.col.name != null ? text(r[h.col.name]) : "",
      transactions: h.col.tx != null ? num(r[h.col.tx]) : null,
      sales: h.col.sales != null ? num(r[h.col.sales]) : null,
      gp,
    });
  }
  out.storeCodes = [...new Set(out.rows.map((r) => r.storeCode))].sort();
  return out;
}

// ---------------------------------------------------------------- 門市來客數報表

export type TrafficRow = { storeCode: string; customers: number; sales: number | null; gp: number | null; period: string | null };
export type TrafficParse = { rows: TrafficRow[]; errors: RowError[]; skipped: number; periods: string[] };

export function parseStoreTraffic(grid: Grid): TrafficParse {
  const h = findHeader(
    grid,
    { store: ["門市"], customers: ["總來客數", "來客數"] },
    { sales: ["總金額"], gp: ["毛利"], period: ["日期區間"] },
  );
  if (!h) throw new Error("找不到標題列：需要「門市」「總來客數」欄位，請確認是 2B營業收入統計");
  const header = grid[h.row].map(norm);
  const gpCol = header.findIndex((c) => c === "毛利");
  if (gpCol >= 0) h.col.gp = gpCol; else delete h.col.gp;

  const out: TrafficParse = { rows: [], errors: [], skipped: 0, periods: [] };
  for (let i = h.row + 1; i < grid.length; i++) {
    const r = grid[i] ?? [];
    const storeText = text(r[h.col.store]);
    if (!storeText || TOTAL_ROW.test(storeText) || TOTAL_ROW.test(text(r[0]))) { out.skipped++; continue; }
    const storeCode = storeCodeOf(storeText);
    const customers = num(r[h.col.customers]);
    if (!storeCode) { out.errors.push({ row: i + 1, message: `看不懂門市「${storeText}」` }); continue; }
    if (customers == null) { out.errors.push({ row: i + 1, message: "總來客數不是數字" }); continue; }
    out.rows.push({
      storeCode, customers: Math.round(customers),
      sales: h.col.sales != null ? num(r[h.col.sales]) : null,
      gp: h.col.gp != null ? num(r[h.col.gp]) : null,
      period: h.col.period != null ? text(r[h.col.period]) || null : null,
    });
  }
  out.periods = [...new Set(out.rows.map((r) => r.period).filter((p): p is string => !!p))];
  return out;
}

// ---------------------------------------------------------------- 加購交易明細

export type AddonParse = { counts: Record<string, number>; totalRows: number; uniqueInvoices: number; errors: RowError[]; skipped: number };

/** 依「店號＋發票編號」去重，算出每店加購發票數 */
export function parseAddon(grid: Grid): AddonParse {
  const h = findHeader(grid, { store: ["門市代號", "門市", "店號"], invoice: ["發票"] });
  if (!h) throw new Error("找不到標題列：需要「門市代號」「發票編號」欄位，請確認是 2B有加價購的銷售明細");
  const seen = new Set<string>();
  const out: AddonParse = { counts: {}, totalRows: 0, uniqueInvoices: 0, errors: [], skipped: 0 };
  for (let i = h.row + 1; i < grid.length; i++) {
    const r = grid[i] ?? [];
    const storeText = text(r[h.col.store]);
    const inv = text(r[h.col.invoice]).toUpperCase();
    if (!storeText && !inv) { out.skipped++; continue; }
    if (TOTAL_ROW.test(storeText)) { out.skipped++; continue; }
    // 標題可能有兩列，第二列也是文字
    if (/門市|發票/.test(storeText) || /發票/.test(inv)) { out.skipped++; continue; }
    const code = storeCodeOf(storeText);
    if (!code) { out.errors.push({ row: i + 1, message: `看不懂門市「${storeText}」` }); continue; }
    if (!inv) { out.errors.push({ row: i + 1, message: "缺少發票編號" }); continue; }
    out.totalRows++;
    const key = `${code}|${inv}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.counts[code] = (out.counts[code] ?? 0) + 1;
  }
  out.uniqueInvoices = seen.size;
  return out;
}

// ---------------------------------------------------------------- 獎金檔（單品獎金匯入格式）

export type BonusFileParse = { amounts: Record<string, number>; rows: number; total: number; errors: RowError[]; skipped: number };

/** 依工號加總金額（美妝＋單品會加在一起） */
export function parseBonusFile(grid: Grid): BonusFileParse {
  const h = findHeader(grid, { code: ["工號", "員編"], amount: ["金額"] });
  if (!h) throw new Error("找不到標題列：需要「工號」「金額」欄位，請確認是單品獎金匯入格式");
  const out: BonusFileParse = { amounts: {}, rows: 0, total: 0, errors: [], skipped: 0 };
  for (let i = h.row + 1; i < grid.length; i++) {
    const r = grid[i] ?? [];
    const code = text(r[h.col.code]).toUpperCase();
    const amt = num(r[h.col.amount]);
    if (!code && amt == null) { out.skipped++; continue; }
    if (TOTAL_ROW.test(code)) { out.skipped++; continue; }
    if (!code) { out.errors.push({ row: i + 1, message: "缺少工號" }); continue; }
    if (amt == null) { out.errors.push({ row: i + 1, message: `工號 ${code} 的金額不是數字` }); continue; }
    out.rows++;
    out.amounts[code] = (out.amounts[code] ?? 0) + amt;
    out.total += amt;
  }
  return out;
}
