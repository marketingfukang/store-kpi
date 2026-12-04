import { getScope, importRegionId, importStoreIds } from "@/lib/scope";
import { sql } from "@/lib/db";
import { activeBonusItems, availableMonths, listStores } from "@/lib/data";
import { addMonths, currentMonth, daysInMonth, isMonth, monthLabel, monthStart, todayTW } from "@/lib/dates";
import { MonthSelect } from "@/components/MonthSelect";
import { ImportClient, type UploadRow } from "./ImportClient";

export default async function ImportPage({ searchParams }: { searchParams: Promise<{ month?: string; kind?: string }> }) {
  const sc = await getScope();
  const sp = await searchParams;
  const regionId = importRegionId(sc);
  const scopeLabel = sc.isAdmin ? sc.label : sc.regions.find((r) => r.id === sc.user.region_id)?.name ?? "";
  const scopeStores = importStoreIds(sc);
  const today = todayTW();
  // 每月前 10 天，預設匯入上個月
  const fallback = Number(today.slice(8, 10)) <= 10 ? addMonths(currentMonth(), -1) : currentMonth();
  const month = isMonth(sp.month) ? sp.month : fallback;
  const lastDay = `${month}-${String(daysInMonth(month)).padStart(2, "0")}`;
  const yesterday = new Date(Date.parse(`${today}T00:00:00Z`) - 86400000).toISOString().slice(0, 10);
  const defaultAsOf = month < currentMonth() ? lastDay : yesterday.slice(0, 7) === month ? yesterday : `${month}-01`;

  const [months, stores, codes, items, uploads] = await Promise.all([
    availableMonths(),
    listStores(),
    sql<{ code: string }[]>`select code from employees union select alias_code from employee_aliases`,
    activeBonusItems(month),
    sql<UploadRow[]>`
      select u.id, u.kind, u.as_of, u.bonus_item_id, u.file_name, u.row_count, u.summary,
             to_char(u.created_at at time zone 'Asia/Taipei', 'MM/DD HH24:MI') as created, a.display_name as by,
             r.name as region, ${sc.isAdmin}::boolean or u.region_id is not distinct from ${sc.user.region_id ?? -1}::int as mine
      from uploads u left join app_users a on a.id = u.uploaded_by left join regions r on r.id = u.region_id
      where u.month = ${monthStart(month)}
        and (${regionId}::int is null or u.region_id is null or u.region_id = ${regionId}::int)
      order by u.created_at desc`,
  ]);

  return (
    <>
      <div className="head">
        <div>
          <h1>資料匯入・{scopeLabel || sc.label}・{monthLabel(month)}</h1>
          <p className="sub">上傳 Excel／CSV，或直接從 Excel 複製貼上。系統會先檢查並預覽，確認後才寫入；同一月份、同一截止日重新匯入會直接取代舊資料。</p>
        </div>
        <div className="actions">
          <MonthSelect month={month} months={months} />
        </div>
      </div>
      <ImportClient
        month={month}
        defaultAsOf={defaultAsOf}
        lastDay={lastDay}
        stores={stores.map((s) => ({ code: s.code, name: s.name }))}
        scopeCodes={stores.filter((s) => scopeStores.has(s.id)).map((s) => s.code)}
        scopeLabel={scopeLabel}
        canImport={sc.isAdmin || (sc.user.region_id != null && sc.canEdit)}
        knownCodes={codes.map((c) => c.code)}
        bonusItems={items.filter((i) => sc.canBonus && i.source !== "manual").map((i) => ({ id: i.id, label: i.label }))}
        uploads={sc.canBonus ? uploads : uploads.filter((u) => u.kind !== "bonus_item")}
        initialKind={sp.kind}
      />
    </>
  );
}
