import { NextRequest } from "next/server";
import { actionScope, personInView } from "@/lib/scope";
import { defaultMonth, listStores } from "@/lib/data";
import { bonusContext } from "@/lib/bonus";
import { isMonth } from "@/lib/dates";
import { xlsxResponse } from "@/lib/xlsx";

const LV = ["零階", "一階", "二階", "三階"];

export async function GET(req: NextRequest) {
  const sc = await actionScope().catch(() => null);
  if (!sc || !sc.canBonus) return new Response("沒有權限", { status: 403 });
  const p = req.nextUrl.searchParams.get("month");
  const month = isMonth(p) ? p : await defaultMonth();
  const [ctx, stores] = await Promise.all([bonusContext(month, { storeIds: sc.viewStoreIds, person: (p) => personInView(sc, p) }), listStores()]);
  const store = new Map(stores.map((s) => [s.id, s]));
  const people = [...ctx.people].sort((a, b) =>
    (store.get(a.storeId ?? -1)?.code ?? "9999").localeCompare(store.get(b.storeId ?? -1)?.code ?? "9999") || a.code.localeCompare(b.code));
  return xlsxResponse(
    `${Number(month.slice(5))}月業績獎金_${sc.label}_${ctx.payDate.replace("/", "月")}日發放.xlsx`,
    ["本店店號", "本店", "員編", "姓名", "職稱", "跨店總毛利", "個人目標", "達成率", "計獎率", "考核", "考核比例", "計獎", "團體獎金", ...ctx.items.map((i) => i.label), "獎金總額"],
    people.map((x) => {
      const s = x.storeId ? store.get(x.storeId) : null;
      return [
        s?.code ?? "", s?.name ?? "督導／支援", x.code, x.name, x.title, x.hasPos ? Math.round(x.crossGp) : null, x.target,
        x.achievement, x.eligible ? x.rate : null, LV[x.level], x.ratio, x.eligible && s ? "是" : "否", x.teamBonus,
        ...ctx.items.map((i) => x.extras[i.id] ?? 0), x.total,
      ];
    }),
    { 7: "0.0%", 8: "0.0%", 10: "0.0%" },
  );
}
