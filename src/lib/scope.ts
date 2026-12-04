import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { sql } from "./db";
import { getCurrentUser, requireUser, type AppUser } from "./auth";
import { listStores, type PersonFig, type Store } from "./data";
import { BONUS_REGIONS } from "@/lib/rules";

export type Region = { id: number; name: string; sort_order: number };
export const REGION_COOKIE = "kpi_region";

export const listRegions = cache(async () =>
  sql<Region[]>`select id, name, sort_order from regions order by sort_order, id`);

/**
 * 目前看哪一區、能改哪些門市。
 * - 看：網址列上方的區域選單（cookie），督導預設看自己區，管理者預設看全部。
 * - 改：管理者全部都能改；督導只能改自己區的門市（看別區時整頁唯讀）。
 */
export type Scope = {
  user: AppUser;
  regions: Region[];
  stores: Store[];
  view: Region | null;              // null＝全部區域
  viewStoreIds: Set<number>;        // 目前區域的門市（含停用）
  editStoreIds: Set<number>;        // 這個帳號能改的門市
  canEdit: boolean;                 // 目前畫面能不能改（看別區時唯讀）
  label: string;                    // 「阿棉區」或「全公司」
  isAdmin: boolean;
  canBonus: boolean;                // 能不能使用獎金功能（暫時只開放部分區）
};

async function build(user: AppUser): Promise<Scope> {
  const [regions, stores, jar] = await Promise.all([listRegions(), listStores(), cookies()]);
  const raw = jar.get(REGION_COOKIE)?.value;
  const isAdmin = user.role === "admin";
  const fallback = user.region_id ?? null;
  const picked = raw === "all" ? null : raw ? Number(raw) : fallback;
  const view = regions.find((r) => r.id === picked) ?? null;
  const viewStoreIds = new Set(stores.filter((s) => !view || s.region_id === view.id).map((s) => s.id));
  const editStoreIds = new Set(stores.filter((s) => isAdmin || (user.region_id != null && s.region_id === user.region_id)).map((s) => s.id));
  const canEdit = isAdmin || (user.region_id != null && view?.id === user.region_id);
  const myRegion = regions.find((r) => r.id === user.region_id);
  const canBonus = isAdmin || BONUS_REGIONS == null || (!!myRegion && BONUS_REGIONS.includes(myRegion.name));
  return { user, regions, stores, view, viewStoreIds, editStoreIds, canEdit, label: view?.name ?? "全公司", isAdmin, canBonus };
}

/** 頁面用：沒登入會導向登入頁 */
export const getScope = cache(async (): Promise<Scope> => build(await requireUser()));

/** server action 用：沒登入丟錯誤 */
export async function actionScope(): Promise<Scope> {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "member")) throw new Error("沒有權限");
  return build(user);
}

/** 獎金功能：沒開放的區丟錯誤 */
export function assertBonus(sc: Scope) {
  if (!sc.canBonus) throw new Error("獎金功能目前尚未開放給你的區域");
}

/** 匯入範圍：督導＝自己區；管理者＝目前選的區（全部＝全公司） */
export function importStoreIds(sc: Scope): Set<number> {
  if (sc.isAdmin) return sc.viewStoreIds;
  return sc.editStoreIds;
}
export function importRegionId(sc: Scope): number | null {
  return sc.isAdmin ? sc.view?.id ?? null : sc.user.region_id;
}

/** 沒有權限改這些門市就丟錯誤 */
export function assertStores(sc: Scope, storeIds: (number | null | undefined)[]) {
  const bad = storeIds.filter((id): id is number => id != null && !sc.editStoreIds.has(id));
  if (bad.length) {
    const names = sc.stores.filter((s) => bad.includes(s.id)).map((s) => s.name);
    throw new Error(`沒有權限修改其他區的門市：${[...new Set(names)].join("、")}`);
  }
}

/** 人員是否屬於目前區域：本店在區內；沒有本店的人（督導／支援／離職）看全部時都列，看某一區時只列有在區內門市做業績的 */
export function personInView(sc: Scope, p: Pick<PersonFig, "storeId" | "byStore" | "homeStoreId">) {
  if (!sc.view) return true;
  if (p.storeId != null) return sc.viewStoreIds.has(p.storeId);
  // 沒有本店：有在這區賣東西，或所屬門市在這區（例如已離職、只剩獎金的人）
  return p.byStore.some((b) => sc.viewStoreIds.has(b.storeId)) || (p.homeStoreId != null && sc.viewStoreIds.has(p.homeStoreId));
}

/**
 * 督導只能改「本店在自己區」的人（沒有本店的督導／支援人員也可以改）。
 * month 不給就看最近一個月的名冊。
 */
export async function assertEmployees(sc: Scope, employeeIds: number[], month?: string) {
  if (sc.isAdmin || !employeeIds.length) return;
  const rows = await sql<{ employee_id: number; store_id: number | null }[]>`
    select distinct on (employee_id) employee_id, store_id from employee_months
    where employee_id = any(${employeeIds}::int[]) ${month ? sql`and month <= ${`${month}-01`}` : sql``}
    order by employee_id, month desc`;
  assertStores(sc, rows.map((r) => r.store_id));
}
