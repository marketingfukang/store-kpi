"use server";

import { revalidatePath } from "next/cache";
import { assertUser } from "@/lib/auth";
import { sql, type Tx } from "@/lib/db";
import { ensureMonth } from "@/lib/data";
import { daysInMonth, isMonth, monthStart } from "@/lib/dates";
import type { PosRow, TrafficRow } from "@/lib/parsers";

export type ImportResult = { ok: true; message: string } | { ok: false; error: string };

function checkPeriod(month: string, asOf: string | null): string | null {
  if (!isMonth(month)) return "月份格式錯誤";
  if (asOf == null) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || asOf.slice(0, 7) !== month) return "截止日必須在選擇的月份內";
  if (Number(asOf.slice(8, 10)) > daysInMonth(month)) return "截止日錯誤";
  return null;
}

async function storeMap() {
  const rows = await sql<{ id: number; code: string }[]>`select id, code from stores`;
  return new Map(rows.map((r) => [r.code, r.id]));
}

function unknownStores(codes: string[], map: Map<string, number>) {
  const miss = [...new Set(codes.filter((c) => !map.has(c)))];
  return miss.length ? `系統裡沒有這些店號：${miss.join("、")}，請先到「設定 → 門市」新增` : null;
}

/** 同月份、同截止日、同種類的舊上傳會被取代 */
async function newUpload(tx: Tx, kind: string, month: string, asOf: string | null, fileName: string, rowCount: number, userId: string, summary: object, bonusItemId: number | null = null) {
  if (kind === "bonus_item") {
    await tx`delete from uploads where kind = 'bonus_item' and month = ${monthStart(month)} and bonus_item_id = ${bonusItemId}`;
  } else {
    await tx`delete from uploads where kind = ${kind} and month = ${monthStart(month)} and as_of = ${asOf}`;
  }
  const [u] = await tx<{ id: number }[]>`
    insert into uploads (kind, month, as_of, bonus_item_id, file_name, row_count, summary, uploaded_by)
    values (${kind}, ${monthStart(month)}, ${asOf}, ${bonusItemId}, ${fileName}, ${rowCount}, ${sql.json(summary as never)}, ${userId})
    returning id`;
  return u.id;
}

// ---------------------------------------------------------------- POS 收銀員報表

