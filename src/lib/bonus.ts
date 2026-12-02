import "server-only";
import { sql } from "./db";
import { activeBonusItems, getRules, peopleFigures, rosterAlerts, storeFigures } from "./data";
import { daysInMonth, monthStart } from "./dates";
import { payDate } from "./rules";

export type Check = { state: "done" | "warn" | "todo"; title: string; detail: string; link?: { href: string; label: string } };

/** 獎金頁與門市報表共用的資料 */
export async function bonusContext(month: string) {
  const [rules, figs, people, items, uploads, { alerts }] = await Promise.all([
    getRules(), storeFigures(month), peopleFigures(month), activeBonusItems(month),
    sql<{ bonus_item_id: number; file_name: string | null; created: string }[]>`
      select bonus_item_id, file_name, to_char(created_at at time zone 'Asia/Taipei', 'MM/DD') as created
      from uploads where kind = 'bonus_item' and month = ${monthStart(month)}`,
    rosterAlerts(month),
  ]);

  const lastDay = `${month}-${String(daysInMonth(month)).padStart(2, "0")}`;
  const pos = figs.uploads.pos_cashier;
  const checks: Check[] = [];
  checks.push(
    !pos ? { state: "todo", title: `${Number(month.slice(5))} 月 2B個人績效統計`, detail: "尚未匯入", link: { href: `/import?month=${month}&kind=pos`, label: "前往匯入" } }
    : pos.as_of !== lastDay ? { state: "warn", title: `${Number(month.slice(5))} 月 2B個人績效統計`, detail: `目前截至 ${Number(pos.as_of!.slice(5, 7))}/${Number(pos.as_of!.slice(8))}，月底請再匯入一次`, link: { href: `/import?month=${month}&kind=pos`, label: "前往匯入" } }
    : { state: "done", title: `${Number(month.slice(5))} 月 2B個人績效統計`, detail: `已匯入（截至 ${Number(lastDay.slice(5, 7))}/${Number(lastDay.slice(8))}）` },
  );
  const kpiStores = figs.stores.filter((s) => s.kpi);
  const kpiPending = kpiStores.filter((s) => !s.kpi!.complete);
  checks.push(kpiPending.length
    ? { state: "warn", title: `${Number(month.slice(5))} 月 KPI 實績`, detail: `${kpiPending.length} 家還有項目未填，KPI 加減暫以已填項目計算`, link: { href: `/kpi?month=${month}`, label: "前往填寫" } }
    : { state: "done", title: `${Number(month.slice(5))} 月 KPI 實績`, detail: "已填完，KPI 加減已算出" });
  checks.push(alerts.length
    ? { state: "warn", title: "人員名冊", detail: `有 ${alerts.length} 項提醒待處理`, link: { href: `/roster?month=${month}`, label: "前往名冊" } }
    : { state: "done", title: "人員名冊", detail: "沒有待處理的提醒" });

  const draftReasons: string[] = [];
  if (!pos || pos.as_of !== lastDay) draftReasons.push("POS 月底資料");
  for (const it of items) {
    const amounts = people.filter((p) => p.extras[it.id]);
    const sum = amounts.reduce((a, p) => a + p.extras[it.id], 0);
    const up = uploads.find((u) => u.bonus_item_id === it.id);
    if (up || amounts.length) {
      checks.push({ state: "done", title: it.label, detail: `${up ? `已上傳（${up.created}）・` : "已填 "}${amounts.length} 人，共 ${Math.round(sum).toLocaleString()} 元` });
    } else {
      checks.push({
        state: "todo", title: it.label,
        detail: it.source === "manual" ? "尚未填寫（在下方表格填金額）" : "尚未提供",
        link: it.source !== "manual" ? { href: `/import?month=${month}&kind=bonus:${it.id}`, label: "上傳檔案" } : undefined,
      });
      if (it.source !== "manual") draftReasons.push(it.label);
    }
  }

  return { rules, figs, people, items, checks, draftReasons, payDate: payDate(month, rules) };
}
