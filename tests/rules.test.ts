// 用 2026 年 11 月試算表上的真實數字驗證計算規則
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_RULES as R, kpiAdjust, personBonus, teamBase, tierOf, bonusLabel, bonusItemActive } from "../src/lib/rules.ts";

test("檻數：11 月各店（日均目標、月毛利、30 天）", () => {
  const cases: [string, number, number, number, number][] = [
    // 店, 目標, 月毛利, 期望檻數, 期望距下一檻
    ["小港", 19500, 504026, 0, 80974],
    ["永華", 20000, 720540, 5, -1],
    ["鞍中", 15000, 500280, 2, 9720],
    ["中鏵", 12000, 445873, 3, 4127],
    ["正言", 7000, 180458, 0, 29542],
    ["芊美", 11000, 343803, 1, 16197],
  ];
  for (const [name, target, gp, tier, gap] of cases) {
    const t = tierOf(gp, 30, target, R)!;
    assert.equal(t.tier, tier, name);
    if (gap < 0) assert.equal(t.nextMonthlyGap, null, name);
    else assert.equal(Math.round(t.nextMonthlyGap!), gap, name);
  }
});

test("檻數邊界：剛好等於目標＝一檻、剛好多 4,000＝五檻", () => {
  assert.equal(tierOf(300000, 30, 10000, R)!.tier, 1);
  assert.equal(tierOf(299999, 30, 10000, R)!.tier, 0);
  assert.equal(tierOf(14000 * 30, 30, 10000, R)!.tier, 5);
  assert.equal(tierOf(13999 * 30, 30, 10000, R)!.tier, 4);
  assert.equal(tierOf(99999999, 30, 10000, R)!.tier, 5);
});

test("KPI 加減：永華 11 月（Kamedis 無目標、社群目標為已達標）＝ +10%", () => {
  const r = kpiAdjust([
    { name: "Moraz", target: 20, targetMet: false, actual: 30 },
    { name: "Kamedis", target: null, targetMet: false, actual: null },
    { name: "團購", target: 10, targetMet: false, actual: 41 },
    { name: "Google評論總數", target: 552, targetMet: false, actual: 561 },
    { name: "社群總人數", target: null, targetMet: true, actual: 623 },
    { name: "三重蛋白", target: 8, targetMet: false, actual: 7 },
    { name: "糖尿病", target: 5, targetMet: false, actual: 4 },
  ], true, R)!;
  assert.equal(r.adjust, 0.1);
  assert.deepEqual(r.skipped, ["Kamedis"]);
  assert.equal(r.complete, true);
});

test("KPI 加減：正言 0 達 6 未＝ −30%；不適用的門市回傳 null；未填列入 pending", () => {
  const six = ["a", "b", "c", "d", "e", "f"].map((n) => ({ name: n, target: 10, targetMet: false, actual: 1 }));
  assert.equal(kpiAdjust(six, true, R)!.adjust, -0.3);
  assert.equal(kpiAdjust(six, false, R), null);
  const partial = kpiAdjust([{ name: "a", target: 10, targetMet: false, actual: null }], true, R)!;
  assert.deepEqual(partial.pending, ["a"]);
  assert.equal(partial.complete, false);
});

test("個人獎金：永華 11 月全店 46,243", () => {
  const base = teamBase(10000, 0.1); // 11,000
  const people: [number, number, number, number][] = [
    // 跨店毛利, 目標, 階數, 期望
    [91738.77, 80000, 1, 3667],
    [109153.5, 90000, 3, 11000],
    [85857.53, 80000, 1, 3667],
    [90378.58, 80000, 1, 3667],
    [48913.39, 80000, 1, 2242],
    [103176.24, 80000, 3, 11000],
    [104656.66, 80000, 2, 7333],
    [113597.28, 60000, 1, 3667],
  ];
  let sum = 0;
  for (const [gp, t, lv, want] of people) {
    const b = personBonus(base, gp, t, lv, null, true, R);
    assert.equal(b.bonus, want);
    sum += b.bonus;
  }
  assert.equal(sum, 46243);
});

test("個人獎金：負毛利計獎率 0、不計獎為 0、無目標為 0、零階為 0", () => {
  assert.equal(personBonus(3000, -227.83, 90000, 3, null, true, R).bonus, 0);
  assert.equal(personBonus(7700, 26578, null, 1, null, false, R).bonus, 0);
  assert.equal(personBonus(7700, 43641, 30000, 0, null, true, R).bonus, 0);
  assert.equal(personBonus(7700, 50000, 60000, 1, 0.5, true, R).bonus, Math.round(7700 * (50000 / 60000) * 0.5));
});

test("獎金欄名稱與期間", () => {
  assert.equal(bonusLabel("{M}月美妝／{P}月單品", "2026-11"), "11月美妝／10月單品");
  assert.equal(bonusLabel("{P}月團購", "2027-01"), "12月團購");
  assert.equal(bonusItemActive([11, 12, 1, 5, 6, 7], "2026-11"), true);
  assert.equal(bonusItemActive([11, 12, 1, 5, 6, 7], "2027-03"), false);
  assert.equal(bonusItemActive(null, "2027-03"), true);
});
