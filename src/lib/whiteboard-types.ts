// 人力白板的欄位與型別（伺服器、瀏覽器共用）
export const WB_COLS = [
  { key: "night", label: "大夜" },
  { key: "early", label: "早班" },
  { key: "late", label: "晚班／輪班" },
  { key: "other", label: "未排班／其他" },
] as const;
export type WbColKey = (typeof WB_COLS)[number]["key"];
export type WbPerson = { id: string; name: string; note: string; level?: string };   // level：考核階數，例如「二階」
export type WbStore = { id: string; name: string; cells: Record<WbColKey, WbPerson[]> };
export type WbGroup = { id: string; name: string; stores: WbStore[] };
export type Whiteboard = { title: string; groups: WbGroup[]; savedAt: string | null; savedBy: string | null };
