import { NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { defaultMonth, storeFigures } from "@/lib/data";
import { isMonth } from "@/lib/dates";
import { TIER_NAMES } from "@/lib/rules";
import { xlsxResponse } from "@/lib/xlsx";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "member")) return new Response("沒有權限", { status: 403 });
  const p = req.nextUrl.searchParams.get("month");
  const month = isMonth(p) ? p : await defaultMonth();
  const figs = await storeFigures(month);
  const pct = "0.0%";
  return xlsxResponse(
    `業績總覽_${month}.xlsx`,
    ["店號", "門市", "計算天數", "月毛利", "日均目標", "實際日均", "達成率", "達標檻數", "檻別獎金", "距下一檻月毛利", "KPI加減", "KPI後基數", "總來客數", "日均來客數", "加購發票數", "加購率", "慢箋目標", "實際慢箋"],
    figs.stores.map((s) => [
      s.code, s.name, s.days, s.gp, s.dailyTarget, s.dailyActual, s.achievement,
      s.tier ? TIER_NAMES[s.tier.tier] : null, s.tier?.bonus, s.tier?.nextMonthlyGap == null ? null : Math.round(s.tier.nextMonthlyGap),
      s.kpi_adjust ? s.kpi?.adjust : "不適用", s.base, s.customers, s.dailyCustomers, s.addonInvoices, s.addonRate, s.chronicTarget, s.chronicActual,
    ]),
    { 6: pct, 10: pct, 13: "#,##0.0", 15: "0.00%" },
  );
}
