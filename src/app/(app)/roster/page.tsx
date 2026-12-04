import { getScope, personInView } from "@/lib/scope";
import { availableMonths, defaultMonth, ensureMonth, listStores, peopleFigures, rosterAlerts, storeFigures } from "@/lib/data";
import { isMonth, monthLabel } from "@/lib/dates";
import { MonthSelect } from "@/components/MonthSelect";
import { RosterClient } from "./RosterClient";
import { StaffBoard } from "./StaffBoard";
import { BONUS_REGIONS } from "@/lib/rules";

export default async function RosterPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const sc = await getScope();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);
  const [months, stores, people, { alerts, supportCheck }, figs] = await Promise.all([
    availableMonths(), listStores(), peopleFigures(month), rosterAlerts(month), storeFigures(month),
  ]);
  const viewFigs = figs.stores.filter((s) => sc.viewStoreIds.has(s.id));
  const posAsOf = viewFigs.map((s) => s.asOf).filter((v): v is string => !!v).sort().pop() ?? null;
  const inView = people.filter((p) => personInView(sc, p));
  const ids = new Set(inView.map((p) => p.id));
  const viewAlerts = alerts.filter((a) => a.type === "duplicate" ? a.people.some((x) => ids.has(x.id)) : ids.has(a.person.id));
  // 已離職、這個月不在名冊，只因為還有獎金或 POS 毛利才被帶出來的人：不放進名冊，另外列一行說明
  const gone = (p: (typeof people)[number]) => !p.inRoster && p.leftOn != null;
  const editable = sc.stores.filter((s) => s.is_active && sc.editStoreIds.has(s.id) && sc.viewStoreIds.has(s.id));
  // 人力配置：開放獎金的區（阿棉區、家妃區）的門市
  const boardRegions = sc.regions.filter((r) => !BONUS_REGIONS || BONUS_REGIONS.includes(r.name));
  const boardStores = boardRegions.flatMap((r) => sc.stores
    .filter((s) => s.is_active && s.region_id === r.id && sc.viewStoreIds.has(s.id))
    .map((s) => ({ id: s.id, code: s.code, name: s.name, region: r.name, editable: sc.editStoreIds.has(s.id) })));
  const boardIds = new Set(boardStores.map((s) => s.id));

  return (
    <>
      <div className="head">
        <div>
          <h1>人員名冊・{sc.label}・{monthLabel(month)}</h1>
          <p className="sub">每月資料預設沿用上月，有變動才改；修改後自動儲存。個人目標包含跨店支援。</p>
        </div>
        <div className="actions"><MonthSelect month={month} months={months} /></div>
      </div>
      {boardStores.length > 0 && (
        <StaffBoard month={month} stores={boardStores} readOnly={!sc.canEdit}
          people={inView.filter((p) => !gone(p) && p.inRoster && p.storeId != null && boardIds.has(p.storeId)
            // 所屬門市在別區的支援人員（例如湖光的人排在永華）不列入人力配置
            && !(p.homeStoreId != null && !boardIds.has(p.homeStoreId)))} />
      )}
      <RosterClient
        month={month}
        stores={stores.filter((s) => s.is_active && sc.viewStoreIds.has(s.id)).map((s) => ({ id: s.id, code: s.code, name: s.name }))}
        editStores={editable.map((s) => ({ id: s.id, code: s.code, name: s.name }))}
        readOnly={!sc.canEdit}
        people={inView.filter((p) => !gone(p))}
        gone={inView.filter(gone)}
        alerts={viewAlerts}
        supportCheck={supportCheck}
        posInfo={posAsOf ? `已匯入 2B個人績效統計（截至 ${Number(posAsOf.slice(5, 7))}/${Number(posAsOf.slice(8, 10))}）後自動檢查` : "匯入本月 2B個人績效統計後會自動檢查"}
        hasPos={!!posAsOf}
      />
    </>
  );
}
