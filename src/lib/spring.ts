import "server-only";
import { sql } from "@/lib/db";
import { CLOSED, NORMAL, type SpStore, type Spring } from "@/lib/spring-types";
export type { Spring } from "@/lib/spring-types";

// 春節營業時間規劃：存在 settings 表的一筆（key＝'spring:2027'）。
// 門市名單照官網門市據點（不含快樂藥局），去年時段照 2026 春節海報。

export const SPRING_YEAR = 2027;
const KEY = `spring:${SPRING_YEAR}`;
const DAYS = ["02/05 除夕", "02/06 初一", "02/07 初二", "02/08 初三", "02/09 初四"];
const uid = () => Math.random().toString(36).slice(2, 10);

const A = "08:00-16:30", O = "10:00-18:30", K = "09:00-17:30", N = NORMAL, X = CLOSED;
const NIGHT = "00:00-04:00、11:00-00:00";
const STD = [A, O, O, O, N];

// [縣市, 行政區, 店號, 名稱, 2026 時段（null＝去年沒有，今年先空白）]
type Seed = [string, string, string, string, string[] | null, string[]?];
const SEED: Seed[] = [
  ["臺北市", "南港區", "0002", "南港", [A, "08:30-18:30", "08:30-21:00", "08:30-22:00", N]],
  ["臺北市", "南港區", "0040", "眾坡", STD],
  ["臺北市", "內湖區", "0003", "東湖", [A, K, "09:00-21:00", "09:00-21:00", N]],
  ["臺北市", "內湖區", "0004", "文德", STD],
  ["臺北市", "內湖區", "0027", "湖光", STD],
  ["臺北市", "內湖區", "0028", "誠功", STD],
  ["臺北市", "松山區", "0005", "富景", STD],
  ["臺北市", "文山區", "0022", "睦柵", STD],
  ["臺北市", "文山區", "0023", "睦新", STD],
  ["臺北市", "文山區", "0041", "景驊", STD],
  ["臺北市", "中正區", "0036", "中正", STD],
  ["臺北市", "中正區", "0051", "南華", ["09:00-16:30", O, O, O, N]],
  ["臺北市", "大同區", "0037", "大龍", STD],
  ["臺北市", "士林區", "0044", "通河", STD],
  ["臺北市", "北投區", "0064", "遵賢", null],
  ["新北市", "汐止區", "0009", "東科", [X, X, X, X, X]],
  ["新北市", "汐止區", "0026", "中興", STD],
  ["新北市", "汐止區", "0029", "矽忠", STD],
  ["新北市", "汐止區", "0032", "新欣", STD],
  ["新北市", "汐止區", "0045", "樟樹", STD],
  ["新北市", "中和區", "0017", "景新", STD],
  ["新北市", "中和區", "0019", "華興", STD],
  ["新北市", "中和區", "0024", "遠東", [X, X, X, X, X]],
  ["新北市", "中和區", "0025", "永禎", STD],
  ["新北市", "中和區", "0034", "新生", [A, O, O, "10:00-18:00", N]],
  ["新北市", "中和區", "0047", "馥興", STD],
  ["新北市", "中和區", "0050", "廣福", [A, "10:30-17:30", "10:30-17:30", "10:30-17:30", N]],
  ["新北市", "永和區", "0018", "永和", STD],
  ["新北市", "永和區", "0030", "筑林", STD],
  ["新北市", "永和區", "0035", "民誌", STD],
  ["新北市", "新店區", "0020", "惠國", STD],
  ["新北市", "新店區", "0021", "新店", STD],
  ["新北市", "新店區", "0031", "安程", STD],
  ["新北市", "新店區", "0039", "大豐", STD],
  ["新北市", "新店區", "0048", "菁談", STD],
  ["新北市", "板橋區", "0033", "華德", STD],
  ["新北市", "瑞芳區", "0038", "瑞方", [A, "09:00-19:30", "09:00-19:30", "09:00-19:30", N]],
  ["新北市", "金山區", "0042", "金釤", ["09:00-16:30", "09:00-16:30", "09:00-16:30", "09:00-16:30", N]],
  ["新北市", "樹林區", "0043", "樹林", STD],
  ["新北市", "土城區", "0052", "詠峰", STD],
  ["基隆市", "七堵區", "0007", "七堵", [A, "08:00-18:00", "08:00-18:00", "08:00-18:00", N]],
  ["基隆市", "中山區", "0008", "安一", [A, K, K, K, N]],
  ["基隆市", "中正區", "0010", "義一", STD],
  ["基隆市", "中正區", "0015", "新豐", [A, K, K, K, N]],
  ["基隆市", "暖暖區", "0012", "暖暖", [A, K, K, K, N]],
  ["基隆市", "仁愛區", "0014", "仁愛", [A, K, K, K, N]],
  ["桃園市", "楊梅區", "0053", "怡仁", null],
  ["新竹縣", "湖口鄉", "0049", "明湖", ["08:00-17:00", "08:00-18:00", "08:00-18:00", "08:00-18:00", N]],
  ["臺中市", "南區", "0063", "芊美", null],
  ["臺南市", "中西區", "0054", "永華", null],
  ["臺南市", "中西區", "0065", "武勝", null],
  ["臺南市", "南區", "0055", "芊億", null],
  ["臺南市", "安南區", "0056", "鞍中", null],
  ["臺南市", "東區", "0057", "苳門", null],
  ["臺南市", "東區", "0058", "中鏵", null],
  ["臺南市", "東區", "0059", "崇明", null],
  ["高雄市", "小港區", "0011", "小港", [A, K, K, K, N]],
  ["高雄市", "鳳山區", "0046", "鳳杉", ["08:00-16:00", "17:00-22:00", "17:00-22:00", "17:00-22:00", N]],
  ["高雄市", "三民區", "0060", "建恭", null],
  ["高雄市", "苓雅區", "0061", "正言", null],
  ["屏東縣", "屏東市", "0062", "廣東", null],
];

