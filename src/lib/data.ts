import "server-only";
import { cache } from "react";
import { sql, type Tx } from "./db";
import { addMonths, currentMonth, daysInMonth, monthStart } from "./dates";
import { ratio } from "./format";
import {
  BONUS_REGIONS, CARRY_TARGET, DEFAULT_RULES, bonusItemActive, bonusLabel, kpiAdjust, personBonus, teamBase, tierOf,
  type KpiAdjust, type Rules, type TierResult,
} from "./rules";

// ---------------------------------------------------------------- 基本資料

export const getRules = cache(async (): Promise<Rules> => {
  const [row] = await sql<{ value: Partial<Rules> }[]>`select value from settings where key = 'rules'`;
  return { ...DEFAULT_RULES, ...(row?.value ?? {}) };
});

export type Store = { id: number; code: string; name: string; kpi_adjust: boolean; is_active: boolean; region_id: number | null; is_franchise: boolean };

export const listStores = cache(async () =>
  sql<Store[]>`select id, code, name, kpi_adjust, is_active, region_id, is_franchise from stores order by code`);

export type KpiItem = { id: number; name: string; unit: string | null; is_percent: boolean; counts_for_adjust: boolean; auto: string | null; sort_order: number; is_active: boolean };

export const listKpiItems = cache(async () =>
  sql<KpiItem[]>`select * from kpi_items order by sort_order, id`);

export type BonusItem = { id: number; name: string; label_template: string; source: "upload" | "manual" | "both"; active_months: number[] | null; sort_order: number; is_active: boolean };

export const listBonusItems = cache(async () =>
  sql<BonusItem[]>`select * from bonus_items order by sort_order, id`);

/** 這個業績月份要出現的其他獎金欄位（含欄名） */
export async function activeBonusItems(month: string) {
  const items = await listBonusItems();
  return items
    .filter((i) => i.is_active && bonusItemActive(i.active_months, month))
    .map((i) => ({ ...i, label: bonusLabel(i.label_template, month) }));
}

/** 有資料的月份（最新在前），再加上本月與下個月 */
export async function availableMonths(): Promise<string[]> {
  const rows = await sql<{ ym: string }[]>`
    select distinct to_char(month, 'YYYY-MM') as ym from (
      select month from store_months union select month from uploads union select month from employee_months
    ) m order by ym desc`;
  const set = new Set(rows.map((r) => r.ym));
  set.add(currentMonth());
  set.add(addMonths(currentMonth(), 1));
  return [...set].sort().reverse();
}

/** 預設月份：有 POS 或手填實績的最新月份，否則本月 */
export async function defaultMonth(): Promise<string> {
  const [r] = await sql<{ ym: string | null }[]>`
    select to_char(max(month), 'YYYY-MM') as ym from (
      select month from uploads where kind = 'pos_cashier'
      union select month from store_months where gross_profit_manual is not null
    ) m`;
  return r?.ym ?? currentMonth();
}

// ---------------------------------------------------------------- 新月份自動沿用上月

/**
 * 某月份還沒有設定時，從最近一個有資料的月份複製：
 * 門市日均目標／慢箋目標、KPI 目標、人員名冊（本店、職稱、班別、階數、個人目標、計獎）。
 * 只處理到「下個月」為止，避免亂翻月份產生一堆資料。
 */
