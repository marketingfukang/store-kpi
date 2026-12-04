import Link from "next/link";
import { getScope, personInView } from "@/lib/scope";
import { BonusClosed } from "@/components/BonusClosed";
import { availableMonths, defaultMonth, ensureMonth } from "@/lib/data";
import { bonusContext } from "@/lib/bonus";
import { daysInMonth, isMonth } from "@/lib/dates";
import { fmtInt } from "@/lib/format";
import { MonthSelect } from "@/components/MonthSelect";
import { OkIcon, TodoIcon, WarnIcon } from "@/components/ui";
import { BonusTable } from "./BonusTable";

export default async function BonusPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const sc = await getScope();
  if (!sc.canBonus) return <BonusClosed />;
  const sp = await searchParams;
  const month = isMonth(sp.month) ? sp.month : await defaultMonth();
  await ensureMonth(month);
  const [months, ctx] = await Promise.all([availableMonths(), bonusContext(month, { storeIds: sc.viewStoreIds, person: (p) => personInView(sc, p) })]);
  const { stores, people, items, checks } = ctx;
  const m = Number(month.slice(5));

  const team = people.reduce((a, p) => a + p.teamBonus, 0);
  const itemSum = (id: number) => people.reduce((a, p) => a + (p.extras[id] ?? 0), 0);
  const itemCount = (id: number) => people.filter((p) => p.extras[id]).length;
  const total = people.reduce((a, p) => a + p.total, 0);
  const winners = people.filter((p) => p.teamBonus > 0).length;
  const hitStores = stores.filter((s) => (s.tier?.tier ?? 0) > 0).length;
  const doneCount = checks.filter((c) => c.state === "done").length;

  return (
    <>
      <div className="head">
        <div>
          <h1>
            {m} 月業績獎金・{sc.label}
            <span className="tag" style={{ fontSize: 14, marginLeft: 10, padding: "2px 10px", verticalAlign: 5 }}>📅 {ctx.payDate} 發放</span>
          </h1>
          <p className="sub">業績期間 {m}/1–{m}/{daysInMonth(month)}・團體獎金依 {m} 月 POS 計算；其他獎金依各自月份</p>
        </div>
        <div className="actions">
          <MonthSelect month={month} months={months} suffix="業績獎金" />
          <a className="btn" href={`/api/export/bonus?month=${month}`}>匯出 Excel</a>
          <a className="btn" href={`/api/export/bonus-hr?month=${month}`} title="店號 0054–0063：工號／科目代碼（FK206 團體獎金、FK207 單品獎金）／金額">匯出給人資</a>
        </div>
      </div>

      <div className="tabs">
        <Link href={`/bonus?month=${month}`} aria-current="page">各店獎金</Link>
        <Link href={`/bonus/report?month=${month}`}>門市報表（傳給門市）</Link>
      </div>

      <section className="card">
        <div className="card-head"><h2>發放前檢查</h2><span className="muted small">完成 {doneCount}／{checks.length} 項</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 10 }}>
          {checks.map((c) => (
            <div key={c.title} style={{
              border: "1px solid", borderRadius: 12, padding: 12, display: "grid", gap: 6, alignContent: "start",
              background: c.state === "done" ? "#F1F6F2" : c.state === "warn" ? "var(--warn-wash)" : "#fff",
              borderColor: c.state === "done" ? "#D5E4D9" : c.state === "warn" ? "#EEDCB4" : "var(--line)",
            }}>
              <div className="row" style={{ gap: 7, fontWeight: 600, fontSize: 14, flexWrap: "nowrap" }}>
                {c.state === "done" ? <OkIcon /> : c.state === "warn" ? <WarnIcon size={16} /> : <TodoIcon />}{c.title}
              </div>
              <div className="muted" style={{ fontSize: 12.5 }}>{c.detail}</div>
              {c.link && <Link className="btn sm" href={c.link.href} style={{ justifySelf: "start" }}>{c.link.label}</Link>}
            </div>
          ))}
        </div>
      </section>

      <section className="tiles" style={{ gridTemplateColumns: `repeat(${Math.min(5, 2 + items.length)}, minmax(0,1fr))` }}>
        <div className="card tile primary">
          <span className="label">獎金總額（目前）</span>
          <span className="value num">{fmtInt(total)}<small>元</small></span>
          <span className="meta">{ctx.draftReasons.length ? `${ctx.draftReasons.join("、")}加入後會再變動` : "所有項目都已加入"}</span>
        </div>
        <div className="card tile">
          <span className="label">{m} 月團體獎金</span>
          <span className="value num">{fmtInt(team)}<small>元</small></span>
          <span className="meta">{hitStores} 家達標・{winners} 人領取</span>
        </div>
        {items.map((it) => (
          <div className="card tile" key={it.id}>
            <span className="label">{it.label}</span>
            {itemCount(it.id) ? (
              <><span className="value num">{fmtInt(itemSum(it.id))}<small>元</small></span><span className="meta">{itemCount(it.id)} 人</span></>
            ) : (
              <><span className="value pending">{it.source === "manual" ? "尚未填寫" : "尚未提供"}</span><span className="meta">{it.source === "manual" ? "在下方表格填寫" : "上傳後依工號自動加總"}</span></>
            )}
          </div>
        ))}
      </section>

      <BonusTable
        month={month}
        readOnly={!sc.canEdit}
        stores={stores.filter((s) => s.is_active).map((s) => ({
          id: s.id, code: s.code, name: s.name, kpiAdjust: s.kpi_adjust,
          tier: s.tier?.tier ?? null, tierBonus: s.tier?.bonus ?? null, adjust: s.kpi?.adjust ?? null, base: s.base,
        }))}
        people={people}
        items={items.map((i) => ({ id: i.id, label: i.label, manual: i.source !== "upload" }))}
      />

      <div className="note">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot.webp" alt="" />
        <span>團體獎金＝KPI 後基數 × 計獎率（上限 {Math.round(ctx.rules.rate_cap * 100)}%）× 考核比例；其他獎金不打折，PT、督導、支援人員都可以領。</span>
      </div>
    </>
  );
}
