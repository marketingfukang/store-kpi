// 用 11 月真實報表驗證解析器
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { parseCsv, parsePaste, parsePosCashier, parseStoreTraffic, parseAddon, parseBonusFile, storeCodeOf, num } from "../src/lib/parsers.ts";

// test-fixtures/ 含真實報表，不放進 git；沒有這些檔案時相關測試會略過
const fx = (f: string) => new URL(`../test-fixtures/${f}`, import.meta.url);
const hasFx = existsSync(fx("nov-pos-cashier.csv"));
const seed = JSON.parse(readFileSync(new URL("../seed/seed-data.json", import.meta.url), "utf8"));
const addonRef = hasFx ? JSON.parse(readFileSync(fx("nov-addon-summary.json"), "utf8")) : {};
const fxTest = hasFx ? test : test.skip;

test("店號辨識：後綴字母、名稱改變都只看數字", () => {
  assert.equal(storeCodeOf("[ 0054B ] 永華藥局"), "0054");
  assert.equal(storeCodeOf("[ 0063C ] 富康活力芊美藥局"), "0063");
  assert.equal(storeCodeOf("[ 0011 ] 富康活力藥局小港店"), "0011");
  assert.equal(storeCodeOf("0055B-芊億藥局"), "0055");
  assert.equal(storeCodeOf("0011"), "0011");
  assert.equal(storeCodeOf("54"), "0054");
  assert.equal(storeCodeOf("合計"), null);
});

test("數字：千分位、百分比、負數", () => {
  assert.equal(num("85,665.25"), 85665.25);
  assert.equal(num("1,079"), 1079);
  assert.equal(num("7.36%"), 0.0736);
  assert.equal(num("-227.83"), -227.83);
  assert.equal(num("(1,234)"), -1234);
  assert.equal(num(""), null);
});

fxTest("POS 收銀員報表：門市加總＝試算表的實際門市毛利", () => {
  const grid = parseCsv(readFileSync(new URL("../test-fixtures/nov-pos-cashier.csv", import.meta.url), "utf8"));
  const p = parsePosCashier(grid);
  assert.equal(p.errors.length, 0);
  assert.equal(p.rows.length, 113);
  const sum: Record<string, number> = {};
  for (const r of p.rows) sum[r.storeCode] = (sum[r.storeCode] ?? 0) + r.gp;
  for (const [code, gp] of Object.entries(seed.nov_reference.store_gp as Record<string, number>)) {
    assert.ok(Math.abs(sum[code] - gp) < 1, `${code}: ${sum[code]} vs ${gp}`);
  }
});

fxTest("POS 收銀員報表：個人跨店加總＝試算表的跨店總毛利", () => {
  const grid = parseCsv(readFileSync(new URL("../test-fixtures/nov-pos-cashier.csv", import.meta.url), "utf8"));
  const p = parsePosCashier(grid);
  const byCode: Record<string, number> = {};
  for (const r of p.rows) byCode[r.empCode] = (byCode[r.empCode] ?? 0) + r.gp;
  for (const person of seed.nov_reference.person as { code: string; cross_store_gp: number }[]) {
    assert.ok(Math.abs((byCode[person.code] ?? 0) - person.cross_store_gp) < 0.01, person.code);
  }
});

test("POS：從 Excel 直接複製貼上（Tab 分隔、含合計列）", () => {
  const paste = "門市別\t收銀代號\t收銀員姓名\t交易次數\t平均購件數\t銷售金額\t毛利\t毛利佔比\n" +
    "[ 0054B ] 永華藥局\tFK1157\t胡彙琳\t567\t2\t260,000\t107,812.09\t15%\n" +
    "[ 0056B ] 鞍中藥局\tFK1157\t胡彙琳\t36\t2\t8,186\t1,320.09\t0.26%\n" +
    "合計\t\t\t603\t\t268,186\t109,132.18\t\n";
  const p = parsePosCashier(parsePaste(paste));
  assert.equal(p.rows.length, 2);
  assert.equal(p.skipped, 1);
  assert.equal(p.rows[0].gp, 107812.09);
  assert.equal(p.rows[1].storeCode, "0056");
});

fxTest("門市來客數報表：永華 5,095、小港 4,663", () => {
  const grid = parseCsv(readFileSync(new URL("../test-fixtures/nov-store-traffic.csv", import.meta.url), "utf8"));
  const t = parseStoreTraffic(grid);
  assert.equal(t.rows.length, 12);
  const by = Object.fromEntries(t.rows.map((r) => [r.storeCode, r]));
  assert.equal(by["0054"].customers, 5095);
  assert.equal(by["0011"].customers, 4663);
  assert.equal(by["0011"].gp, 504026);
  for (const [code, ref] of Object.entries(addonRef as Record<string, { customers: number }>)) assert.equal(by[code].customers, ref.customers);
});

test("加購交易明細：兩列標題、同一張發票多列只算一次", () => {
  const grid = parseCsv("貼上說明,\n門市代號,發票統編\n0011,HX1\n0011,HX1\n0011,HX2\n0054B,HX1\n0054B,HX9\n0054B,HX9\n");
  const a = parseAddon(grid);
  assert.deepEqual(a.counts, { "0011": 2, "0054": 2 });
  assert.equal(a.totalRows, 6);
  assert.equal(a.uniqueInvoices, 4);
});

test("單品獎金匯入：同工號多列加總", () => {
  const grid = parseCsv("A001/工號,A002/科目代碼,A003/金額\nFK1177,B01,4510\nFK1177,B02,140\nFK1178,B01,2191\n");
  const b = parseBonusFile(grid);
  assert.deepEqual(b.amounts, { FK1177: 4650, FK1178: 2191 });
  assert.equal(b.total, 6841);
});