export async function ensureMonth(month: string) {
  if (month > addMonths(currentMonth(), 1)) return;
  const m = monthStart(month);
  await sql.begin(async (tx) => {
    const [s] = await tx<{ n: number }[]>`select count(*)::int as n from store_months where month = ${m}`;
    if (s.n === 0) {
      await tx`
        insert into store_months (store_id, month, daily_target, chronic_target)
        select sm.store_id, ${m}::date, sm.daily_target, sm.chronic_target
        from store_months sm join stores st on st.id = sm.store_id and st.is_active
        where sm.month = (select max(month) from store_months where month < ${m} and daily_target is not null)
        on conflict do nothing`;
    }
    const [k] = await tx<{ n: number }[]>`select count(*)::int as n from kpi_entries where month = ${m}`;
    if (k.n === 0) {
      await tx`
        insert into kpi_entries (month, store_id, item_id, target, target_met, target_auto)
        select ${m}::date, e.store_id, e.item_id, e.target, e.target_met,
          ${month >= CARRY_TARGET.from} and i.name ~ ${CARRY_TARGET.pattern}
        from kpi_entries e join kpi_items i on i.id = e.item_id and i.is_active
        where e.month = (select max(month) from kpi_entries where month < ${m})
        on conflict do nothing`;
    }
    await syncCarryTargets(month, tx);
    const [e] = await tx<{ n: number }[]>`select count(*)::int as n from employee_months where month = ${m}`;
    if (e.n === 0) {
      await tx`
        insert into employee_months (employee_id, month, store_id, title, shift, level, ratio_override, target, eligible, note)
        select em.employee_id, ${m}::date, em.store_id, em.title, em.shift, em.level, em.ratio_override, em.target, em.eligible, null
        from employee_months em join employees emp on emp.id = em.employee_id
        where em.month = (select max(month) from employee_months where month < ${m})
          and (emp.left_on is null or emp.left_on >= ${m}::date)
        on conflict do nothing`;
    }
  });
}

/**
 * Google評論、社群人數的目標依上個月底實際自動算（規則見 CARRY_TARGET）。
 * 只改「自動」的目標（target_auto）；手動改過的不動。上個月底還沒填的店也不動。
 */
export async function syncCarryTargets(month: string, tx: Tx | typeof sql = sql) {
  const { pattern, step, metAt, from } = CARRY_TARGET;
  if (month < from) return;
  const m = monthStart(month), prev = monthStart(addMonths(month, -1));
  await tx`
    update kpi_entries e set
      target = case when p.a_end >= ${metAt} then null else p.a_end + ${step} end,
      target_met = p.a_end >= ${metAt},
      updated_at = now()
    from kpi_entries p join kpi_items i on i.id = p.item_id
    where e.month = ${m} and p.month = ${prev} and e.target_auto
      and p.store_id = e.store_id and p.item_id = e.item_id
      and p.a_end is not null and i.name ~ ${pattern}
      and (e.target_met is distinct from (p.a_end >= ${metAt})
        or (p.a_end < ${metAt} and e.target is distinct from p.a_end + ${step}))`;
}

// ---------------------------------------------------------------- 上傳

export type UploadInfo = { id: number; kind: string; as_of: string | null; file_name: string | null; created_at: Date; row_count: number };

/** 某月各種報表「最新截止日」的那一份 */
export async function latestUploads(month: string) {
  const rows = await sql<UploadInfo[]>`
    select distinct on (kind) id, kind, as_of, file_name, created_at, row_count
    from uploads where month = ${monthStart(month)} and kind in ('pos_cashier', 'store_traffic', 'addon')
    order by kind, as_of desc nulls last, id desc`;
  return Object.fromEntries(rows.map((r) => [r.kind, r])) as Partial<Record<"pos_cashier" | "store_traffic" | "addon", UploadInfo>>;
}

export type SourceKind = "pos_cashier" | "store_traffic" | "addon";
export type Source = { upload_id: number; as_of: string | null };

/**
 * 每家店、每種報表用哪一份上傳：該店有資料、截止日最新（同一天取最後上傳）的那一份。
 * 各區督導分別匯入自己的門市，彼此不會互相取代。
 */
