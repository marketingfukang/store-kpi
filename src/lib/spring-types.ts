// 春節營業時間規劃：前後端共用的型別與小工具

export type SpStore = {
  id: string;
  code: string;          // 店號，例如 0054
  name: string;          // 門市名稱，例如 永華
  city: string;          // 縣市
  district: string;      // 行政區
  hours: string[];       // 今年每一天的時段（空字串＝還沒填）
  last: string[] | null; // 去年的時段，用來對照；新店沒有
};

export type Spring = {
  key: string;
  title: string;
  days: string[];        // 欄位標題，例如「02/05 除夕」
  presets: string[];     // 常用時段（上方的按鈕）
  stores: SpStore[];
  savedAt: string | null;
  savedBy: string | null;
};

export const NORMAL = "正常營業";
export const CLOSED = "不營業";

/** 一格可以有兩段時間，用「、」隔開，顯示時換行 */
export const lines = (v: string) => v.split(/[、,，\n]/).map((s) => s.trim()).filter(Boolean);

export const CITY_ORDER = ["臺北市", "新北市", "基隆市", "桃園市", "新竹縣", "新竹市", "臺中市", "臺南市", "高雄市", "屏東縣"];

/** 依縣市 → 行政區（行政區照最小店號排）→ 店號 排好，分組回傳 */
export function grouped(stores: SpStore[]) {
  const cityIdx = (c: string) => { const i = CITY_ORDER.indexOf(c); return i < 0 ? 99 : i; };
  const code = (s: SpStore) => s.code || "9999";
  const cities = [...new Set(stores.map((s) => s.city))].sort((a, b) => cityIdx(a) - cityIdx(b) || a.localeCompare(b));
  return cities.map((city) => {
    const inCity = stores.filter((s) => s.city === city);
    const minCode = (d: string) => inCity.filter((s) => s.district === d).map(code).sort()[0];
    const districts = [...new Set(inCity.map((s) => s.district))].sort((a, b) => minCode(a).localeCompare(minCode(b)));
    const rows = districts.flatMap((d) => inCity.filter((s) => s.district === d).sort((a, b) => code(a).localeCompare(code(b))));
    return { city, rows };
  });
}

// 格子顏色：同一個時段同一個顏色（像海報的色塊）
const PALETTE: [string, string][] = [
  ["#F6D5DC", "#8E3B52"], ["#F8DDB8", "#8A5418"], ["#D3E7F3", "#2D5F80"], ["#D9EDD3", "#3C6B2F"],
  ["#E3DBF3", "#5B4590"], ["#D2EEE9", "#2C6B60"], ["#F6EDC0", "#76621C"], ["#F6D9CF", "#8C4630"],
  ["#DDE3F5", "#3A4C85"], ["#EEDDEE", "#7A3F78"], ["#E2EBD0", "#566B26"], ["#F2E1D2", "#7A5232"],
];
export function cellColor(v: string, presets: string[]): { bg: string; fg: string } {
  if (!v) return { bg: "transparent", fg: "var(--ink-3)" };
  if (v === NORMAL) return { bg: "#E9E9E7", fg: "#5A5A56" };
  if (v === CLOSED) return { bg: "#FBEDED", fg: "#B23B3B" };
  const list = presets.filter((p) => p !== NORMAL && p !== CLOSED);
  let i = list.indexOf(v);
  if (i < 0) i = [...v].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const [bg, fg] = PALETTE[i % PALETTE.length];
  return { bg, fg };
}

/**
 * 時段按鈕的順序：先比開始時間，再比結束時間；不是時間的文字排後面，「正常營業」「不營業」放最後。
 * 只影響顯示順序，存的順序不動（格子顏色是照存的順序決定的，動了顏色會全部換掉）。
 */
export function sortPresets(presets: string[]): string[] {
  const key = (v: string): number[] => {
    if (v === CLOSED) return [3];
    if (v === NORMAL) return [2];
    const t = [...v.matchAll(/(\d{1,2})[:：](\d{2})/g)].map((m) => Number(m[1]) * 60 + Number(m[2]));
    return t.length ? [0, ...t] : [1];
  };
  return presets.map((v) => ({ v, k: key(v) })).sort((a, b) => {
    for (let i = 0; i < Math.max(a.k.length, b.k.length); i++) {
      const d = (a.k[i] ?? -1) - (b.k[i] ?? -1);
      if (d) return d;
    }
    return a.v.localeCompare(b.v);
  }).map((x) => x.v);
}
