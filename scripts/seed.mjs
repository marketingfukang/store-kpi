// 把 seed/seed-data.json（從原本兩份試算表轉出來的資料）灌進資料庫。
// 用法：DATABASE_URL=... node scripts/seed.mjs
// 可重複執行：已存在的資料會以種子檔為準更新，不會產生重複。
import postgres from "postgres";
import { readFileSync } from "node:fs";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("請先設定 DATABASE_URL");
const sql = postgres(url, { prepare: false, max: 1 });
const d = JSON.parse(readFileSync(new URL("../seed/seed-data.json", import.meta.url), "utf8"));
const first = (ym) => `${ym}-01`;

await sql.begin(async (tx) => {
  // 門市
  for (const s of d.stores) {
    await tx`insert into stores (code, name, kpi_adjust) values (${s.code}, ${s.name}, ${s.kpi_adjust})
             on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust`;
  }
  const stores = Object.fromEntries((await tx`select id, code from stores`).map((r) => [r.code, r.id]));

  // 門市月資料（歷史月份的毛利、來客數放在 *_manual）
  for (const r of d.store_months) {
    await tx`
      insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
      values (${stores[r.code]}, ${first(r.month)}, ${r.daily_target}, ${r.days}, ${r.chronic_target}, ${r.chronic_actual}, ${r.gross_profit}, ${r.customers})
      on conflict (store_id, month) do update set
        daily_target = excluded.daily_target, days_override = excluded.days_override,
        chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual,
        gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual`;
  }

  // KPI 項目
  let order = 10;
  for (const k of d.kpi_items) {
    await tx`
      insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order)
      values (${k.name}, ${k.unit}, ${k.is_percent}, ${k.counts_for_adjust}, ${k.auto ?? null}, ${order})
      on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent,
        counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order`;
    order += 10;
  }
  const items = Object.fromEntries((await tx`select id, name from kpi_items`).map((r) => [r.name, r.id]));

  for (const e of d.kpi_entries) {
    await tx`
      insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
      values (${first(e.month)}, ${stores[e.code]}, ${items[e.item]}, ${e.target}, ${e.target_met}, ${e.a10}, ${e.a20}, ${e.end}, ${e.note})
      on conflict (month, store_id, item_id) do update set
        target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10,
        a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note`;
  }

  // 人員
  for (const e of d.employees) {
    await tx`insert into employees (code, name, left_on) values (${e.code}, ${e.name}, ${e.left_on ?? null})
             on conflict (code) do update set name = excluded.name, left_on = excluded.left_on`;
  }
  const emps = Object.fromEntries((await tx`select id, code from employees`).map((r) => [r.code, r.id]));
  const levels = Object.fromEntries(d.employees.map((e) => [e.code, e.level]));
  const isPt = (c) => /^FKPT/i.test(c);

  for (const m of d.employee_months) {
    await tx`
      insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
      values (${emps[m.code]}, ${first(m.month)}, ${m.store ? stores[m.store] : null}, ${isPt(m.code) ? "兼職人員" : null},
              ${levels[m.code] ?? 1}, ${m.target}, ${m.eligible})
      on conflict (employee_id, month) do update set
        store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible`;
  }
});

const [c] = await sql`
  select (select count(*) from stores) s, (select count(*) from store_months) sm, (select count(*) from kpi_entries) k,
         (select count(*) from employees) e, (select count(*) from employee_months) em`;
console.log("門市", c.s, "門市月資料", c.sm, "KPI", c.k, "人員", c.e, "人員月資料", c.em);
await sql.end();
