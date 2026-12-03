"use server";

import { revalidatePath } from "next/cache";
import { actionScope, assertStores } from "@/lib/scope";
import { sql } from "@/lib/db";
import { addMonths, isMonth, monthStart } from "@/lib/dates";
import { syncCarryTargets } from "@/lib/data";
import { num } from "@/lib/parsers";

export type KpiCell = { storeId: number; key: string; value: string };

const MET = /^(已?達標|ok|v|✓)$/i;

/**
 * key 格式：
 *   store:daily_target / store:chronic_target / store:chronic_actual / store:days_override
 *   item:<id>:target / item:<id>:a10 / item:<id>:a20 / item:<id>:a_end
 */
export async function saveKpiCells(month: string, cells: KpiCell[]): Promise<{ ok: boolean; error?: string; saved?: number }> {
  try {
    const sc = await actionScope();
    if (!isMonth(month)) return { ok: false, error: "月份錯誤" };
    assertStores(sc, cells.map((c) => c.storeId));
    const m = monthStart(month);
    const items = new Map((await sql<{ id: number; is_percent: boolean; name: string }[]>`select id, is_percent, name from kpi_items`).map((i) => [i.id, i]));
    const errors: string[] = [];

    await sql.begin(async (tx) => {
      for (const c of cells) {
        const raw = c.value.trim();
        if (c.key.startsWith("store:")) {
          const field = c.key.slice(6);
          if (!["daily_target", "chronic_target", "chronic_actual", "days_override"].includes(field)) continue;
          const v = raw === "" ? null : num(raw);
          if (raw !== "" && v == null) { errors.push(`「${raw}」不是數字`); continue; }
          await tx`
            insert into store_months (store_id, month, ${tx(field)}) values (${c.storeId}, ${m}, ${v})
            on conflict (store_id, month) do update set ${tx(field)} = excluded.${tx(field)}, updated_at = now()`;
          continue;
        }
        const [, idText, field] = c.key.split(":");
        const item = items.get(Number(idText));
        if (!item || !["target", "a10", "a20", "a_end"].includes(field)) continue;

        // 輸入「自動」：改回用公式算（Google評論、社群人數）
        if (field === "target" && /^自動$/.test(raw)) {
          await tx`
            insert into kpi_entries (month, store_id, item_id, target_auto) values (${m}, ${c.storeId}, ${item.id}, true)
            on conflict (month, store_id, item_id) do update set target_auto = true, updated_at = now()`;
          continue;
        }
        if (field === "target" && MET.test(raw)) {
          await tx`
            insert into kpi_entries (month, store_id, item_id, target, target_met) values (${m}, ${c.storeId}, ${item.id}, null, true)
            on conflict (month, store_id, item_id) do update set target = null, target_met = true, target_auto = false, updated_at = now()`;
          continue;
        }
        let v = raw === "" ? null : num(raw);
        if (raw !== "" && v == null) { errors.push(`${item.name}「${raw}」不是數字`); continue; }
        // 百分比項目：輸入 4 或 4% 都當作 4%
        if (v != null && item.is_percent && !raw.endsWith("%") && Math.abs(v) >= 1) v = v / 100;
        if (field === "target") {
          await tx`
            insert into kpi_entries (month, store_id, item_id, target, target_met) values (${m}, ${c.storeId}, ${item.id}, ${v}, false)
            on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = false, target_auto = false, updated_at = now()`;
        } else {
          await tx`
            insert into kpi_entries (month, store_id, item_id, ${tx(field)}) values (${m}, ${c.storeId}, ${item.id}, ${v})
            on conflict (month, store_id, item_id) do update set ${tx(field)} = excluded.${tx(field)}, updated_at = now()`;
        }
      }
    });
    // 月底實際改了 → 下個月的 Google評論、社群人數目標跟著重算（下個月還沒開就不動）
    if (cells.some((c) => c.key.endsWith(":a_end"))) await syncCarryTargets(addMonths(month, 1));
    // 本月有格子改回「自動」→ 馬上重算
    if (cells.some((c) => c.key.endsWith(":target") && c.value.trim() === "自動")) await syncCarryTargets(month);
    revalidatePath("/", "layout");
    if (errors.length) return { ok: false, error: `部分沒有儲存：${errors.slice(0, 5).join("、")}`, saved: cells.length - errors.length };
    return { ok: true, saved: cells.length };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message };
  }
}
