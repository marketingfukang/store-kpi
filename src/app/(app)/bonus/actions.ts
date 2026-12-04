"use server";

import { revalidatePath } from "next/cache";
import { actionScope, assertBonus, assertEmployees } from "@/lib/scope";
import { sql } from "@/lib/db";
import { isMonth, monthStart } from "@/lib/dates";

/** 手填獎金（例如團購）；0 或空白＝刪除 */
export async function setBonusAmount(month: string, itemId: number, employeeId: number, amount: number | null): Promise<{ ok: boolean; error?: string }> {
  try {
    if (!isMonth(month)) return { ok: false, error: "月份錯誤" };
    const sc = await actionScope();
    assertBonus(sc);
    await assertEmployees(sc, [employeeId], month);
    if (amount != null && !Number.isFinite(amount)) return { ok: false, error: "金額必須是數字" };
    if (!amount) {
      await sql`delete from bonus_amounts where month = ${monthStart(month)} and item_id = ${itemId} and employee_id = ${employeeId}`;
    } else {
      await sql`
        insert into bonus_amounts (month, item_id, employee_id, amount) values (${monthStart(month)}, ${itemId}, ${employeeId}, ${Math.round(amount)})
        on conflict (month, item_id, employee_id) do update set amount = excluded.amount, updated_at = now()`;
    }
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message };
  }
}
