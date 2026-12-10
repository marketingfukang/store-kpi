"use server";

import { revalidatePath } from "next/cache";
import { actionScope } from "@/lib/scope";
import { createWhiteboard, deleteWhiteboard, putWhiteboard, regionGroups, type Whiteboard } from "@/lib/whiteboard";
import type { WbGroup } from "@/lib/whiteboard-types";

type R<T = object> = ({ ok: true } & T) | { ok: false; error: string };
const fail = (e: unknown) => { console.error(e); return { ok: false as const, error: (e as Error).message || "失敗" }; };
async function scope() {
  const sc = await actionScope();
  if (!sc.canBonus) throw new Error("沒有權限修改白板");
  return sc;
}
const ids = (v: unknown) => (Array.isArray(v) ? v : []).map(Number).filter(Number.isInteger).slice(0, 20);

/** 儲存一塊人力白板（只是白板，不會改名冊資料） */
export async function saveWhiteboard(key: string, board: unknown, baseSavedAt: string | null): Promise<R<{ board: Whiteboard }>> {
  try {
    const sc = await scope();
    if (JSON.stringify(board ?? null).length > 300_000) return { ok: false, error: "白板內容太多" };
    const r = await putWhiteboard(key, board, baseSavedAt, sc.user.display_name ?? "某人");
    if (!r.ok) return r;
    revalidatePath("/whiteboard");
    return { ok: true, board: r.board };
  } catch (e) { return fail(e); }
}

/** 勾選一個區：照名冊帶入該區門市與人員（還沒存，按儲存才存） */
export async function loadRegionGroup(regionId: number): Promise<R<{ group: WbGroup | null }>> {
  try {
    await scope();
    const [g] = await regionGroups(ids([regionId]));
    return { ok: true, group: g ?? null };
  } catch (e) { return fail(e); }
}

export async function addWhiteboard(title: string, regionIds: number[]): Promise<R> {
  try {
    const sc = await scope();
    await createWhiteboard(String(title ?? "").slice(0, 60), ids(regionIds), sc.user.display_name ?? "某人");
    revalidatePath("/whiteboard");
    return { ok: true };
  } catch (e) { return fail(e); }
}

export async function removeWhiteboard(key: string): Promise<R> {
  try {
    await scope();
    if (!(await deleteWhiteboard(key))) return { ok: false, error: "這塊白板不能刪除" };
    revalidatePath("/whiteboard");
    return { ok: true };
  } catch (e) { return fail(e); }
}
