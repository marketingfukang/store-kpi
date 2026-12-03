import Link from "next/link";
import { requireUser, ROLE_LABEL, type Role } from "@/lib/auth";
import { sql } from "@/lib/db";
import { getRules, listBonusItems, listKpiItems, listStores } from "@/lib/data";
import { ActionForm } from "@/components/ActionForm";
import { listRegions } from "@/lib/scope";
import { saveBonusItem, saveKpiItem, saveRegion, saveRules, saveStore, setUserRole } from "./actions";

const TABS = [
  { key: "regions", label: "督導區" },
  { key: "stores", label: "門市" },
  { key: "kpi", label: "KPI 項目" },
  { key: "bonus", label: "獎金項目" },
  { key: "rules", label: "計算規則" },
  { key: "users", label: "帳號" },
];

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const me = await requireUser();
  const admin = me.role === "admin";
  const { tab: t } = await searchParams;
  const tab = TABS.some((x) => x.key === t) ? t! : "stores";

  return (
    <>
      <div className="head">
        <div>
          <h1>設定</h1>
          <p className="sub">{admin ? "門市、KPI 指標、獎金項目與計算規則都可以在這裡調整，改完會套用到所有畫面。" : "只有管理者可以修改設定，你目前可以查看。"}</p>
        </div>
      </div>
      <div className="tabs">
        {TABS.map((x) => <Link key={x.key} href={`/settings?tab=${x.key}`} aria-current={x.key === tab ? "page" : undefined}>{x.label}</Link>)}
      </div>
      <fieldset disabled={!admin} style={{ border: "none", padding: 0, margin: 0, minWidth: 0 }}>
        {tab === "regions" && <Regions />}
        {tab === "stores" && <Stores />}
        {tab === "kpi" && <KpiItems />}
        {tab === "bonus" && <BonusItems />}
        {tab === "rules" && <RulesForm />}
        {tab === "users" && <Users meId={me.id} />}
      </fieldset>
    </>
  );
}

async function Regions() {
  const [regions, stores] = await Promise.all([listRegions(), listStores()]);
  return (
    <section className="card stack">
      <div className="muted small">每位督導一區。門市要歸到哪一區，到「門市」分頁設定；督導帳號要看哪一區，到「帳號」分頁設定。排序數字小的排前面。</div>
      <div className="stack" style={{ gap: 0 }}>
        {regions.map((r) => {
          const list = stores.filter((s) => s.region_id === r.id);
          return (
            <ActionForm key={r.id} action={saveRegion} className="row" style={{ padding: "8px 0", borderTop: "1px solid var(--grid)" }}>
              <input type="hidden" name="id" value={r.id} />
              <input className="input" name="sort_order" defaultValue={r.sort_order} style={{ width: 70 }} aria-label="排序" />
              <input className="input" name="name" defaultValue={r.name} style={{ width: 140 }} aria-label="區域名稱" />
              <span className="muted small" style={{ flex: 1 }}>{list.length} 家：{list.map((s) => s.name).join("、") || "—"}</span>
              <button className="btn sm" type="submit">儲存</button>
            </ActionForm>
          );
        })}
      </div>
      <ActionForm action={saveRegion} className="row" style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
        <input className="input" name="sort_order" placeholder="排序" style={{ width: 70 }} />
        <input className="input" name="name" placeholder="區域名稱，例如 阿棉區" style={{ width: 200 }} />
        <button className="btn sm primary" type="submit">新增督導區</button>
      </ActionForm>
    </section>
  );
}