function defaultPresets(stores: SpStore[]) {
  const head = [A, O, K, "08:00-18:00", NIGHT, N, X];
  const count = new Map<string, number>();
  for (const s of stores) for (const v of s.hours) if (v) count.set(v, (count.get(v) ?? 0) + 1);
  const rest = [...count.entries()].filter(([v]) => !head.includes(v)).sort((a, b) => b[1] - a[1]).map(([v]) => v);
  return [...head, ...rest];
}

function fresh(): Spring {
  const stores: SpStore[] = SEED.map(([city, district, code, name, last, now]) => ({
    id: code, code, name, city, district,
    hours: (now ?? last ?? ["", "", "", "", ""]).slice(),
    last: last ? last.slice() : null,
  }));
  return { key: KEY, title: `${SPRING_YEAR} 春節營業時間`, days: DAYS.slice(), presets: defaultPresets(stores), stores, savedAt: null, savedBy: null };
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const five = (v: unknown, max: number) => {
  const a = Array.isArray(v) ? v : [];
  return DAYS.map((_, i) => str(a[i], max));
};

function clean(v: unknown, savedAt: string | null, savedBy: string | null): Spring {
  const o = (v ?? {}) as Record<string, unknown>;
  const ids = new Set<string>();
  const stores = (Array.isArray(o.stores) ? o.stores : []).slice(0, 200).map((x) => {
    const s = (x ?? {}) as Record<string, unknown>;
    let id = str(s.id, 12);
    if (!/^[a-z0-9]{1,12}$/i.test(id) || ids.has(id)) id = uid();
    ids.add(id);
    return {
      id, code: str(s.code, 6), name: str(s.name, 12) || "未命名",
      city: str(s.city, 8) || "其他", district: str(s.district, 8),
      hours: five(s.hours, 40),
      last: Array.isArray(s.last) ? five(s.last, 40) : null,
    };
  });
  const days = five(o.days, 20).map((d, i) => d || DAYS[i]);
  const presets = [...new Set((Array.isArray(o.presets) ? o.presets : []).map((p) => str(p, 40)).filter(Boolean))].slice(0, 40);
  return { key: KEY, title: str(o.title, 60), days, presets, stores, savedAt, savedBy };
}

export async function getSpring(): Promise<Spring> {
  const [row] = await sql<{ value: Spring }[]>`select value from settings where key = ${KEY}`;
  if (!row) return fresh();
  return clean(row.value, row.value.savedAt ?? null, row.value.savedBy ?? null);
}

export async function putSpring(v: unknown, baseSavedAt: string | null, by: string): Promise<{ ok: true; board: Spring } | { ok: false; error: string }> {
  return sql.begin(async (tx) => {
    const [row] = await tx<{ value: Spring }[]>`select value from settings where key = ${KEY} for update`;
    const cur = row?.value.savedAt ?? null;
    if (cur !== baseSavedAt) return { ok: false as const, error: `${row?.value.savedBy ?? "別人"} 剛剛也改過，請先重新整理再修改（你的修改還在畫面上，可以先抄下來）` };
    const board = clean(v, new Date().toISOString(), by);
    await tx`insert into settings (key, value) values (${KEY}, ${tx.json(board as never)}) on conflict (key) do update set value = excluded.value`;
    return { ok: true as const, board };
  });
}

/** 回到預設（官網門市＋去年時段），還沒存 */
export const springDefault = fresh;
