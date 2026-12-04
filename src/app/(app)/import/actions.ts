"use server";

import { revalidatePath } from "next/cache";
import { actionScope, assertBonus, assertEmployees, importRegionId, importStoreIds, type Scope } from "@/lib/scope";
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

const ROW_TABLE: Record<string, string> = { pos_cashier: "pos_cashier_rows", store_traffic: "store_traffic_rows", addon: "addon_rows" };

/**
 * 匯入範圍：督導＝自己區的門市；管理者＝上方選的區（全部區域＝全公司）。
 * 檔案裡範圍外的門市會略過，不會動到別區的資料。
 */
async function importScope(): Promise<{ sc: Scope; allowed: Set<number>; regionId: number | null }> {
  const sc = await actionScope();
  if (!sc.isAdmin && sc.user.region_id == null) throw new Error("你的帳號還沒有指派區域，請管理者到「設定 → 帳號」指派後再匯入");
  return { sc, allowed: importStoreIds(sc), regionId: importRegionId(sc) };
}

/** 依範圍過濾檔案裡的門市，回傳要匯入的列與被略過的門市名稱 */
function inScope<T>(rows: T[], codeOf: (r: T) => string, stores: Map<string, number>, allowed: Set<number>, sc: Scope) {
  const keep = rows.filter((r) => allowed.has(stores.get(codeOf(r))!));
  const skippedCodes = [...new Set(rows.filter((r) => !allowed.has(stores.get(codeOf(r))!)).map(codeOf))];
  const skipped = sc.stores.filter((s) => skippedCodes.includes(s.code)).map((s) => s.name);
  return { keep, skipped };
}
const skippedNote = (skipped: string[]) => skipped.length ? `；略過其他區 ${skipped.length} 家（${skipped.slice(0, 5).join("、")}${skipped.length > 5 ? "…" : ""}）` : "";

/**
 * 新增一筆上傳。POS／來客數／加購：同月份、同截止日的舊上傳裡「這次有的門市」會被取代，其他門市保留
 * （各區分別匯入不會互相蓋掉）。獎金檔：同月份、同項目、同範圍的舊上傳會被取代。
 */
async function newUpload(tx: Tx, kind: string, month: string, asOf: string | null, fileName: string, rowCount: number, userId: string, summary: object,
  opts: { storeIds?: number[]; regionId: number | null; bonusItemId?: number | null }) {
  const m = monthStart(month);
  if (kind === "bonus_item") {
    await tx`delete from uploads where kind = 'bonus_item' and month = ${m} and bonus_item_id = ${opts.bonusItemId ?? null}
      ${opts.regionId == null ? sql`` : sql`and region_id = ${opts.regionId}`}`;
  } else {
    const table = ROW_TABLE[kind];
    await tx`delete from ${tx(table)} where store_id = any(${opts.storeIds ?? []}::int[])
      and upload_id in (select id from uploads where kind = ${kind} and month = ${m} and as_of = ${asOf})`;
    await tx`delete from uploads u where kind = ${kind} and month = ${m} and as_of = ${asOf}
      and not exists (select 1 from ${tx(table)} r where r.upload_id = u.id)`;
  }
  const [u] = await tx<{ id: number }[]>`
    insert into uploads (kind, month, as_of, bonus_item_id, file_name, row_count, summary, uploaded_by, region_id)
    values (${kind}, ${m}, ${asOf}, ${opts.bonusItemId ?? null}, ${fileName}, ${rowCount}, ${sql.json(summary as never)}, ${userId}, ${opts.regionId})
    returning id`;
  return u.id;
}

// ---------------------------------------------------------------- POS 收銀員報表

