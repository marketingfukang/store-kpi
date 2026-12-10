import "server-only";
import { sql } from "@/lib/db";
import { BONUS_REGIONS } from "@/lib/rules";
import { defaultMonth, peopleFigures } from "@/lib/data";

// 人力白板：只是白板，內容是手打的文字，跟名冊、獎金資料完全沒有連動。
// 存在 settings 表的 'whiteboard' 這一筆（整塊 JSON）。

import { WB_COLS, type WbColKey, type WbPerson, type Whiteboard } from "@/lib/whiteboard-types";
export type { Whiteboard } from "@/lib/whiteboard-types";

const KEY = "whiteboard";
const LEVELS = ["零階", "一階", "二階", "三階"];
const uid = () => Math.random().toString(36).slice(2, 10);
const emptyCells = (): Record<WbColKey, WbPerson[]> => ({ night: [], early: [], late: [], other: [] });

/** 第一次打開：放阿棉區、家妃區的門市 */
async function initial(): Promise<Whiteboard> {
  const names = BONUS_REGIONS ?? ["阿棉區", "家妃區"];
  const rows = await sql<{ region: string; code: string; name: string }[]>`
    select r.name as region, s.code, s.name from stores s join regions r on r.id = s.region_id
    where s.is_active and r.name = any(${names}) order by r.sort_order, r.id, s.code`;
  return {
    title: "人力白板",
    groups: names.map((g) => ({
      id: uid(), name: g,
      stores: rows.filter((r) => r.region === g).map((r) => ({ id: uid(), name: `${r.code} ${r.name}`, cells: emptyCells() })),
    })),
    savedAt: null, savedBy: null,
  };
}

const colOf = (shift: string | null): WbColKey =>
  !shift ? "other" : shift.includes("大夜") ? "night" : shift.startsWith("早") ? "early" : shift.startsWith("晚") || shift.startsWith("輪") ? "late" : "other";

/**
 * 白板上還沒有任何人時，照目前名冊把人「抄」進去（只是起始內容，之後跟名冊無關）。
 * 依門市名稱前面的店號對應；班別決定放哪一格；標示預設放職稱（專員不標）。
 */
async function fillPeople(b: Whiteboard): Promise<Whiteboard> {
  const people = await peopleFigures(await defaultMonth());
  const stores = await sql<{ id: number; code: string }[]>`select id, code from stores`;
  const idOf = new Map(stores.map((s) => [s.code, s.id]));
  for (const g of b.groups) for (const st of g.stores) {
    const id = idOf.get(st.name.trim().slice(0, 4));
    if (id == null) continue;
    people.filter((p) => p.inRoster && p.storeId === id)
      .sort((x, y) => y.level - x.level || x.code.localeCompare(y.code))
      .forEach((p) => {
        const pt = /PT/i.test(p.shift ?? "") || /PT/i.test(p.code);
        let note = p.title && p.title !== "專員" ? p.title : "";
        if (pt && !/PT|兼職/.test(note)) note = note ? `${note} PT` : "PT";
        const level = p.eligible ? LEVELS[p.level] ?? "" : "";
        st.cells[colOf(p.shift)].push({ id: uid(), name: p.name.slice(0, 20), note: note.slice(0, 20), level });
      });
  }
  return b;
}

export async function getWhiteboard(): Promise<Whiteboard> {
  const [row] = await sql<{ value: Whiteboard }[]>`select value from settings where key = ${KEY}`;
  const b = row ? clean(row.value, row.value.savedAt, row.value.savedBy) : await initial();
  const empty = b.groups.every((g) => g.stores.every((s) => WB_COLS.every((c) => s.cells[c.key].length === 0)));
  return empty ? fillPeople(b) : b;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v : "").trim().slice(0, max);

/** 只留需要的欄位、限制長度，避免存進奇怪的東西 */
export function clean(v: unknown, savedAt: string | null, savedBy: string | null): Whiteboard {
  const b = (v ?? {}) as Partial<Whiteboard>;
  const groups = Array.isArray(b.groups) ? b.groups.slice(0, 20) : [];
  return {
    title: str(b.title, 60),
    groups: groups.map((g) => ({
      id: str(g?.id, 20) || uid(),
      name: str(g?.name, 30),
      stores: (Array.isArray(g?.stores) ? g.stores.slice(0, 80) : []).map((s) => ({
        id: str(s?.id, 20) || uid(),
        name: str(s?.name, 30),
        cells: Object.fromEntries(WB_COLS.map((c) => [c.key, (Array.isArray(s?.cells?.[c.key]) ? s.cells[c.key].slice(0, 40) : [])
          .map((p: WbPerson) => ({ id: str(p?.id, 20) || uid(), name: str(p?.name, 20), note: str(p?.note, 20), level: str(p?.level, 4) }))
          .filter((p: WbPerson) => p.name)])) as Record<WbColKey, WbPerson[]>,
      })),
    })),
    savedAt, savedBy,
  };
}

/** 儲存；如果別人在你打開之後已經存過，就不覆蓋 */
export async function putWhiteboard(v: unknown, baseSavedAt: string | null, by: string): Promise<{ ok: true; board: Whiteboard } | { ok: false; error: string }> {
  return sql.begin(async (tx) => {
    const [row] = await tx<{ value: Whiteboard }[]>`select value from settings where key = ${KEY} for update`;
    const cur = row?.value.savedAt ?? null;
    if (cur !== baseSavedAt) return { ok: false as const, error: `${row?.value.savedBy ?? "別人"} 剛剛也改過白板，請先重新整理再修改（你的修改還在畫面上，可以先抄下來）` };
    const board = clean(v, new Date().toISOString(), by);
    await tx`insert into settings (key, value) values (${KEY}, ${tx.json(board as never)}) on conflict (key) do update set value = excluded.value`;
    return { ok: true as const, board };
  });
}
