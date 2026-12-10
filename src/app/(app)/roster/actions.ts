"use server";

import { revalidatePath } from "next/cache";
import { actionScope, assertEmployees, assertStores } from "@/lib/scope";
import { sql } from "@/lib/db";
import { isMonth, monthStart } from "@/lib/dates";
import { rosterAlerts } from "@/lib/data";
import { putWhiteboard, type Whiteboard } from "@/lib/whiteboard";

type R = { ok: boolean; error?: string };
const done = (): R => { revalidatePath("/", "layout"); return { ok: true }; };
const fail = (e: unknown): R => { console.error(e); return { ok: false, error: (e as Error).message || "儲存失敗" }; };

export type PersonPatch = Partial<{
  store_id: number | null; title: string | null; shift: string | null; level: number;
  ratio_override: number | null; target: number | null; eligible: boolean; note: string | null;
}>;

const FIELDS = ["store_id", "title", "shift", "level", "ratio_override", "target", "eligible", "note"] as const;

/** 修改某人某月的資料（沒有就新增一筆） */
export async function updatePerson(month: string, employeeId: number, patch: PersonPatch): Promise<R> {
  try {
    const sc = await actionScope();
    await assertEmployees(sc, [employeeId], month);
    if ("store_id" in patch) assertStores(sc, [patch.store_id]);
    if (!isMonth(month)) return { ok: false, error: "月份錯誤" };
    const data: Record<string, unknown> = {};
    for (const f of FIELDS) if (f in patch) data[f] = patch[f as keyof PersonPatch] ?? null;
    if (data.level != null && ![0, 1, 2, 3].includes(Number(data.level))) return { ok: false, error: "考核階數錯誤" };
    if (data.target != null && !(Number(data.target) >= 0)) return { ok: false, error: "目標必須是數字" };
    if ("level" in data && data.level == null) data.level = 1;
    if ("eligible" in data && data.eligible == null) data.eligible = false;
    const keys = Object.keys(data);
    if (!keys.length) return { ok: true };
    const row = { employee_id: employeeId, month: monthStart(month), ...data, needs_review: false };
    await sql`
      insert into employee_months ${sql(row)}
      on conflict (employee_id, month) do update set
        ${sql(Object.fromEntries(keys.map((k) => [k, data[k]])))}, needs_review = false, updated_at = now()`;
    return done();
  } catch (e) { return fail(e); }
}

export async function renameEmployee(employeeId: number, name: string): Promise<R> {
  try {
    await assertEmployees(await actionScope(), [employeeId]);
    if (!name.trim()) return { ok: false, error: "姓名不可空白" };
    await sql`update employees set name = ${name.trim()} where id = ${employeeId}`;
    return done();
  } catch (e) { return fail(e); }
}

export async function addPerson(month: string, p: { code: string; name: string; storeId: number | null; title: string; shift: string; level: number; target: number | null; eligible: boolean }): Promise<R> {
  try {
    assertStores(await actionScope(), [p.storeId]);
    const code = p.code.trim().toUpperCase();
    if (!code || !p.name.trim()) return { ok: false, error: "員編與姓名都要填" };
    const [exists] = await sql<{ n: number }[]>`
      select count(*)::int as n from (select code from employees where code = ${code} union select alias_code from employee_aliases where alias_code = ${code}) x`;
    if (exists.n) return { ok: false, error: `員編 ${code} 已經在名冊裡` };
    await sql.begin(async (tx) => {
      const [e] = await tx<{ id: number }[]>`insert into employees (code, name) values (${code}, ${p.name.trim()}) returning id`;
      await tx`
        insert into employee_months (employee_id, month, store_id, title, shift, level, target, eligible)
        values (${e.id}, ${monthStart(month)}, ${p.storeId}, ${p.title || null}, ${p.shift || null}, ${p.level}, ${p.target}, ${p.eligible})`;
    });
    return done();
  } catch (e) { return fail(e); }
}

/** 標記離職：離職日之後的月份資料會移除，歷史保留 */
export async function markLeft(employeeId: number, leftOn: string | null): Promise<R> {
  try {
    await assertEmployees(await actionScope(), [employeeId]);
    if (leftOn && !/^\d{4}-\d{2}-\d{2}$/.test(leftOn)) return { ok: false, error: "日期錯誤" };
    await sql.begin(async (tx) => {
      await tx`update employees set left_on = ${leftOn} where id = ${employeeId}`;
      if (leftOn) await tx`delete from employee_months where employee_id = ${employeeId} and month > ${leftOn}::date`;
    });
    return done();
  } catch (e) { return fail(e); }
}

