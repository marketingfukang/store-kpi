// 計算規則（純函式，不碰資料庫）。所有數字規則都集中在這裡。

export type Rules = {
  tier_step: number;          // 每升一檻要多賺的日均毛利（1,000）
  tier_bonuses: number[];     // 一～五檻獎金 [3000, 5000, 7000, 8000, 10000]
  kpi_step: number;           // 每項 KPI 加減（0.05）
  level_ratios: number[];     // 考核比例：零階～三階
  rate_cap: number;           // 個人計獎率上限（1 = 100%）
  payday: number;             // 次月幾號發放
  kpi_adjust_from: string;    // KPI 加減從哪個業績月份開始實施（YYYY-MM）
};

export const DEFAULT_RULES: Rules = {
  tier_step: 1000,
  tier_bonuses: [3000, 5000, 7000, 8000, 10000],
  kpi_step: 0.05,
  level_ratios: [0, 1 / 3, 2 / 3, 1],
  rate_cap: 1,
  payday: 15,
  kpi_adjust_from: "2026-11",
};

export const TIER_NAMES = ["未達標", "一檻", "二檻", "三檻", "四檻", "五檻"];

export type TierResult = {
  tier: number;               // 0 = 未達標，1～5
  bonus: number;              // 檻別獎金
  nextDailyNeeded: number | null;   // 下一檻需要的日均毛利（已滿檻為 null）
  nextMonthlyGap: number | null;    // 距下一檻還差多少「月毛利」（已滿檻為 null）
};

/** 依日均毛利判斷檻數：實際 − 目標 ≥ 0 為一檻，之後每多 tier_step 升一檻 */
export function tierOf(gp: number | null, days: number | null, dailyTarget: number | null, rules: Rules): TierResult | null {
  if (gp == null || !days || !dailyTarget) return null;
  const daily = gp / days;
  const diff = daily - dailyTarget;
  const max = rules.tier_bonuses.length;
  let tier = 0;
  if (diff >= 0) tier = Math.min(max, Math.floor(diff / rules.tier_step + 1e-9) + 1);
  const bonus = tier > 0 ? rules.tier_bonuses[tier - 1] : 0;
  if (tier >= max) return { tier, bonus, nextDailyNeeded: null, nextMonthlyGap: null };
  const nextDaily = dailyTarget + tier * rules.tier_step;
  return { tier, bonus, nextDailyNeeded: nextDaily, nextMonthlyGap: Math.max(0, nextDaily * days - gp) };
}

export type KpiCheck = {
  name: string;
  target: number | null;
  targetMet: boolean;      // 目標欄「已達標」
  actual: number | null;
};

export type KpiAdjust = {
  adjust: number;          // 例如 0.1 = +10%
  met: string[];
  missed: string[];
  pending: string[];       // 有目標但還沒填實際
  skipped: string[];       // 沒有目標，不列入
  complete: boolean;
};

export function kpiPassed(k: KpiCheck): boolean | null {
  if (k.targetMet) return true;
  if (k.target == null) return null;
  if (k.actual == null) return null;
  return k.actual >= k.target;
}

/** KPI 加減：列入計算的每項，達標 +5%、未達 −5%；沒有目標的不列入 */
export function kpiAdjust(items: KpiCheck[], applies: boolean, rules: Rules): KpiAdjust | null {
  if (!applies) return null;
  const r: KpiAdjust = { adjust: 0, met: [], missed: [], pending: [], skipped: [], complete: true };
  for (const k of items) {
    if (!k.targetMet && k.target == null) { r.skipped.push(k.name); continue; }
    const ok = kpiPassed(k);
    if (ok === null) { r.pending.push(k.name); continue; }
    if (ok) r.met.push(k.name); else r.missed.push(k.name);
  }
  r.adjust = Math.round((r.met.length - r.missed.length) * rules.kpi_step * 10000) / 10000;
  r.complete = r.pending.length === 0;
  return r;
}

/** KPI 後基數＝檻別獎金 ×（1＋KPI 加減） */
export function teamBase(tierBonus: number, adjust: number | null): number {
  return tierBonus * (1 + (adjust ?? 0));
}

export type PersonBonus = {
  achievement: number | null;   // 跨店毛利 ÷ 個人目標
  rate: number | null;          // 計獎率（0～上限）
  ratio: number;                // 考核比例
  bonus: number;                // 團體獎金（四捨五入到元）
};

/** 個人團體獎金＝KPI 後基數 × 計獎率 × 考核比例，只在最後四捨五入 */
export function personBonus(
  base: number | null,
  crossStoreGp: number,
  target: number | null,
  level: number,
  ratioOverride: number | null,
  eligible: boolean,
  rules: Rules,
): PersonBonus {
  const ratio = ratioOverride ?? rules.level_ratios[level] ?? 0;
  const achievement = target && target > 0 ? crossStoreGp / target : null;
  const rate = achievement == null ? null : Math.max(0, Math.min(rules.rate_cap, achievement));
  if (!eligible || base == null || rate == null) return { achievement, rate, ratio, bonus: 0 };
  return { achievement, rate, ratio, bonus: Math.round(base * rate * ratio) };
}

/** 獎金欄位名稱：{M}＝業績月份、{P}＝上個月 */
export function bonusLabel(template: string, month: string) {
  const m = Number(month.slice(5, 7));
  const p = m === 1 ? 12 : m - 1;
  return template.replace(/\{M\}/g, String(m)).replace(/\{P\}/g, String(p));
}

export function bonusItemActive(activeMonths: number[] | null, month: string) {
  return !activeMonths || activeMonths.length === 0 || activeMonths.includes(Number(month.slice(5, 7)));
}

/** 發放日：次月 payday 號 */
export function payDate(month: string, rules: Rules) {
  const [y, m] = month.split("-").map(Number);
  const ny = m === 12 ? y + 1 : y;
  const nm = m === 12 ? 1 : m + 1;
  return `${nm}/${rules.payday}`;
}

/**
 * Google評論、社群人數：下個月的目標＝上個月底實際 +100；
 * 上個月底已經 ≥500 的，下個月直接算「已達標」。
 */
// from：從哪個月份開始套用（之前的月份目標維持當時手填的，不回頭改）
export const CARRY_TARGET = { pattern: "(Google評論|社群)", step: 100, metAt: 500, from: "2026-12" };
export const isCarryItem = (name: string) => new RegExp(CARRY_TARGET.pattern).test(name);

/** 獎金功能暫時只開放給這幾區的督導（管理者一律可用）。要開放給全部督導，改成 null。 */
export const BONUS_REGIONS: string[] | null = ["阿棉區", "家妃區"];
