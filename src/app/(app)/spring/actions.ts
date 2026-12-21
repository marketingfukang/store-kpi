"use server";

import { revalidatePath } from "next/cache";
import { actionScope } from "@/lib/scope";
import { getSpring, putSpring, type Spring } from "@/lib/spring";

type R<T = object> = ({ ok: true } & T) | { ok: false; error: string };

/** 儲存春節營業時間規劃（所有開通的帳號都可以改，用來討論） */
export async function saveSpring(board: unknown, baseSavedAt: string | null): Promise<R<{ board: Spring }>> {
  try {
    const sc = await actionScope();
    if (JSON.stringify(board ?? null).length > 200_000) return { ok: false, error: "內容太多" };
    const r = await putSpring(board, baseSavedAt, sc.user.display_name ?? "某人");
    if (!r.ok) return r;
    revalidatePath("/spring");
    return { ok: true, board: r.board };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "儲存失敗" };
  }
}

/** 按「修改」時先拿最新版本，避免改到舊的 */
export async function loadSpring(): Promise<R<{ board: Spring }>> {
  try {
    await actionScope();
    return { ok: true, board: await getSpring() };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "讀取失敗" };
  }
}