/** 合併同一人的多個員編：保留 keepId，其他員編變成別名，獎金與名冊資料併入 */
export async function mergeEmployees(month: string, keepId: number, otherIds: number[]): Promise<R> {
  try {
    await assertEmployees(await actionScope(), [keepId, ...otherIds], month);
    const others = otherIds.filter((id) => id !== keepId);
    if (!others.length) return { ok: false, error: "沒有要合併的員編" };
    await sql.begin(async (tx) => {
      for (const id of others) {
        const [o] = await tx<{ code: string }[]>`select code from employees where id = ${id}`;
        if (!o) continue;
        await tx`update employee_aliases set employee_id = ${keepId} where employee_id = ${id}`;
        await tx`insert into employee_aliases (alias_code, employee_id) values (${o.code}, ${keepId}) on conflict (alias_code) do update set employee_id = ${keepId}`;
        await tx`
          insert into bonus_amounts (month, item_id, employee_id, amount)
          select month, item_id, ${keepId}, amount from bonus_amounts where employee_id = ${id}
          on conflict (month, item_id, employee_id) do update set amount = bonus_amounts.amount + excluded.amount`;
        // 保留者沒有名冊資料的月份，沿用被合併者的
        await tx`
          insert into employee_months (employee_id, month, store_id, title, shift, level, ratio_override, target, eligible, note)
          select ${keepId}, month, store_id, title, shift, level, ratio_override, target, eligible, note
          from employee_months where employee_id = ${id}
          on conflict (employee_id, month) do nothing`;
        await tx`delete from employees where id = ${id}`;
      }
      await tx`update employee_months set needs_review = false where employee_id = ${keepId} and month = ${monthStart(month)}`;
    });
    return done();
  } catch (e) { return fail(e); }
}

/**
 * 回答「毛利額比較高在其他門市，是否有調店？」：選這個人是哪間店的人。
 * 選本店＝調店到本店；選另一間＝是那間店的人來本店支援。名冊上的本店不變，只記所屬門市，並關掉這個提醒。
 */
export async function answerSupport(month: string, employeeId: number, homeStoreId: number): Promise<R> {
  try {
    const sc = await actionScope();
    await assertEmployees(sc, [employeeId], month);
    if (!isMonth(month)) return { ok: false, error: "月份錯誤" };
    const { alerts } = await rosterAlerts(month);
    const a = alerts.find((x) => x.type === "support" && x.person.id === employeeId);
    if (!a || a.type !== "support" || (homeStoreId !== a.home.id && homeStoreId !== a.other.id)) return { ok: false, error: "提醒已經處理過了，請重新整理" };
    await sql.begin(async (tx) => {
      await tx`update employees set home_store_id = ${homeStoreId} where id = ${employeeId}`;
      await tx`insert into alert_dismissals (month, alert_key, created_by) values (${monthStart(month)}, ${a.key}, ${sc.user.id}) on conflict do nothing`;
    });
    return done();
  } catch (e) { return fail(e); }
}

/** 標示提醒已處理（例如「不是同一人」「已確認」） */
export async function dismissAlert(month: string, key: string): Promise<R> {
  try {
    const sc = await actionScope();
    const user = sc.user;
    if (key.startsWith("new:")) {
      await assertEmployees(sc, [Number(key.slice(4))], month);
      await sql`update employee_months set needs_review = false where employee_id = ${Number(key.slice(4))} and month = ${monthStart(month)}`;
    } else {
      await sql`insert into alert_dismissals (month, alert_key, created_by) values (${monthStart(month)}, ${key}, ${user.id}) on conflict do nothing`;
    }
    return done();
  } catch (e) { return fail(e); }
}

/** 儲存人力白板（只是白板，不會改名冊資料） */
export async function saveWhiteboard(board: unknown, baseSavedAt: string | null): Promise<R & { board?: Whiteboard }> {
  try {
    const sc = await actionScope();
    if (!sc.canBonus) return { ok: false, error: "沒有權限修改白板" };
    if (JSON.stringify(board ?? null).length > 300_000) return { ok: false, error: "白板內容太多" };
    const r = await putWhiteboard(board, baseSavedAt, sc.user.display_name ?? "某人");
    if (!r.ok) return r;
    revalidatePath("/roster");
    return { ok: true, board: r.board };
  } catch (e) { return fail(e); }
}