export const storeSources = cache(async (month: string): Promise<Record<SourceKind, Map<number, Source>>> => {
  const m = monthStart(month);
  const rows = await sql<{ kind: SourceKind; store_id: number; upload_id: number; as_of: string | null }[]>`
    with ups as (select id, kind, as_of from uploads where month = ${m} and kind in ('pos_cashier', 'store_traffic', 'addon')),
    x as (
      select distinct 'pos_cashier' as kind, store_id, upload_id from pos_cashier_rows where upload_id in (select id from ups)
      union all select distinct 'store_traffic', store_id, upload_id from store_traffic_rows where upload_id in (select id from ups)
      union all select distinct 'addon', store_id, upload_id from addon_rows where upload_id in (select id from ups)
    )
    select distinct on (x.kind, x.store_id) x.kind, x.store_id, x.upload_id, u.as_of
    from x join ups u on u.id = x.upload_id
    order by x.kind, x.store_id, u.as_of desc nulls last, u.id desc`;
  const out: Record<SourceKind, Map<number, Source>> = { pos_cashier: new Map(), store_traffic: new Map(), addon: new Map() };
  for (const r of rows) out[r.kind].set(r.store_id, { upload_id: r.upload_id, as_of: r.as_of });
  return out;
});

/**
 * 加購率依匯入的截止日分到三個追蹤點：截止日 1～10 號 → 10 日、11～20 號 → 20 日、21 號以後 → 月底。
 * 每店每個追蹤點用該區間最新的一份 2B有加價購的銷售明細 ÷ 同區間最新的來客數（2B營業收入統計，沒有就用 2B個人績效統計的交易次數）。
 */
export type AddonPoint = "a10" | "a20" | "a_end";
export const addonRateByPoint = cache(async (month: string): Promise<Map<number, Partial<Record<AddonPoint, number>>>> => {
  const m = monthStart(month);
  type R = { id: number; as_of: string; store_id: number; n: number };
  const [inv, cust, tx] = await Promise.all([
    sql<R[]>`select u.id, u.as_of, r.store_id, sum(r.invoices)::int as n from addon_rows r join uploads u on u.id = r.upload_id
      where u.month = ${m} and u.as_of is not null group by 1, 2, 3`,
    sql<R[]>`select u.id, u.as_of, r.store_id, sum(r.customers)::int as n from store_traffic_rows r join uploads u on u.id = r.upload_id
      where u.month = ${m} and u.as_of is not null group by 1, 2, 3`,
    sql<R[]>`select u.id, u.as_of, r.store_id, sum(r.transactions)::int as n from pos_cashier_rows r join uploads u on u.id = r.upload_id
      where u.month = ${m} and u.as_of is not null group by 1, 2, 3`,
  ]);
  const pointOf = (asOf: string): AddonPoint => { const d = Number(asOf.slice(8, 10)); return d <= 10 ? "a10" : d <= 20 ? "a20" : "a_end"; };
  const latest = (list: R[], storeId: number, p: AddonPoint) => list
    .filter((r) => r.store_id === storeId && pointOf(r.as_of) === p)
    .sort((a, b) => b.as_of.localeCompare(a.as_of) || b.id - a.id)[0];
  const out = new Map<number, Partial<Record<AddonPoint, number>>>();
  for (const storeId of new Set(inv.map((r) => r.store_id))) {
    for (const p of ["a10", "a20", "a_end"] as AddonPoint[]) {
      const a = latest(inv, storeId, p);
      if (!a) continue;
      const c = latest(cust, storeId, p)?.n ?? latest(tx, storeId, p)?.n;
      if (!c) continue;
      out.set(storeId, { ...out.get(storeId), [p]: a.n / c });
    }
  }
  return out;
});

// ---------------------------------------------------------------- 門市數字

