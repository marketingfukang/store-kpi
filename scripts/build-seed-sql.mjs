// 把 seed/seed-data.json 轉成 supabase/seed.sql，讓你可以直接貼到 Supabase 的 SQL Editor 執行。
// 用法：node scripts/build-seed-sql.mjs
import { readFileSync, writeFileSync } from "node:fs";

const d = JSON.parse(readFileSync(new URL("../seed/seed-data.json", import.meta.url), "utf8"));
const q = (v) => (v == null ? "null" : typeof v === "number" ? String(v) : typeof v === "boolean" ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
const first = (ym) => `'${ym}-01'`;
const out = [];
const push = (s) => out.push(s);

push("-- 歷史資料（由原本的試算表轉出）。先執行 schema.sql，再執行這個檔案。可重複執行。");
push("begin;");

push("-- 門市");
for (const s of d.stores) {
  push(`insert into stores (code, name, kpi_adjust) values (${q(s.code)}, ${q(s.name)}, ${q(s.kpi_adjust)}) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;`);
}

push("-- 門市月資料");
for (const r of d.store_months) {
  push(`insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, ${first(r.month)}, ${q(r.daily_target)}, ${q(r.days)}, ${q(r.chronic_target)}, ${q(r.chronic_actual)}, ${q(r.gross_profit)}, ${q(r.customers)} from stores where code = ${q(r.code)}
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;`);
}

push("-- KPI 項目");
d.kpi_items.forEach((k, i) => {
  push(`insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values (${q(k.name)}, ${q(k.unit)}, ${q(k.is_percent)}, ${q(k.counts_for_adjust)}, ${q(k.auto ?? null)}, ${(i + 1) * 10})
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;`);
});

push("-- KPI 目標與實績");
for (const e of d.kpi_entries) {
  push(`insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select ${first(e.month)}, s.id, i.id, ${q(e.target)}, ${q(e.target_met)}, ${q(e.a10)}, ${q(e.a20)}, ${q(e.end)}, ${q(e.note)} from stores s, kpi_items i where s.code = ${q(e.code)} and i.name = ${q(e.item)}
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;`);
}

push("-- 人員");
for (const e of d.employees) {
  push(`insert into employees (code, name, left_on) values (${q(e.code)}, ${q(e.name)}, ${q(e.left_on ?? null)}) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;`);
}
const levels = Object.fromEntries(d.employees.map((e) => [e.code, e.level]));
push("-- 11 月名冊（本店、個人目標、考核階數）");
for (const m of d.employee_months) {
  const store = m.store ? `(select id from stores where code = ${q(m.store)})` : "null";
  const title = /^FKPT/i.test(m.code) ? q("兼職人員") : "null";
  push(`insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, ${first(m.month)}, ${store}, ${title}, ${levels[m.code] ?? 1}, ${q(m.target)}, ${q(m.eligible)} from employees where code = ${q(m.code)}
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;`);
}
push("commit;");

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), out.join("\n") + "\n");
console.log("已產生 supabase/seed.sql，共", out.length, "行指令");