export async function importPos(month: string, asOf: string, fileName: string, rows: PosRow[]): Promise<ImportResult> {
  try {
    const user = await assertUser();
    const bad = checkPeriod(month, asOf);
    if (bad) return { ok: false, error: bad };
    if (!rows.length) return { ok: false, error: "沒有資料可以匯入" };
    const stores = await storeMap();
    const miss = unknownStores(rows.map((r) => r.storeCode), stores);
    if (miss) return { ok: false, error: miss };

    await ensureMonth(month);
    let created: string[] = [];
    await sql.begin(async (tx) => {
      const id = await newUpload(tx, "pos_cashier", month, asOf, fileName, rows.length, user.id, {
        gp: rows.reduce((a, r) => a + r.gp, 0),
      });
      const data = rows.map((r) => ({
        upload_id: id, store_id: stores.get(r.storeCode)!, emp_code: r.empCode, emp_name: r.empName || null,
        transactions: r.transactions == null ? null : Math.round(r.transactions), sales: r.sales, gross_profit: r.gp,
      }));
      for (let i = 0; i < data.length; i += 500) {
        await tx`insert into pos_cashier_rows ${tx(data.slice(i, i + 500), "upload_id", "store_id", "emp_code", "emp_name", "transactions", "sales", "gross_profit")}`;
      }

      // 名冊裡沒有的員編：自動加入（先不計獎），暫定歸屬毛利最高的門市，標示待補資料
      const known = await tx<{ code: string }[]>`
        select code from employees union select alias_code from employee_aliases`;
      const knownSet = new Set(known.map((k) => k.code));
      const fresh = new Map<string, { name: string; best: string; bestGp: number; gp: Map<string, number> }>();
      for (const r of rows) {
        if (knownSet.has(r.empCode)) continue;
        const f = fresh.get(r.empCode) ?? { name: r.empName || r.empCode, best: r.storeCode, bestGp: -Infinity, gp: new Map() };
        const g = (f.gp.get(r.storeCode) ?? 0) + r.gp;
        f.gp.set(r.storeCode, g);
        if (g > f.bestGp) { f.best = r.storeCode; f.bestGp = g; }
        fresh.set(r.empCode, f);
      }
      for (const [code, f] of fresh) {
        const [e] = await tx<{ id: number }[]>`insert into employees (code, name) values (${code}, ${f.name}) returning id`;
        await tx`
          insert into employee_months (employee_id, month, store_id, level, eligible, needs_review)
          values (${e.id}, ${monthStart(month)}, ${stores.get(f.best)!}, 1, false, true)`;
        created.push(`${code} ${f.name}`);
      }
    });
    revalidatePath("/", "layout");
    const extra = created.length ? `；名冊新增 ${created.length} 人（待補資料）` : "";
    return { ok: true, message: `已匯入 2B個人績效統計 ${rows.length} 列（截至 ${asOf.slice(5).replace("-", "/")}）${extra}` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

// ---------------------------------------------------------------- 門市來客數報表

export async function importTraffic(month: string, asOf: string, fileName: string, rows: TrafficRow[]): Promise<ImportResult> {
  try {
    const user = await assertUser();
    const bad = checkPeriod(month, asOf);
    if (bad) return { ok: false, error: bad };
    if (!rows.length) return { ok: false, error: "沒有資料可以匯入" };
    const stores = await storeMap();
    const miss = unknownStores(rows.map((r) => r.storeCode), stores);
    if (miss) return { ok: false, error: miss };
    await sql.begin(async (tx) => {
      const id = await newUpload(tx, "store_traffic", month, asOf, fileName, rows.length, user.id, {
        customers: rows.reduce((a, r) => a + r.customers, 0),
      });
      const data = rows.map((r) => ({ upload_id: id, store_id: stores.get(r.storeCode)!, customers: r.customers, sales: r.sales, gross_profit: r.gp }));
      await tx`insert into store_traffic_rows ${tx(data, "upload_id", "store_id", "customers", "sales", "gross_profit")}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: `已匯入門市來客數 ${rows.length} 家` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

// ---------------------------------------------------------------- 加購交易明細

export async function importAddon(month: string, asOf: string, fileName: string, counts: Record<string, number>, totalRows: number): Promise<ImportResult> {
  try {
    const user = await assertUser();
    const bad = checkPeriod(month, asOf);
    if (bad) return { ok: false, error: bad };
    const codes = Object.keys(counts);
    if (!codes.length) return { ok: false, error: "沒有資料可以匯入" };
    const stores = await storeMap();
    const miss = unknownStores(codes, stores);
    if (miss) return { ok: false, error: miss };
    const unique = Object.values(counts).reduce((a, v) => a + v, 0);
    await sql.begin(async (tx) => {
      const id = await newUpload(tx, "addon", month, asOf, fileName, totalRows, user.id, { unique });
      const data = codes.map((c) => ({ upload_id: id, store_id: stores.get(c)!, invoices: counts[c] }));
      await tx`insert into addon_rows ${tx(data, "upload_id", "store_id", "invoices")}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: `已匯入 2B有加價購的銷售明細：${totalRows.toLocaleString()} 列，去重後 ${unique.toLocaleString()} 張發票` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

// ---------------------------------------------------------------- 獎金檔

export async function importBonusFile(month: string, itemId: number, fileName: string, amounts: Record<string, number>): Promise<ImportResult> {
  try {
    const user = await assertUser();
    const bad = checkPeriod(month, null);
    if (bad) return { ok: false, error: bad };
    const codes = Object.keys(amounts);
    if (!codes.length) return { ok: false, error: "沒有資料可以匯入" };
    const map = await sql<{ code: string; id: number }[]>`
      select code, id from employees union all select alias_code, employee_id from employee_aliases`;
    const idOf = new Map(map.map((m) => [m.code, m.id]));
    const unknown = codes.filter((c) => !idOf.has(c));
    if (unknown.length) {
      return { ok: false, error: `名冊裡找不到這些工號：${unknown.join("、")}。請先到「人員名冊」新增，再重新上傳。` };
    }
    const merged = new Map<number, number>();
    for (const c of codes) merged.set(idOf.get(c)!, (merged.get(idOf.get(c)!) ?? 0) + amounts[c]);
    const total = [...merged.values()].reduce((a, v) => a + v, 0);
    await sql.begin(async (tx) => {
      await newUpload(tx, "bonus_item", month, null, fileName, codes.length, user.id, { total }, itemId);
      await tx`delete from bonus_amounts where month = ${monthStart(month)} and item_id = ${itemId}`;
      const data = [...merged].map(([employee_id, amount]) => ({ month: monthStart(month), item_id: itemId, employee_id, amount: Math.round(amount) }));
      await tx`insert into bonus_amounts ${tx(data, "month", "item_id", "employee_id", "amount")}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: `已匯入 ${merged.size} 人，共 ${Math.round(total).toLocaleString()} 元` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

/** 刪除一筆上傳（例如貼錯月份） */
export async function deleteUpload(id: number): Promise<ImportResult> {
  try {
    await assertUser();
    const [u] = await sql<{ kind: string; month: string; bonus_item_id: number | null }[]>`select kind, month, bonus_item_id from uploads where id = ${id}`;
    if (!u) return { ok: false, error: "找不到這筆上傳" };
    await sql.begin(async (tx) => {
      if (u.kind === "bonus_item") await tx`delete from bonus_amounts where month = ${u.month} and item_id = ${u.bonus_item_id}`;
      await tx`delete from uploads where id = ${id}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: "已刪除" };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