export type StoreFig = Store & {
  dailyTarget: number | null;
  asOf: string | null;           // 這家店 2B個人績效統計的截止日
  days: number | null;
  daysAuto: boolean;
  gp: number | null;
  gpSource: "pos" | "manual" | null;
  dailyActual: number | null;
  achievement: number | null;
  tier: TierResult | null;
  customers: number | null;
  customersSource: "traffic" | "manual" | "pos" | null;
  dailyCustomers: number | null;
  trafficGp: number | null;      // 門市來客數報表上的毛利（交叉核對用）
  gpMismatch: number | null;     // 收銀員加總 − 來客數報表，差超過 1 元才記
  addonInvoices: number | null;
  addonRate: number | null;
  addonTarget: number | null;
  kpi: KpiAdjust | null;
  base: number | null;           // KPI 後基數
  chronicTarget: number | null;
  chronicActual: number | null;
};

export type MonthFigures = {
  month: string;
  asOf: string | null;          // POS 收銀員報表截止日
  uploads: Awaited<ReturnType<typeof latestUploads>>;
  stores: StoreFig[];
};

async function computeStoreFigures(month: string, rules: Rules): Promise<MonthFigures> {
  const m = monthStart(month);
  const [stores, uploads, items, src] = await Promise.all([listStores(), latestUploads(month), listKpiItems(), storeSources(month)]);
  const ids = (k: SourceKind) => [...new Set([...src[k].values()].map((v) => v.upload_id))];
  const mine = <T extends { upload_id: number; store_id: number }>(k: SourceKind, rows: T[]) =>
    rows.filter((r) => src[k].get(r.store_id)?.upload_id === r.upload_id);

  const [sm, posSum, trafficRows, addonRows, kpiRows] = await Promise.all([
    sql<{ store_id: number; daily_target: number | null; days_override: number | null; chronic_target: number | null; chronic_actual: number | null; gross_profit_manual: number | null; customers_manual: number | null }[]>`
      select store_id, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual
      from store_months where month = ${m}`,
    sql<{ upload_id: number; store_id: number; gp: number; tx: number }[]>`
      select upload_id, store_id, sum(gross_profit) as gp, sum(transactions)::int as tx from pos_cashier_rows
      where upload_id = any(${ids("pos_cashier")}::int[]) group by 1, 2`,
    sql<{ upload_id: number; store_id: number; customers: number | null; gross_profit: number | null }[]>`
      select upload_id, store_id, sum(customers)::int as customers, sum(gross_profit) as gross_profit from store_traffic_rows
      where upload_id = any(${ids("store_traffic")}::int[]) group by 1, 2`,
    sql<{ upload_id: number; store_id: number; invoices: number }[]>`
      select upload_id, store_id, sum(invoices)::int as invoices from addon_rows
      where upload_id = any(${ids("addon")}::int[]) group by 1, 2`,
    sql<{ store_id: number; item_id: number; target: number | null; target_met: boolean; a_end: number | null }[]>`
      select store_id, item_id, target, target_met, a_end from kpi_entries where month = ${m}`,
  ]);

  const smBy = new Map(sm.map((r) => [r.store_id, r]));
  const posBy = new Map(mine("pos_cashier", posSum).map((r) => [r.store_id, r]));
  const trBy = new Map(mine("store_traffic", trafficRows).map((r) => [r.store_id, r]));
  const adBy = new Map(mine("addon", addonRows).map((r) => [r.store_id, r.invoices]));
  const adjustItems = items.filter((i) => i.is_active && i.counts_for_adjust);
  const addonItem = items.find((i) => i.auto === "addon_rate");

  const out: StoreFig[] = [];
  for (const st of stores) {
    const s = smBy.get(st.id);
    const p = posBy.get(st.id);
    const tr = trBy.get(st.id);
    const hasPos = !!p;
    const asOf = src.pos_cashier.get(st.id)?.as_of ?? null;
    const asOfDay = asOf ? Math.min(Number(asOf.slice(8, 10)), daysInMonth(month)) : null;
    if (!st.is_active && !s && !p) continue;

    const days = s?.days_override ?? asOfDay ?? null;
    const gp = hasPos ? p!.gp : (s?.gross_profit_manual ?? null);
    const gpSource = hasPos ? "pos" : s?.gross_profit_manual != null ? "manual" : null;
    const customers = tr?.customers ?? s?.customers_manual ?? (hasPos ? p!.tx : null);
    const customersSource = tr?.customers != null ? "traffic" : s?.customers_manual != null ? "manual" : hasPos ? "pos" : null;
    const dailyActual = gp != null && days ? gp / days : null;
    const dailyTarget = s?.daily_target ?? null;
    const tier = tierOf(gp, days, dailyTarget, rules);
    const invoices = adBy.get(st.id) ?? null;
    const addonRate = invoices != null && customers ? invoices / customers : null;

    const checks = adjustItems.map((it) => {
      const e = kpiRows.find((k) => k.store_id === st.id && k.item_id === it.id);
      return { name: it.name, target: e?.target ?? null, targetMet: e?.target_met ?? false, actual: e?.a_end ?? null };
    });
    const kpi = month >= (rules.kpi_adjust_from || "0000-00") ? kpiAdjust(checks, st.kpi_adjust, rules) : null;
    const base = tier ? teamBase(tier.bonus, kpi?.adjust ?? 0) : null;
    const gpMismatch = hasPos && tr?.gross_profit != null && Math.abs(p!.gp - tr.gross_profit) > 1 ? p!.gp - tr.gross_profit : null;

    out.push({
      ...st, dailyTarget, asOf, days, daysAuto: s?.days_override == null && days != null,
      gp, gpSource, dailyActual, achievement: ratio(dailyActual, dailyTarget), tier,
      customers, customersSource, dailyCustomers: customers != null && days ? customers / days : null,
      trafficGp: tr?.gross_profit ?? null, gpMismatch,
      addonInvoices: invoices, addonRate,
      addonTarget: addonItem ? kpiRows.find((k) => k.store_id === st.id && k.item_id === addonItem.id)?.target ?? null : null,
      kpi, base,
      chronicTarget: s?.chronic_target ?? null, chronicActual: s?.chronic_actual ?? null,
    });
  }
  const asOfs = out.map((x) => x.asOf).filter((x): x is string => !!x).sort();
  return { month, asOf: asOfs[asOfs.length - 1] ?? null, uploads, stores: out };
}

