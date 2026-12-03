import { requireUser } from "@/lib/auth";
import { availableMonths, defaultMonth, ensureMonth, listStores, peopleFigures, rosterAlerts, storeFigures } from "@/lib/data";
import { isMonth, monthLabel } from "@/lib/dates";
import { MonthSelect } from "@/components/MonthSelect";
import { RosterClient } from "./RosterClient";

export default async function RosterPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  await requireUser();
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);
  const [months, stores, people, { alerts, supportCheck }, figs] = await Promise.all([
    availableMonths(), listStores(), peopleFigures(month), rosterAlerts(month), storeFigures(month),
  ]);
  const pos = figs.uploads.pos_cashier;
  // 已離職、這個月不在名冊，只因為還有獎金或 POS 毛利才被帶出來的人：不放進名冊，另外列一行說明
  const gone = (p: (typeof people)[number]) => !p.inRoster && p.leftOn != null;

  return (
    <>
      <div className="head">
        <div>
          <h1>人員名冊・{monthLabel(month)}</h1>
          <p className="sub">每月資料預設沿用上月，有變動才改；修改後自動儲存。個人目標包含跨店支援。</p>
        </div>
        <div className="actions"><MonthSelect month={month} months={months} /></div>
      </div>
      <RosterClient
        month={month}
        stores={stores.filter((s) => s.is_active).map((s) => ({ id: s.id, code: s.code, name: s.name }))}
        people={people.filter((p) => !gone(p))}
        gone={people.filter(gone)}
        alerts={alerts}
        supportCheck={supportCheck}
        posInfo={pos ? `已匯入 2B個人績效統計（截至 ${Number(pos.as_of!.slice(5, 7))}/${Number(pos.as_of!.slice(8, 10))}）後自動檢查` : "匯入本月 2B個人績效統計後會自動檢查"}
        hasPos={!!pos}
      />
    </>
  );
}
