"use server";

import { revalidatePath } from "next/cache";
import { actionScope } from "@/lib/scope";
import { putWhiteboard, type Whiteboard } from "@/lib/whiteboard";

/** 儲存人力白板（只是白板，不會改名冊資料） */
export async function saveWhiteboard(board: unknown, baseSavedAt: string | null): Promise<{ ok: boolean; error?: string; board?: Whiteboard }> {
  try {
    const sc = await actionScope();
    if (!sc.canBonus) return { ok: false, error: "沒有權限修改白板" };
    if (JSON.stringify(board ?? null).length > 300_000) return { ok: false, error: "白板內容太多" };
    const r = await putWhiteboard(board, baseSavedAt, sc.user.display_name ?? "某人");
    if (!r.ok) return r;
    revalidatePath("/whiteboard");
    return { ok: true, board: r.board };
  } catch (e) { console.error(e); return { ok: false, error: (e as Error).message || "儲存失敗" }; }
}
