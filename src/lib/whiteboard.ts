import "server-only";
import { sql } from "@/lib/db";
import { BONUS_REGIONS } from "@/lib/rules";
import { defaultMonth, peopleFigures } from "@/lib/data";
import { WB_COLS, type WbColKey, type WbGroup, type WbPerson, type Whiteboard } from "@/lib/whiteboard-types";
export type { Whiteboard } from "@/lib/whiteboard-types";

// 人力白板：只是白板，內容是手打的文字，跟名冊、獎金資料完全沒有連動。
// 每塊白板存在 settings 表的一筆：第一塊 'whiteboard'，之後新增的 'whiteboard:xxxx'。

const MAIN = "whiteboard";
const LEVELS = ["零階", "一階", "二階", "三階"];
const uid = () => Math.random().toString(36).slice(2, 10);
const emptyCells = (): Record<WbColKey, WbPerson[]> => ({ night: [], early: [], late: [], other: [] });
export const isBoardKey = (k: unknown): k is string => typeof k === "string" && /^whiteboard(:[a-z0-9]{4,12})?$/.test(k);

const colOf = (shift: string | null): WbColKey =>
  !shift ? "other" : shift.includes("大夜") ? "night" : shift.startsWith("早") ? "early" : shift.startsWith("晚") || shift.startsWith("輪") ? "late" : "other";

/**
 * 一個區的區塊：該區門市，照目前名冊把人「抄」進去（只是起始內容，之後跟名冊無關）。
 * 班別決定放哪一格；標示預設放職稱（專員不標）；考核階數只標計獎的人。
 */
export async function regionGroups(regionIds: number[]): Promise<WbGroup[]> {
  if (!regionIds.length) return [];
  const [regions, stores, people] = await Promise.all([
    sql<{ id: number; name: string }[]>`select id, name from regions where id = any(${regionIds}) order by sort_order, id`,
    sql<{ id: number; code: string; name: string; region_id: number }[]>`
      select id, code, name, region_id from stores where is_active and region_id = any(${regionIds}) order by code`,
    defaultMonth().then(peopleFigures),
  ]);
  return regions.map((r) => ({
    id: uid(), name: r.name, regionId: r.id,
    stores: stores.filter((s) => s.region_id === r.id).map((s) => {
      const cells = emptyCells();
      people.filter((p) => p.inRoster && p.storeId === s.id)
        .sort((x, y) => y.level - x.level || x.code.localeCompare(y.code))
        .forEach((p) => {
          const pt = /PT/i.test(p.shift ?? "") || /PT/i.test(p.code);
          let note = p.title && p.title !== "專員" ? p.title : "";
          if (pt && !/PT|兼職/.test(note)) note = note ? `${note} PT` : "PT";
          const level = p.eligible ? LEVELS[p.level] ?? "" : "";
          cells[colOf(p.shift)].push({ id: uid(), name: p.name.slice(0, 20), note: note.slice(0, 20), level });
        });
      return { id: uid(), name: `${s.code} ${s.name}`, cells };
    }),
  }));
}