export const storeFigures = cache(async (month: string) => computeStoreFigures(month, await getRules()));

// ---------------------------------------------------------------- 人員數字

export type PersonFig = {
  id: number;
  code: string;
  name: string;
  aliases: string[];
  leftOn: string | null;
  inRoster: boolean;   // false＝這個月不在名冊（例如已離職），只因為有獎金或 POS 毛利才列出
  storeId: number | null;
  homeStore: string | null;   // 人力表上的所屬門市（跟這個月歸屬不同時顯示）
  homeStoreId: number | null;
  title: string | null;
  shift: string | null;
  level: number;
  ratioOverride: number | null;
  target: number | null;
  eligible: boolean;
  needsReview: boolean;
  note: string | null;
  crossGp: number;
  hasPos: boolean;
  byStore: { storeId: number; gp: number }[];   // 各店毛利（大到小）
  achievement: number | null;
  rate: number | null;
  ratio: number;
  teamBonus: number;
  extras: Record<number, number>;   // 其他獎金：item_id → 金額
  total: number;
};

export const peopleFigures = cache(async (month: string): Promise<PersonFig[]> => {
  const m = monthStart(month);
  const [rules, figs, src] = await Promise.all([getRules(), storeFigures(month), storeSources(month)]);
  const posPairs = [...src.pos_cashier.entries()];

  const [rows, aliases, gpRows, extras] = await Promise.all([
    sql<{ id: number; code: string; name: string; left_on: string | null; home_store_id: number | null; home_store: string | null; store_id: number | null; title: string | null; shift: string | null; level: number; ratio_override: number | null; target: number | null; eligible: boolean; needs_review: boolean; note: string | null; in_roster: boolean }[]>`
      select e.id, e.code, e.name, e.left_on, e.home_store_id, hs.name as home_store, true as in_roster, em.store_id, em.title, em.shift, em.level, em.ratio_override, em.target, em.eligible, em.needs_review, em.note
      from employee_months em join employees e on e.id = em.employee_id left join stores hs on hs.id = e.home_store_id
      where em.month = ${m}`,
    sql<{ alias_code: string; employee_id: number }[]>`select alias_code, employee_id from employee_aliases`,
    posPairs.length ? sql<{ employee_id: number; store_id: number; gp: number }[]>`
      select coalesce(e.id, a.employee_id) as employee_id, r.store_id, sum(r.gross_profit) as gp
      from pos_cashier_rows r
      join unnest(${posPairs.map(([, v]) => v.upload_id)}::int[], ${posPairs.map(([k]) => k)}::int[]) as c(upload_id, store_id)
        on c.upload_id = r.upload_id and c.store_id = r.store_id
      left join employees e on e.code = r.emp_code
      left join employee_aliases a on a.alias_code = r.emp_code
      where coalesce(e.id, a.employee_id) is not null
      group by 1, 2` : [],
    sql<{ employee_id: number; item_id: number; amount: number }[]>`
      select employee_id, item_id, amount from bonus_amounts where month = ${m}`,
  ]);

  const baseBy = new Map(figs.stores.map((s) => [s.id, s.base]));
  const aliasBy = new Map<number, string[]>();
  for (const a of aliases) aliasBy.set(a.employee_id, [...(aliasBy.get(a.employee_id) ?? []), a.alias_code]);

  // 有其他獎金或 POS 毛利、但這個月沒有名冊資料的人，也要出現（歸在督導及支援）
  const ids = new Set(rows.map((r) => r.id));
  const missing = [...new Set([...gpRows.map((g) => g.employee_id), ...extras.map((x) => x.employee_id)])].filter((id) => !ids.has(id));
  if (missing.length) {
    const more = await sql<{ id: number; code: string; name: string; left_on: string | null; home_store_id: number | null; home_store: string | null }[]>`
      select e.id, e.code, e.name, e.left_on, e.home_store_id, hs.name as home_store
      from employees e left join stores hs on hs.id = e.home_store_id where e.id = any(${missing})`;
    // 已離職、只因獎金才列出的人：放回原本的店（所屬門市），不計團體獎金
    for (const e of more) rows.push({ ...e, in_roster: false, store_id: e.left_on && e.home_store_id ? e.home_store_id : null, title: null, shift: null, level: 0, ratio_override: null, target: null, eligible: false, needs_review: false, note: null });
  }

  return rows.map((r) => {
    const mine = gpRows.filter((g) => g.employee_id === r.id).sort((a, b) => b.gp - a.gp);
    const crossGp = mine.reduce((a, g) => a + g.gp, 0);
    const base = r.store_id ? baseBy.get(r.store_id) ?? null : null;
    const pb = personBonus(base, crossGp, r.target, r.level, r.ratio_override, r.eligible && r.store_id != null, rules);
    const ex: Record<number, number> = {};
    for (const x of extras) if (x.employee_id === r.id) ex[x.item_id] = x.amount;
    const total = pb.bonus + Object.values(ex).reduce((a, v) => a + v, 0);
    return {
      id: r.id, code: r.code, name: r.name, aliases: aliasBy.get(r.id) ?? [], leftOn: r.left_on, inRoster: r.in_roster,
      storeId: r.store_id, homeStore: r.home_store, homeStoreId: r.home_store_id, title: r.title, shift: r.shift, level: r.level, ratioOverride: r.ratio_override,
      target: r.target, eligible: r.eligible, needsReview: r.needs_review, note: r.note,
      crossGp, hasPos: mine.length > 0, byStore: mine.map((g) => ({ storeId: g.store_id, gp: g.gp })),
      achievement: pb.achievement, rate: pb.rate, ratio: pb.ratio, teamBonus: pb.bonus, extras: ex, total,
    };
  });
});