async function Stores() {
  const [stores, regions] = await Promise.all([listStores(), listRegions()]);
  const groups = [...regions.map((r) => ({ key: String(r.id), title: r.name, list: stores.filter((s) => s.region_id === r.id) })),
    { key: "none", title: "未分區", list: stores.filter((s) => s.region_id == null) }].filter((g) => g.list.length);
  const RegionPick = ({ value }: { value: number | null }) => (
    <select className="select" name="region_id" defaultValue={value ?? ""} style={{ width: 110 }} aria-label="所屬區域">
      <option value="">未分區</option>
      {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
    </select>
  );
  return (
    <section className="card stack">
      <div className="muted small">店號是辨識 POS 資料的依據（POS 上的 0054B、0063C 會自動對應到 0054、0063），新增後不能修改；門市名稱、所屬區域可以隨時改。</div>
      {groups.map((g) => (
        <div key={g.key} className="stack" style={{ gap: 0 }}>
          <b style={{ padding: "10px 0 4px" }}>{g.title}<span className="muted small" style={{ marginLeft: 6, fontWeight: 400 }}>{g.list.length} 家</span></b>
          {g.list.map((s) => (
            <ActionForm key={s.id} action={saveStore} className="row" style={{ padding: "8px 0", borderTop: "1px solid var(--grid)" }}>
              <input type="hidden" name="id" value={s.id} />
              <input type="hidden" name="code" value={s.code} />
              <b className="num" style={{ width: 52 }}>{s.code}</b>
              <input className="input" name="name" defaultValue={s.name} style={{ width: 120 }} aria-label="門市名稱" />
              <RegionPick value={s.region_id} />
              <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_franchise" defaultChecked={s.is_franchise} />加盟</label>
              <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="kpi_adjust" defaultChecked={s.kpi_adjust} />適用 KPI 加減</label>
              <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_active" defaultChecked={s.is_active} />營業中</label>
              <button className="btn sm" type="submit">儲存</button>
            </ActionForm>
          ))}
        </div>
      ))}
      <ActionForm action={saveStore} className="row" style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
        <input className="input" name="code" placeholder="四碼店號" style={{ width: 110 }} />
        <input className="input" name="name" placeholder="門市名稱" style={{ width: 120 }} />
        <RegionPick value={null} />
        <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_franchise" />加盟</label>
        <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="kpi_adjust" />適用 KPI 加減</label>
        <button className="btn sm primary" type="submit">新增門市</button>
      </ActionForm>
    </section>
  );
}

async function KpiItems() {
  const items = await listKpiItems();
  return (
    <section className="card stack">
      <div className="muted small">勾選「計入 KPI 加減」的指標，每項達標 +5%、未達 −5%（沒有設定目標的月份不列入）。停用的指標不再出現在 KPI 表，歷史資料保留。</div>
      <div className="stack" style={{ gap: 0 }}>
        {items.map((i) => (
          <ActionForm key={i.id} action={saveKpiItem} className="row" style={{ padding: "8px 0", borderTop: "1px solid var(--grid)" }}>
            <input type="hidden" name="id" value={i.id} />
            <input className="input" name="sort_order" type="number" defaultValue={i.sort_order} style={{ width: 70 }} aria-label="排序" />
            <input className="input" name="name" defaultValue={i.name} style={{ width: 190 }} aria-label="名稱" />
            <input className="input" name="unit" defaultValue={i.unit ?? ""} style={{ width: 70 }} placeholder="單位" />
            <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_percent" defaultChecked={i.is_percent} />百分比</label>
            <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="counts_for_adjust" defaultChecked={i.counts_for_adjust} />計入 KPI 加減</label>
            <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_active" defaultChecked={i.is_active} />使用中</label>
            {i.auto === "addon_rate" && <span className="tag gray">由 2B有加價購的銷售明細 自動計算</span>}
            <button className="btn sm" type="submit">儲存</button>
          </ActionForm>
        ))}
      </div>
      <ActionForm action={saveKpiItem} className="row" style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
        <input className="input" name="sort_order" type="number" placeholder="排序" style={{ width: 70 }} />
        <input className="input" name="name" placeholder="新指標名稱" style={{ width: 190 }} />
        <input className="input" name="unit" placeholder="單位" style={{ width: 70 }} />
        <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_percent" />百分比</label>
        <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="counts_for_adjust" />計入 KPI 加減</label>
        <button className="btn sm primary" type="submit">新增指標</button>
      </ActionForm>
    </section>
  );
}

async function BonusItems() {
  const items = await listBonusItems();
  return (
    <section className="card stack">
      <div className="muted small">
        欄位名稱可用 <b>{"{M}"}</b> 代表業績月份、<b>{"{P}"}</b> 代表上個月，例如「{"{M}"}月美妝／{"{P}"}月單品」在 11 月會顯示「11月美妝／10月單品」。
        「出現月份」填業績月份（例如滿額單品填 11,12,1,5,6,7），空白代表每月都有。
      </div>
      <div className="stack" style={{ gap: 0 }}>
        {items.map((i) => (
          <ActionForm key={i.id} action={saveBonusItem} className="row" style={{ padding: "8px 0", borderTop: "1px solid var(--grid)" }}>
            <input type="hidden" name="id" value={i.id} />
            <input className="input" name="sort_order" type="number" defaultValue={i.sort_order} style={{ width: 64 }} aria-label="排序" />
            <input className="input" name="name" defaultValue={i.name} style={{ width: 140 }} aria-label="名稱" />
            <input className="input" name="label_template" defaultValue={i.label_template} style={{ width: 200 }} aria-label="欄位名稱" />
            <select className="select" name="source" defaultValue={i.source}>
              <option value="upload">上傳檔案</option><option value="manual">手填</option><option value="both">上傳或手填</option>
            </select>
            <input className="input" name="active_months" defaultValue={i.active_months?.join(",") ?? ""} placeholder="出現月份（空白＝每月）" style={{ width: 190 }} />
            <label className="row small" style={{ gap: 4 }}><input type="checkbox" name="is_active" defaultChecked={i.is_active} />使用中</label>
            <button className="btn sm" type="submit">儲存</button>
          </ActionForm>
        ))}
      </div>
      <ActionForm action={saveBonusItem} className="row" style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
        <input className="input" name="sort_order" type="number" placeholder="排序" style={{ width: 64 }} />
        <input className="input" name="name" placeholder="名稱，例如 新品獎金" style={{ width: 140 }} />
        <input className="input" name="label_template" placeholder="欄位名稱，例如 {M}月新品" style={{ width: 200 }} />
        <select className="select" name="source" defaultValue="manual"><option value="upload">上傳檔案</option><option value="manual">手填</option><option value="both">上傳或手填</option></select>
        <input className="input" name="active_months" placeholder="出現月份（空白＝每月）" style={{ width: 190 }} />
        <button className="btn sm primary" type="submit">新增獎金項目</button>
      </ActionForm>
    </section>
  );
}

async function RulesForm() {
  const r = await getRules();
  return (
    <section className="card">
      <ActionForm action={saveRules} className="stack" style={{ maxWidth: 620 }}>
        <label className="field">每升一檻需要多賺的日均毛利（元）<input className="input" name="tier_step" defaultValue={r.tier_step} /></label>
        <label className="field">一～五檻的檻別獎金（用逗號分隔）<input className="input" name="tier_bonuses" defaultValue={r.tier_bonuses.join(", ")} /></label>
        <label className="field">每項 KPI 加減（%）<input className="input" name="kpi_step" defaultValue={+(r.kpi_step * 100).toFixed(2)} /></label>
        <div className="field">考核比例（%）
          <div className="row">
            {["零階", "一階", "二階", "三階"].map((l, i) => (
              <label key={i} className="row small" style={{ gap: 4 }}>{l}<input className="input" name={`ratio${i}`} defaultValue={+(r.level_ratios[i] * 100).toFixed(2)} style={{ width: 80 }} /></label>
            ))}
          </div>
        </div>
        <label className="field">KPI 加減從哪個業績月份開始（之前的月份不計）<input className="input" name="kpi_adjust_from" defaultValue={r.kpi_adjust_from} placeholder="2026-11" /></label>
        <label className="field">個人計獎率上限（%）<input className="input" name="rate_cap" defaultValue={+(r.rate_cap * 100).toFixed(2)} /></label>
        <label className="field">獎金發放日（次月幾號）<input className="input" name="payday" defaultValue={r.payday} /></label>
        <div className="notice warn small">規則修改後，所有月份（包含已發放的月份）的獎金都會用新規則重新計算。如果只想讓新月份適用，請先匯出舊月份的 Excel 留存。</div>
        <div><button className="btn primary" type="submit">儲存規則</button></div>
      </ActionForm>
    </section>
  );
}

async function Users({ meId }: { meId: string }) {
  const regions = await listRegions();
  const users = await sql<{ id: string; display_name: string | null; picture_url: string | null; role: Role; region_id: number | null; created: string; last: string | null }[]>`
    select id, display_name, picture_url, role, region_id,
      to_char(created_at at time zone 'Asia/Taipei', 'YYYY/MM/DD') as created,
      to_char(last_login_at at time zone 'Asia/Taipei', 'YYYY/MM/DD HH24:MI') as last
    from app_users order by (role = 'pending') desc, created_at`;
  return (
    <section className="card stack">
      <div className="muted small">同仁第一次用 LINE 登入後會出現在這裡。開通時選「督導」並指定負責的區：督導可以看所有區，但只能填寫、匯入自己區的資料。「管理者」可以改所有資料、設定與開通帳號。</div>
      {users.map((u) => (
        <ActionForm key={u.id} action={setUserRole} className="row" style={{ padding: "8px 0", borderTop: "1px solid var(--grid)" }}>
          <input type="hidden" name="user_id" value={u.id} />
          {u.picture_url
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={u.picture_url} alt="" style={{ width: 36, height: 36, borderRadius: "50%" }} />
            : <span style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--accent-wash)", display: "inline-block" }} />}
          <div style={{ display: "grid", minWidth: 160 }}>
            <b>{u.display_name ?? "（未命名）"}{u.id === meId && <span className="tag" style={{ marginLeft: 6 }}>你</span>}{u.role === "pending" && <span className="tag warn" style={{ marginLeft: 6 }}>待開通</span>}</b>
            <span className="muted small">加入 {u.created}・最近登入 {u.last ?? "—"}</span>
          </div>
          <span className="spacer" />
          <select className="select" name="region_id" defaultValue={u.region_id ?? ""} aria-label="負責區域" style={{ width: 120 }}>
            <option value="">不指定區域</option>
            {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <select className="select" name="role" defaultValue={u.role === "pending" ? "member" : u.role}>
            {(["admin", "member", "pending", "disabled"] as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select>
          <button className="btn sm primary" type="submit">{u.role === "pending" ? "開通" : "儲存"}</button>
        </ActionForm>
      ))}
    </section>
  );
}