/** 全部白板：第一塊在最前面，其他依建立時間 */
export async function listWhiteboards(): Promise<Whiteboard[]> {
  const [rows, regions] = await Promise.all([
    sql<{ key: string; value: Whiteboard }[]>`select key, value from settings where key = ${MAIN} or key like 'whiteboard:%'`,
    sql<{ id: number; name: string }[]>`select id, name from regions`,
  ]);
  const regionByName = new Map(regions.map((r) => [r.name, r.id]));
  const boards = rows.filter((r) => isBoardKey(r.key)).map((r) => {
    const b = clean(r.key, r.value, r.value.savedAt, r.value.savedBy, r.value.createdAt);
    // 早期存的區塊沒有記是哪個區：用名稱對回去
    for (const g of b.groups) if (g.regionId == null && regionByName.has(g.name)) g.regionId = regionByName.get(g.name)!;
    return b;
  });
  if (!boards.some((b) => b.key === MAIN)) {
    const ids = regions.filter((r) => (BONUS_REGIONS ?? ["阿棉區", "家妃區"]).includes(r.name)).map((r) => r.id);
    boards.push({ key: MAIN, title: "人力白板", groups: await regionGroups(ids), savedAt: null, savedBy: null, createdAt: null });
  }
  return boards.sort((a, b) => Number(b.key === MAIN) - Number(a.key === MAIN) || (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v : "").trim().slice(0, max);

/** 只留需要的欄位、限制長度，避免存進奇怪的東西 */
export function clean(key: string, v: unknown, savedAt: string | null, savedBy: string | null, createdAt: string | null = null): Whiteboard {
  const b = (v ?? {}) as Partial<Whiteboard>;
  const groups = Array.isArray(b.groups) ? b.groups.slice(0, 30) : [];
  return {
    key,
    title: str(b.title, 60),
    groups: groups.map((g) => ({
      id: str(g?.id, 20) || uid(),
      name: str(g?.name, 30),
      regionId: Number.isInteger(g?.regionId) ? g.regionId : null,
      stores: (Array.isArray(g?.stores) ? g.stores.slice(0, 80) : []).map((s) => ({
        id: str(s?.id, 20) || uid(),
        name: str(s?.name, 30),
        cells: Object.fromEntries(WB_COLS.map((c) => [c.key, (Array.isArray(s?.cells?.[c.key]) ? s.cells[c.key].slice(0, 40) : [])
          .map((p: WbPerson) => ({ id: str(p?.id, 20) || uid(), name: str(p?.name, 20), note: str(p?.note, 20), level: str(p?.level, 4) }))
          .filter((p: WbPerson) => p.name)])) as Record<WbColKey, WbPerson[]>,
      })),
    })),
    savedAt, savedBy, createdAt,
  };
}

/** 儲存一塊白板；如果別人在你打開之後已經存過，就不覆蓋 */
export async function putWhiteboard(key: string, v: unknown, baseSavedAt: string | null, by: string): Promise<{ ok: true; board: Whiteboard } | { ok: false; error: string }> {
  if (!isBoardKey(key)) return { ok: false, error: "白板不存在" };
  return sql.begin(async (tx) => {
    const [row] = await tx<{ value: Whiteboard }[]>`select value from settings where key = ${key} for update`;
    if (!row && key !== MAIN) return { ok: false as const, error: "這塊白板已經被刪除了，請重新整理" };
    const cur = row?.value.savedAt ?? null;
    if (cur !== baseSavedAt) return { ok: false as const, error: `${row?.value.savedBy ?? "別人"} 剛剛也改過這塊白板，請先重新整理再修改（你的修改還在畫面上，可以先抄下來）` };
    const board = clean(key, v, new Date().toISOString(), by, row?.value.createdAt ?? new Date().toISOString());
    await tx`insert into settings (key, value) values (${key}, ${tx.json(board as never)}) on conflict (key) do update set value = excluded.value`;
    return { ok: true as const, board };
  });
}

/** 新增一塊白板：勾選的區照名冊帶入人員，建立後馬上存起來 */
export async function createWhiteboard(title: string, regionIds: number[], by: string): Promise<Whiteboard> {
  const key = `whiteboard:${uid()}`;
  const now = new Date().toISOString();
  const board = clean(key, { title: title.trim() || "新白板", groups: await regionGroups(regionIds) }, now, by, now);
  await sql`insert into settings (key, value) values (${key}, ${sql.json(board as never)})`;
  return board;
}

/** 刪除一塊白板（第一塊不能刪） */
export async function deleteWhiteboard(key: string): Promise<boolean> {
  if (!isBoardKey(key) || key === MAIN) return false;
  await sql`delete from settings where key = ${key}`;
  return true;
}
