"use server";

import { revalidatePath } from "next/cache";
import { assertUser, type Role } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { ActionResult } from "@/components/ActionForm";

const done = (ok = "已儲存"): ActionResult => { revalidatePath("/", "layout"); return { ok }; };
const fail = (e: unknown): ActionResult => ({ error: (e as Error).message?.includes("duplicate") ? "名稱或代號重複" : (e as Error).message || "儲存失敗" });
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const bool = (f: FormData, k: string) => f.get(k) === "on";

export async function saveStore(_: ActionResult, f: FormData): Promise<ActionResult> {
  try {
    await assertUser(true);
    const id = Number(f.get("id")) || null;
    const code = str(f, "code").padStart(4, "0");
    const name = str(f, "name");
    if (!/^\d{4}$/.test(code)) return { error: "店號必須是四碼數字" };
    if (!name) return { error: "請輸入門市名稱" };
    const region = Number(f.get("region_id")) || null;
    if (id) await sql`update stores set name = ${name}, kpi_adjust = ${bool(f, "kpi_adjust")}, is_active = ${bool(f, "is_active")}, region_id = ${region}, is_franchise = ${bool(f, "is_franchise")} where id = ${id}`;
    else await sql`insert into stores (code, name, kpi_adjust, region_id, is_franchise) values (${code}, ${name}, ${bool(f, "kpi_adjust")}, ${region}, ${bool(f, "is_franchise")})`;
    return done(id ? "已儲存" : `已新增 ${code} ${name}`);
  } catch (e) { return fail(e); }
}

export async function saveKpiItem(_: ActionResult, f: FormData): Promise<ActionResult> {
  try {
    await assertUser(true);
    const id = Number(f.get("id")) || null;
    const name = str(f, "name");
    if (!name) return { error: "請輸入指標名稱" };
    const v = {
      name, unit: str(f, "unit") || null, is_percent: bool(f, "is_percent"), counts_for_adjust: bool(f, "counts_for_adjust"),
      sort_order: Number(f.get("sort_order")) || 0, is_active: id ? bool(f, "is_active") : true,
    };
    if (id) await sql`update kpi_items set ${sql(v)} where id = ${id}`;
    else await sql`insert into kpi_items ${sql(v)}`;
    return done();
  } catch (e) { return fail(e); }
}

export async function saveBonusItem(_: ActionResult, f: FormData): Promise<ActionResult> {
  try {
    await assertUser(true);
    const id = Number(f.get("id")) || null;
    const name = str(f, "name");
    const label = str(f, "label_template");
    const source = str(f, "source");
    if (!name || !label) return { error: "名稱與欄位名稱都要填" };
    if (!["upload", "manual", "both"].includes(source)) return { error: "來源錯誤" };
    const monthsText = str(f, "active_months");
    const months = monthsText ? monthsText.split(/[,，、\s]+/).map(Number).filter((n) => n >= 1 && n <= 12) : [];
    const v = { name, label_template: label, source, active_months: months.length ? months : null, sort_order: Number(f.get("sort_order")) || 0, is_active: id ? bool(f, "is_active") : true };
    if (id) await sql`update bonus_items set ${sql(v)} where id = ${id}`;
    else await sql`insert into bonus_items ${sql(v)}`;
    return done();
  } catch (e) { return fail(e); }
}

export async function saveRules(_: ActionResult, f: FormData): Promise<ActionResult> {
  try {
    await assertUser(true);
    const n = (k: string) => Number(String(f.get(k) ?? "").replace(/,/g, ""));
    const bonuses = String(f.get("tier_bonuses") ?? "").split(/[,，、\s]+/).filter(Boolean).map((x) => Number(x.replace(/,/g, "")));
    const ratios = [0, 1, 2, 3].map((i) => n(`ratio${i}`) / 100);
    const rules = { tier_step: n("tier_step"), tier_bonuses: bonuses, kpi_step: n("kpi_step") / 100, level_ratios: ratios, rate_cap: n("rate_cap") / 100, payday: n("payday"), kpi_adjust_from: str(f, "kpi_adjust_from") };
    if (!(rules.tier_step > 0) || !bonuses.length || bonuses.some((b) => !(b >= 0))) return { error: "每檻金額與檻別獎金必須是數字" };
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(rules.kpi_adjust_from)) return { error: "KPI 加減起始月份格式為 2026-11" };
    if (ratios.some((r) => !(r >= 0 && r <= 1)) || !(rules.kpi_step >= 0) || !(rules.rate_cap > 0) || !(rules.payday >= 1 && rules.payday <= 28)) return { error: "數值超出範圍" };
    await sql`insert into settings (key, value) values ('rules', ${sql.json(rules)}) on conflict (key) do update set value = excluded.value`;
    return done("規則已更新，所有月份的獎金會用新規則重新計算");
  } catch (e) { return fail(e); }
}

export async function setUserRole(_: ActionResult, f: FormData): Promise<ActionResult> {
  try {
    const me = await assertUser(true);
    const id = str(f, "user_id");
    const role = str(f, "role") as Role;
    if (!["admin", "member", "pending", "disabled"].includes(role)) return { error: "角色錯誤" };
    if (id === me.id && role !== "admin") return { error: "不能移除自己的管理者權限" };
    const region = Number(f.get("region_id")) || null;
    await sql`update app_users set role = ${role}, region_id = ${region} where id = ${id}`;
    return done();
  } catch (e) { return fail(e); }
}

/** 新增或修改督導區（名稱、排序） */
export async function saveRegion(_: ActionResult, f: FormData): Promise<ActionResult> {
  try {
    await assertUser(true);
    const id = Number(f.get("id")) || null;
    const name = str(f, "name");
    if (!name) return { error: "請輸入區域名稱" };
    const sort = Number(f.get("sort_order")) || 0;
    if (id) await sql`update regions set name = ${name}, sort_order = ${sort} where id = ${id}`;
    else await sql`insert into regions (name, sort_order) values (${name}, ${sort})`;
    return done(id ? "已儲存" : `已新增 ${name}`);
  } catch (e) { return fail(e); }
}