// ---------------------------------------------------------------- 名冊提醒

export type Alert =
  | { key: string; type: "duplicate"; name: string; people: { id: number; code: string; gp: number; store: string | null }[] }
  | { key: string; type: "new"; person: PersonFig }
  | { key: string; type: "nopos"; person: PersonFig }
  | { key: string; type: "notarget"; person: PersonFig }
  | { key: string; type: "support"; person: PersonFig; home: { id: number; name: string; gp: number }; other: { id: number; name: string; gp: number } };

export async function rosterAlerts(month: string): Promise<{ alerts: Alert[]; supportCheck: number }> {
  const [people, stores, dismissed, figs] = await Promise.all([
    peopleFigures(month), listStores(),
    // 「不是同一人」(dup:) 一次確認、每個月都有效；其他提醒只算當月
    sql<{ alert_key: string }[]>`select alert_key from alert_dismissals where month = ${monthStart(month)} or alert_key like 'dup:%'`,
    storeFigures(month),
  ]);
  const hasPos = !!figs.uploads.pos_cashier;
  const bonusRegionRows = BONUS_REGIONS ? await sql<{ id: number }[]>`select id from regions where name = any(${BONUS_REGIONS})` : [];
  const bonusStores = new Set(stores.filter((s) => bonusRegionRows.some((r) => r.id === s.region_id)).map((s) => s.id));
  const done = new Set(dismissed.map((d) => d.alert_key));
  const storeName = (id: number | null) => stores.find((s) => s.id === id)?.name ?? null;
  const alerts: Alert[] = [];

  const byName = new Map<string, PersonFig[]>();
  for (const p of people) {
    const n = p.name.replace(/\s+/g, "");
    byName.set(n, [...(byName.get(n) ?? []), p]);
  }
  for (const [name, list] of byName) {
    if (list.length < 2) continue;
    const key = `dup:${list.map((p) => p.id).sort((a, b) => a - b).join(",")}`;
    if (!done.has(key)) alerts.push({ key, type: "duplicate", name, people: list.map((p) => ({ id: p.id, code: p.code, gp: p.crossGp, store: storeName(p.storeId) })) });
  }
  let supportCheck = 0;
  for (const p of people) {
    if (p.needsReview && !done.has(`new:${p.id}`)) alerts.push({ key: `new:${p.id}`, type: "new", person: p });
    if (!hasPos) continue;
    // 「沒有毛利」「沒有目標」只跟獎金有關：只提醒有開放獎金的區
    const bonusArea = !BONUS_REGIONS || bonusStores.has(p.storeId ?? -1);
    if (bonusArea && p.eligible && p.storeId && !p.hasPos && !done.has(`nopos:${p.id}`)) alerts.push({ key: `nopos:${p.id}`, type: "nopos", person: p });
    if (bonusArea && p.eligible && !p.needsReview && p.storeId && p.hasPos && !p.target && !done.has(`notarget:${p.id}`)) alerts.push({ key: `notarget:${p.id}`, type: "notarget", person: p });
    // 毛利最高的門市不是本店（含整個月都在別店、本店沒有毛利）→ 提醒是否調店
    const top = p.byStore[0];
    if (p.storeId && top && (p.byStore.length > 1 || top.storeId !== p.storeId)) {
      supportCheck++;
      const home = p.byStore.find((b) => b.storeId === p.storeId)?.gp ?? 0;
      if (top.storeId !== p.storeId && top.gp > home && !done.has(`support:${p.id}`)) {
        alerts.push({ key: `support:${p.id}`, type: "support", person: p, home: { id: p.storeId, name: storeName(p.storeId)!, gp: home }, other: { id: top.storeId, name: storeName(top.storeId)!, gp: top.gp } });
      }
    }
  }
  return { alerts, supportCheck };
}