export async function importPos(month: string, asOf: string, fileName: string, allRows: PosRow[]): Promise<ImportResult> {
  try {
    const { sc, allowed, regionId } = await importScope();
    assertBonus(sc);
    const user = sc.user;
    const bad = checkPeriod(month, asOf);
    if (bad) return { ok: false, error: bad };
    if (!allRows.length) return { ok: false, error: "沒有資料可以匯入" };
    const stores = await storeMap();
    const miss = unknownStores(allRows.map((r) => r.storeCode), stores);
    if (miss) return { ok: false, error: miss };
    const { keep: rows, skipped } = inScope(allRows, (r) => r.storeCode, stores, allowed, sc);
    if (!rows.length) return { ok: false, error: `檔案裡沒有${sc.label}的門市資料` };

    await ensureMonth(month);
    let created: string[] = [];
    await sql.begin(async (tx) => {
      const id = await newUpload(tx, "pos_cashier", month, asOf, fileName, rows.length, user.id, {
        gp: rows.reduce((a, r) => a + r.gp, 0),
      }, { storeIds: [...new Set(rows.map((r) => stores.get(r.storeCode)!))], regionId });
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
    return { ok: true, message: `已匯入 2B個人績效統計 ${rows.length} 列（截至 ${asOf.slice(5).replace("-", "/")}）${extra}${skippedNote(skipped)}` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

// ---------------------------------------------------------------- 門市來客數報表

export async function importTraffic(month: string, asOf: string, fileName: string, allRows: TrafficRow[]): Promise<ImportResult> {
  try {
    const { sc, allowed, regionId } = await importScope();
    const user = sc.user;
    const bad = checkPeriod(month, asOf);
    if (bad) return { ok: false, error: bad };
    if (!allRows.length) return { ok: false, error: "沒有資料可以匯入" };
    const stores = await storeMap();
    const miss = unknownStores(allRows.map((r) => r.storeCode), stores);
    if (miss) return { ok: false, error: miss };
    const { keep: rows, skipped } = inScope(allRows, (r) => r.storeCode, stores, allowed, sc);
    if (!rows.length) return { ok: false, error: `檔案裡沒有${sc.label}的門市資料` };
    await sql.begin(async (tx) => {
      const id = await newUpload(tx, "store_traffic", month, asOf, fileName, rows.length, user.id, {
        customers: rows.reduce((a, r) => a + r.customers, 0),
      }, { storeIds: [...new Set(rows.map((r) => stores.get(r.storeCode)!))], regionId });
      const data = rows.map((r) => ({ upload_id: id, store_id: stores.get(r.storeCode)!, customers: r.customers, sales: r.sales, gross_profit: r.gp }));
      await tx`insert into store_traffic_rows ${tx(data, "upload_id", "store_id", "customers", "sales", "gross_profit")}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: `已匯入 2B營業收入統計 ${rows.length} 家${skippedNote(skipped)}` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

// ---------------------------------------------------------------- 加購交易明細

export async function importAddon(month: string, asOf: string, fileName: string, allCounts: Record<string, number>, totalRows: number): Promise<ImportResult> {
  try {
    const { sc, allowed, regionId } = await importScope();
    const user = sc.user;
    const bad = checkPeriod(month, asOf);
    if (bad) return { ok: false, error: bad };
    const allCodes = Object.keys(allCounts);
    if (!allCodes.length) return { ok: false, error: "沒有資料可以匯入" };
    const stores = await storeMap();
    const miss = unknownStores(allCodes, stores);
    if (miss) return { ok: false, error: miss };
    const { keep: codes, skipped } = inScope(allCodes, (c) => c, stores, allowed, sc);
    if (!codes.length) return { ok: false, error: `檔案裡沒有${sc.label}的門市資料` };
    const counts = Object.fromEntries(codes.map((c) => [c, allCounts[c]]));
    const unique = Object.values(counts).reduce((a, v) => a + v, 0);
    await sql.begin(async (tx) => {
      const id = await newUpload(tx, "addon", month, asOf, fileName, totalRows, user.id, { unique },
        { storeIds: codes.map((c) => stores.get(c)!), regionId });
      const data = codes.map((c) => ({ upload_id: id, store_id: stores.get(c)!, invoices: counts[c] }));
      await tx`insert into addon_rows ${tx(data, "upload_id", "store_id", "invoices")}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: `已匯入 2B有加價購的銷售明細：去重後 ${unique.toLocaleString()} 張發票（${codes.length} 家）${skippedNote(skipped)}` };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "匯入失敗" };
  }
}

// ---------------------------------------------------------------- 獎金檔

export async function importBonusFile(month: string, itemId: number, fileName: string, amounts: Record<string, number>): Promise<ImportResult> {
  try {
    const { sc, allowed, regionId } = await importScope();
    const user = sc.user;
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
    // 督導：檔案裡的人必須是自己區的（本店在區內，或沒有本店的督導／支援）
    await assertEmployees(sc, [...merged.keys()], month);
    const m = monthStart(month);
    await sql.begin(async (tx) => {
      await newUpload(tx, "bonus_item", month, null, fileName, codes.length, user.id, { total, employee_ids: [...merged.keys()] },
        { regionId, bonusItemId: itemId });
      // 取代範圍：全公司＝這個項目全部；某一區＝本店在該區的人＋這次檔案裡的人
      if (regionId == null && sc.isAdmin && sc.view == null) {
        await tx`delete from bonus_amounts where month = ${m} and item_id = ${itemId}`;
      } else {
        await tx`delete from bonus_amounts where month = ${m} and item_id = ${itemId} and (
          employee_id = any(${[...merged.keys()]}::int[])
          or employee_id in (select employee_id from employee_months where month = ${m} and store_id = any(${[...allowed]}::int[])))`;
      }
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
    const sc = await actionScope();
    const [u] = await sql<{ kind: string; month: string; bonus_item_id: number | null; region_id: number | null; summary: { employee_ids?: number[] } | null }[]>`
      select kind, month, bonus_item_id, region_id, summary from uploads where id = ${id}`;
    if (!u) return { ok: false, error: "找不到這筆上傳" };
    if (!sc.isAdmin && u.region_id !== sc.user.region_id) return { ok: false, error: "只能刪除自己區的上傳" };
    await sql.begin(async (tx) => {
      if (u.kind === "bonus_item") {
        const emp = u.summary?.employee_ids;
        if (emp?.length) await tx`delete from bonus_amounts where month = ${u.month} and item_id = ${u.bonus_item_id} and employee_id = any(${emp}::int[])`;
        else await tx`delete from bonus_amounts where month = ${u.month} and item_id = ${u.bonus_item_id}`;
      }
      await tx`delete from uploads where id = ${id}`;
    });
    revalidatePath("/", "layout");
    return { ok: true, message: "已刪除" };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
