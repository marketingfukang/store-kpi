import { NextRequest } from "next/server";
import { actionScope, personInView } from "@/lib/scope";
import { defaultMonth, listStores } from "@/lib/data";
import { bonusContext } from "@/lib/bonus";
import { isMonth } from "@/lib/dates";
import { xlsxResponse } from "@/lib/xlsx";

// 給人資的獎金匯入檔：店號 0054–0063，每人兩列（團體獎金、單品獎金），金額 0 的不列
const STORE_FROM = "0054";
const STORE_TO = "0063";
const TEAM = "FK206"; // 團體獎金
const ITEM = "FK207"; // 單品獎金（美妝／單品、團購、滿額單品等其他獎金合計）

export async function GET(req: NextRequest) {
  const sc = await actionScope().catch(() => null);
  if (!sc || !sc.canBonus) return new Response("沒有權限", { status: 403 });
  const p = req.nextUrl.searchParams.get("month");
  const month = isMonth(p) ? p : await defaultMonth();
  const [ctx, stores] = await Promise.all([bonusContext(month, { storeIds: sc.viewStoreIds, person: (x) => personInView(sc, x) }), listStores()]);
  const code = new Map(stores.map((s) => [s.id, s.code]));
  const inRange = (id: number | null) => { const c = id == null ? null : code.get(id); return !!c && c >= STORE_FROM && c <= STORE_TO; };
  const people = ctx.people
    .filter((x) => inRange(x.storeId))
    .sort((a, b) => code.get(a.storeId!)!.localeCompare(code.get(b.storeId!)!) || a.code.localeCompare(b.code));
  const rows: (string | number)[][] = [];
  for (const x of people) {
    const team = Math.round(x.teamBonus ?? 0);
    const items = Math.round(ctx.items.reduce((s, i) => s + (x.extras[i.id] ?? 0), 0));
    if (team) rows.push([x.code, TEAM, team]);
    if (items) rows.push([x.code, ITEM, items]);
  }
  return xlsxResponse(
    `${Number(month.slice(5))}月獎金_人資匯入_${STORE_FROM}-${STORE_TO}.xlsx`,
    ["A001/工號", "A002/科目代碼", "A003/金額"],
    rows,
  );
}
