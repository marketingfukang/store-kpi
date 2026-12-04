import "server-only";
import { sql } from "./db";
import { activeBonusItems, getRules, peopleFigures, rosterAlerts, storeFigures, type PersonFig } from "./data";
import { daysInMonth, monthStart } from "./dates";
import { BONUS_REGIONS, payDate } from "./rules";

export type Check = { state: "done" | "warn" | "todo"; title: string; detail: string; link?: { href: string; label: string } };

/** 只看某一區時：哪些門市、哪些人 */
export type BonusView = { storeIds: Set<number>; person: (p: PersonFig) => boolean };

/** 獎金頁與門市報表共用的資料（view 有給就只算該區） */
export async function bonusContext(month: string, view?: BonusView) {
  const [rules, figs, allPeople, items, uploads, { alerts: allAlerts }] = await Promise.all([
    getRules(), storeFigures(month), peopleFigures(month), activeBonusItems(month),
    sql<{ bonus_item_id: number; file_name: string | null; created: string }[]>`
      select bonus_item_id, file_name, to_char(created_at at time zone 'Asia/Taipei', 'MM/DD') as created
      from uploads where kind = 'bonus_item' and month = ${monthStart(month)}`,
    rosterAlerts(month),
  ]);
  // 獎金目前只有部分區（BONUS_REGIONS）使用：只列這些區的門市；
  // 其他區的人如果有獎金（例如美妝、單品檔裡出現支援人員），放到「沒有本店」，不算團體獎金。
  const regionRows = BONUS_REGIONS ? await sql<{ id: number }[]>`select id from regions where name = any(${BONUS_REGIONS})` : [];
  const bonusRegionIds = new Set(regionRows.map((r) => r.id));
  const inBonus = (storeId: number | null) => !BONUS_REGIONS || (storeId != null && bonusRegionIds.has(figs.stores.find((s) => s.id === storeId)?.region_id ?? -1));
  const extrasSum = (p: PersonFig) => Object.values(p.extras).reduce((a, v) => a + v, 0);
  const linked = (p: PersonFig) => p.byStore.some((b) => inBonus(b.storeId)) || inBonus(p.homeStoreId);
  const scoped = allPeople
    // 沒有本店的人：名冊裡本來就排「沒有本店」、有獎金、或跟這幾區有關（在這幾區賣過東西、所屬門市在這幾區）才列
    .filter((p) => inBonus(p.storeId) || (p.storeId == null && p.inRoster) || extrasSum(p) !== 0 || linked(p))
    .map((p) => p.storeId != null && !inBonus(p.storeId)
      ? { ...p, storeId: null, eligible: false, teamBonus: 0, achievement: null, rate: null, total: extrasSum(p) }
      : p);
  // 看某一區時：跟這幾區都沒關係、只有獎金的人，每個獎金區都列出來，免得找不到
  const people = view ? scoped.filter((p) => view.person(p) || (p.storeId == null && extrasSum(p) !== 0 && !linked(p))) : scoped;
  const stores = figs.stores.filter((s) => (!view || view.storeIds.has(s.id)) && inBonus(s.id));
  const ids = new Set(people.map((p) => p.id));
  const alerts = view ? allAlerts.filter((a) => a.type === "duplicate" ? a.people.some((x) => ids.has(x.id)) : ids.has(a.person.id)) : allAlerts;

  const lastDay = `${month}-${String(daysInMonth(month)).padStart(2, "0")}`;
  // 2B個人績效統計：每家店各自看截止日
  const active = stores.filter((s) => s.is_active);
  const noPos = active.filter((s) => !s.asOf);
  const notEnd = active.filter((s) => s.asOf && s.asOf !== lastDay);
  const md = (d: string) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
  const posTitle = `${Number(month.slice(5))} 月 2B個人績效統計`;
  const posLink = { href: `/import?month=${month}&kind=pos`, label: "前往匯入" };
  const checks: Check[] = [];
  checks.push(
    noPos.length === active.length ? { state: "todo", title: posTitle, detail: "尚未匯入", link: posLink }
    : noPos.length ? { state: "warn", title: posTitle, detail: `${noPos.length} 家還沒有資料：${noPos.slice(0, 6).map((s) => s.name).join("、")}${noPos.length > 6 ? "…" : ""}`, link: posLink }
    : notEnd.length ? { state: "warn", title: posTitle, detail: `${notEnd.length} 家目前截至 ${md(notEnd.map((s) => s.asOf!).sort()[0])}，月底請再匯入一次`, link: posLink }
    : { state: "done", title: posTitle, detail: `已匯入（截至 ${md(lastDay)}）` },
  );
  const kpiStores = stores.filter((s) => s.kpi);
  const kpiPending = kpiStores.filter((s) => !s.kpi!.complete);
  checks.push(kpiPending.length
    ? { state: "warn", title: `${Number(month.slice(5))} 月 KPI 實績`, detail: `${kpiPending.length} 家還有項目未填，KPI 加減暫以已填項目計算`, link: { href: `/kpi?month=${month}`, label: "前往填寫" } }
    : { state: "done", title: `${Number(month.slice(5))} 月 KPI 實績`, detail: "已填完，KPI 加減已算出" });
  checks.push(alerts.length
    ? { state: "warn", title: "人員名冊", detail: `有 ${alerts.length} 項提醒待處理`, link: { href: `/roster?month=${month}`, label: "前往名冊" } }
    : { state: "done", title: "人員名冊", detail: "沒有待處理的提醒" });

  const draftReasons: string[] = [];
  if (noPos.length || notEnd.length) draftReasons.push("POS 月底資料");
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

  return { rules, figs, stores, people, items, checks, draftReasons, payDate: payDate(month, rules) };
}
