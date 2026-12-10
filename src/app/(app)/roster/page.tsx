import { getScope, personInView } from "@/lib/scope";
import { availableMonths, defaultMonth, ensureMonth, listStores, peopleFigures, rosterAlerts, storeFigures } from "@/lib/data";
import { isMonth, monthLabel } from "@/lib/dates";
import { MonthSelect } from "@/components/MonthSelect";
import { RosterClient } from "./RosterClient";
import { Whiteboard } from "./Whiteboard";
import { getWhiteboard } from "@/lib/whiteboard";

export default async function RosterPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const sc = await getScope();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);
  const [months, stores, people, { alerts, supportCheck }, figs, board] = await Promise.all([
    availableMonths(), listStores(), peopleFigures(month), rosterAlerts(month), storeFigures(month),
    sc.canBonus ? getWhiteboard() : null,
  ]);
  const viewFigs = figs.stores.filter((s) => sc.viewStoreIds.has(s.id));
  const posAsOf = viewFigs.map((s) => s.asOf).filter((v): v is string => !!v).sort().pop() ?? null;
  const inView = people.filter((p) => personInView(sc, p));
  const ids = new Set(inView.map((p) => p.id));
  const viewAlerts = alerts.filter((a) => a.type === "duplicate" ? a.people.some((x) => ids.has(x.id)) : ids.has(a.person.id));
  // 已離職、這個月不在名冊，只因為還有獎金或 POS 毛利才被帶出來的人：不放進名冊，另外列一行說明
  const gone = (p: (typeof people)[number]) => !p.inRoster && p.leftOn != null;
  const editable = sc.stores.filter((s) => s.is_active && sc.editStoreIds.has(s.id) && sc.viewStoreIds.has(s.id));

  return (
    <>
      <div className="head">
        <div>
          <h1>人員名冊・{sc.label}・{monthLabel(month)}</h1>
          <p className="sub">每月資料預設沿用上月，有變動才改；修改後自動儲存。個人目標包含跨店支援。</p>
        </div>
        <div className="actions"><MonthSelect month={month} months={months} /></div>
      </div>
      {/* 人力白板：阿棉區、家妃區督導與管理者看得到；只是白板，不會改名冊 */}
      {board && <Whiteboard initial={board} readOnly={!sc.canBonus} />}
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
