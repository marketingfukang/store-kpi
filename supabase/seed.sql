-- 歷史資料（由原本的試算表轉出）。先執行 schema.sql，再執行這個檔案。可重複執行。
begin;
-- 門市
insert into stores (code, name, kpi_adjust) values ('0011', '小港', false) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0046', '鳳杉', false) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0054', '永華', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0055', '芊億', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0056', '鞍中', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0057', '苳門', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0058', '中鏵', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0059', '崇明', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0060', '建恭', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0061', '正言', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0062', '廣東', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
insert into stores (code, name, kpi_adjust) values ('0063', '芊美', true) on conflict (code) do update set name = excluded.name, kpi_adjust = excluded.kpi_adjust;
-- 門市月資料
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 19000, 30, null, null, 413550, 2525 from stores where code = '0011'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 12500, 30, null, null, 383970, 4297 from stores where code = '0046'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 14000, 30, 100, null, 386370, 3352 from stores where code = '0054'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 13000, 30, 100, null, 332700, 3700 from stores where code = '0055'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 12000, 30, 100, null, 358800, 2438 from stores where code = '0056'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 10000, 30, 100, null, 281010, 1881 from stores where code = '0057'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 9000, 30, 100, null, 259320, 2300 from stores where code = '0058'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 8000, 30, 100, null, 204180, 2635 from stores where code = '0059'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 12000, 30, 100, null, 465510, 3699 from stores where code = '0060'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 6000, 30, 100, null, 175770, 2222 from stores where code = '0061'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 9000, 30, 100, null, 201630, 1898 from stores where code = '0062'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-06-01', 9000, 30, 100, null, 350370, 3142 from stores where code = '0063'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 16500, 31, null, null, 529449, 4566 from stores where code = '0011'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 11000, 31, null, null, 372899, 2598 from stores where code = '0046'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 14000, 31, 100, null, 508989, 4001 from stores where code = '0054'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 13000, 31, 100, null, 461342, 4231 from stores where code = '0055'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 12000, 31, 100, null, 389484, 2579 from stores where code = '0056'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 10000, 31, 100, null, 244497, 1979 from stores where code = '0057'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 9000, 31, 100, null, 312635, 2791 from stores where code = '0058'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 8000, 31, 100, null, 342488, 3017 from stores where code = '0059'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 12000, 31, 100, null, 419213, 3420 from stores where code = '0060'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 6000, 31, 100, null, 166935, 2076 from stores where code = '0061'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 9000, 31, 100, null, 223913, 1818 from stores where code = '0062'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-07-01', 9000, 31, 100, null, 357678, 3218 from stores where code = '0063'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 16500, 31, null, null, 515065, 4463 from stores where code = '0011'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 11000, 31, null, null, 389360, 2390 from stores where code = '0046'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 14000, 31, 100, null, 623720, 4440 from stores where code = '0054'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 13000, 31, 100, null, 465217, 4297 from stores where code = '0055'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 12000, 31, 100, null, 466209, 2631 from stores where code = '0056'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 8000, 31, 100, null, 257579, 2271 from stores where code = '0057'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 9000, 31, 100, null, 359135, 2766 from stores where code = '0058'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 9000, 31, null, null, 279432, 2255 from stores where code = '0059'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 12000, 31, null, null, 483441, 3445 from stores where code = '0060'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 6000, 31, null, null, 222797, 1976 from stores where code = '0061'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 8000, 31, null, null, 232314, 1887 from stores where code = '0062'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-08-01', 10000, 31, null, null, 404147, 3382 from stores where code = '0063'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 16500, 30, null, null, 503686, 4712 from stores where code = '0011'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 11000, 30, null, null, 358926, 2645 from stores where code = '0046'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 16000, 30, null, null, 713310, 4655 from stores where code = '0054'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 14000, 30, null, null, 557850, 4635 from stores where code = '0055'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 13000, 30, null, null, 515640, 2820 from stores where code = '0056'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 9000, 30, null, null, 299220, 2601 from stores where code = '0057'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 10000, 30, null, null, 368850, 2941 from stores where code = '0058'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 9000, 30, null, null, 292710, 2310 from stores where code = '0059'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 14000, 30, null, null, 494910, 3659 from stores where code = '0060'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 7000, 30, null, null, 190800, 2118 from stores where code = '0061'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 8000, 30, null, null, 282810, 2100 from stores where code = '0062'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-09-01', 10000, 30, null, null, 403476, 3610 from stores where code = '0063'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 19500, 31, null, null, 644800, 4798 from stores where code = '0011'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 13000, 31, null, null, 382794, 2635 from stores where code = '0046'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 18000, 31, null, null, 767544, 5234 from stores where code = '0054'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 15000, 31, null, null, 423444, 3615 from stores where code = '0055'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 15000, 31, null, null, 505498, 2756 from stores where code = '0056'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 8500, 31, null, null, 237932, 1565 from stores where code = '0057'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 11000, 31, null, null, 437799, 3194 from stores where code = '0058'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 10000, 31, null, null, 322045, 2522 from stores where code = '0059'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 15000, 31, null, null, 564105, 3870 from stores where code = '0060'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 7000, 31, null, null, 196598, 2079 from stores where code = '0061'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 9000, 31, null, null, 260701, 1914 from stores where code = '0062'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-10-01', 11000, 31, null, null, 347375, 2722 from stores where code = '0063'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 19500, null, null, null, null, null from stores where code = '0011'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 13000, null, null, null, null, null from stores where code = '0046'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 20000, null, null, null, null, null from stores where code = '0054'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 15000, null, null, null, null, null from stores where code = '0055'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 15000, null, null, null, null, null from stores where code = '0056'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 8500, null, null, null, null, null from stores where code = '0057'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 12000, null, null, null, null, null from stores where code = '0058'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 10000, null, null, null, null, null from stores where code = '0059'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 16000, null, null, null, null, null from stores where code = '0060'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 7000, null, null, null, null, null from stores where code = '0061'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 9000, null, null, null, null, null from stores where code = '0062'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
insert into store_months (store_id, month, daily_target, days_override, chronic_target, chronic_actual, gross_profit_manual, customers_manual)
select id, '2026-11-01', 11000, null, null, null, null, null from stores where code = '0063'
on conflict (store_id, month) do update set daily_target = excluded.daily_target, days_override = excluded.days_override, chronic_target = excluded.chronic_target, chronic_actual = excluded.chronic_actual, gross_profit_manual = excluded.gross_profit_manual, customers_manual = excluded.customers_manual;
-- KPI 項目
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('Moraz', '件', false, true, null, 10)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('Kamedis', '件', false, true, null, 20)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('團購', '盒', false, true, null, 30)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('Google評論總數', '則', false, true, null, 40)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('社群總人數', '人', false, true, null, 50)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('固元素三重蛋白（箱）', '箱', false, true, null, 60)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('固元素糖尿病（箱）', '箱', false, true, null, 70)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('ID尿布', '數量', false, false, null, 80)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('外泌體', '件', false, false, null, 90)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
insert into kpi_items (name, unit, is_percent, counts_for_adjust, auto, sort_order) values ('加購率', '%', true, false, 'addon_rate', 100)
on conflict (name) do update set unit = excluded.unit, is_percent = excluded.is_percent, counts_for_adjust = excluded.counts_for_adjust, auto = excluded.auto, sort_order = excluded.sort_order;
-- KPI 目標與實績
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 77, false, null, null, 12, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 40, false, null, null, 5, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 48, null from stores s, kpi_items i where s.code = '0011' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 500, false, null, null, 796, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 750, false, null, null, 743, null from stores s, kpi_items i where s.code = '0011' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 9, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0011' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0011' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.062, null from stores s, kpi_items i where s.code = '0011' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 60, false, null, null, 7, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 35, false, null, null, 2, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 22, null from stores s, kpi_items i where s.code = '0046' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 500, false, null, null, 1340, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 750, false, null, null, 1555, null from stores s, kpi_items i where s.code = '0046' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 5, null from stores s, kpi_items i where s.code = '0046' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 4, null from stores s, kpi_items i where s.code = '0046' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.108, null from stores s, kpi_items i where s.code = '0046' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 16, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 169, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 277, null from stores s, kpi_items i where s.code = '0054' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 6, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 5, null from stores s, kpi_items i where s.code = '0054' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.057, null from stores s, kpi_items i where s.code = '0054' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 15, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 72, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 167, null from stores s, kpi_items i where s.code = '0055' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 9, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.029, null from stores s, kpi_items i where s.code = '0055' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 9, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 16, null from stores s, kpi_items i where s.code = '0056' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 238, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 396, null from stores s, kpi_items i where s.code = '0056' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 5, null from stores s, kpi_items i where s.code = '0056' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0056' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.035, null from stores s, kpi_items i where s.code = '0056' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 6, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 12, null from stores s, kpi_items i where s.code = '0057' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 2, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 158, null from stores s, kpi_items i where s.code = '0057' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 1, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.031, null from stores s, kpi_items i where s.code = '0057' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 3, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 150, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 172, null from stores s, kpi_items i where s.code = '0058' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 4, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0058' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.041, null from stores s, kpi_items i where s.code = '0058' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 2, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 3, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 6, null from stores s, kpi_items i where s.code = '0059' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 106, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 163, null from stores s, kpi_items i where s.code = '0059' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 6, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0059' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.056, null from stores s, kpi_items i where s.code = '0059' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 5, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 1, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0060' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 198, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 263, null from stores s, kpi_items i where s.code = '0060' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 4, null from stores s, kpi_items i where s.code = '0060' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.031, null from stores s, kpi_items i where s.code = '0060' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 4, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 1, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 154, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 181, null from stores s, kpi_items i where s.code = '0061' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.073, null from stores s, kpi_items i where s.code = '0061' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 12, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 275, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 502, null from stores s, kpi_items i where s.code = '0062' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 3, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.042, null from stores s, kpi_items i where s.code = '0062' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 10, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 15, false, null, null, 3, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0063' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 288, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 200, false, null, null, 226, null from stores s, kpi_items i where s.code = '0063' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-07-01', s.id, i.id, 0.04, false, null, null, 0.094, null from stores s, kpi_items i where s.code = '0063' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 77, false, null, null, 13, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 40, false, null, null, 7, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 14, null from stores s, kpi_items i where s.code = '0011' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 600, false, null, null, 797, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 750, false, null, null, 736, null from stores s, kpi_items i where s.code = '0011' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 1, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0011' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0011' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.075, null from stores s, kpi_items i where s.code = '0011' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 60, false, null, null, 19, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 35, false, null, null, 8, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 8, null from stores s, kpi_items i where s.code = '0046' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 600, false, null, null, 1360, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 750, false, null, null, 1563, null from stores s, kpi_items i where s.code = '0046' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 3, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 23, null from stores s, kpi_items i where s.code = '0046' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0046' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.124, null from stores s, kpi_items i where s.code = '0046' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 14, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0054' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 216, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 330, null from stores s, kpi_items i where s.code = '0054' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 1, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0054' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0054' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.058, null from stores s, kpi_items i where s.code = '0054' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 12, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 2, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 4, null from stores s, kpi_items i where s.code = '0055' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 103, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 177, null from stores s, kpi_items i where s.code = '0055' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0055' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.028, null from stores s, kpi_items i where s.code = '0055' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 7, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 4, null from stores s, kpi_items i where s.code = '0056' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 307, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 409, null from stores s, kpi_items i where s.code = '0056' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 7, null from stores s, kpi_items i where s.code = '0056' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0056' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.048, null from stores s, kpi_items i where s.code = '0056' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 5, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 1, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0057' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 37, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 164, null from stores s, kpi_items i where s.code = '0057' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.032, null from stores s, kpi_items i where s.code = '0057' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 11, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 170, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 186, null from stores s, kpi_items i where s.code = '0058' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.028, null from stores s, kpi_items i where s.code = '0058' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 6, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 1, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0059' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 121, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 181, null from stores s, kpi_items i where s.code = '0059' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.044, null from stores s, kpi_items i where s.code = '0059' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 22, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 1, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 16, null from stores s, kpi_items i where s.code = '0060' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 225, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 274, null from stores s, kpi_items i where s.code = '0060' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 1, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0060' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.05, null from stores s, kpi_items i where s.code = '0060' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 2, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0061' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 157, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 182, null from stores s, kpi_items i where s.code = '0061' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0061' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.076, null from stores s, kpi_items i where s.code = '0061' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 9, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 6, null from stores s, kpi_items i where s.code = '0062' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 324, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 538, null from stores s, kpi_items i where s.code = '0062' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0062' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.08, null from stores s, kpi_items i where s.code = '0062' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 16, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 15, false, null, null, 5, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 16, null from stores s, kpi_items i where s.code = '0063' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 333, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 300, false, null, null, 272, null from stores s, kpi_items i where s.code = '0063' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-08-01', s.id, i.id, 0.04, false, null, null, 0.077, null from stores s, kpi_items i where s.code = '0063' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 77, false, null, null, 21, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 40, false, null, null, 3, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 38, null from stores s, kpi_items i where s.code = '0011' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 600, false, null, null, 802, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 750, false, null, null, 727, null from stores s, kpi_items i where s.code = '0011' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 11, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 3, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0011' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0011' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.078, null from stores s, kpi_items i where s.code = '0011' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 28, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 10, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 104, null from stores s, kpi_items i where s.code = '0046' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 600, false, null, null, 1371, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 750, false, null, null, 1552, null from stores s, kpi_items i where s.code = '0046' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 8, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 3, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0046' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0046' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.133, null from stores s, kpi_items i where s.code = '0046' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 14, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 37, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 20, null from stores s, kpi_items i where s.code = '0054' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 396, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 499, null from stores s, kpi_items i where s.code = '0054' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 4, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 1, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0054' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.047, null from stores s, kpi_items i where s.code = '0054' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 17, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 3, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0055' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 182, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 219, null from stores s, kpi_items i where s.code = '0055' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 15, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 6, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0055' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.033, null from stores s, kpi_items i where s.code = '0055' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 8, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 9, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0056' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 508, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 600, null from stores s, kpi_items i where s.code = '0056' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 1, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 1, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 6, null from stores s, kpi_items i where s.code = '0056' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 3, null from stores s, kpi_items i where s.code = '0056' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.047, null from stores s, kpi_items i where s.code = '0056' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 6, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 2, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 3, null from stores s, kpi_items i where s.code = '0057' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 216, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 276, null from stores s, kpi_items i where s.code = '0057' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.029, null from stores s, kpi_items i where s.code = '0057' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 5, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 1, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 321, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 281, null from stores s, kpi_items i where s.code = '0058' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 3, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 4, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.032, null from stores s, kpi_items i where s.code = '0058' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 4, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 12, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 3, null from stores s, kpi_items i where s.code = '0059' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 246, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 276, null from stores s, kpi_items i where s.code = '0059' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 14, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 3, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0059' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.043, null from stores s, kpi_items i where s.code = '0059' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 4, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 13, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 263, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 288, null from stores s, kpi_items i where s.code = '0060' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0060' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0060' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.041, null from stores s, kpi_items i where s.code = '0060' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 190, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 218, null from stores s, kpi_items i where s.code = '0061' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 3, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 1, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0061' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 10, null from stores s, kpi_items i where s.code = '0061' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.081, null from stores s, kpi_items i where s.code = '0061' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 13, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 7, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 14, null from stores s, kpi_items i where s.code = '0062' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 372, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 552, null from stores s, kpi_items i where s.code = '0062' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 4, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 1, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0062' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.088, null from stores s, kpi_items i where s.code = '0062' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 60, false, null, null, 19, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 35, false, null, null, 2, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 493, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 300, false, null, null, 401, null from stores s, kpi_items i where s.code = '0063' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0063' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-09-01', s.id, i.id, 0.04, false, null, null, 0.056, null from stores s, kpi_items i where s.code = '0063' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 77, false, null, null, 27, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 10, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0011' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 500, false, null, null, 815, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 750, false, null, null, 751, null from stores s, kpi_items i where s.code = '0011' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 16, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0, false, null, null, 8, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0011' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0011' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.082, null from stores s, kpi_items i where s.code = '0011' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 60, false, null, null, 20, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 35, false, null, null, 1, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 40, null from stores s, kpi_items i where s.code = '0046' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 500, false, null, null, 1387, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 750, false, null, null, 1532, null from stores s, kpi_items i where s.code = '0046' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0, false, null, null, 4, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0046' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 8, null from stores s, kpi_items i where s.code = '0046' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.146, null from stores s, kpi_items i where s.code = '0046' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 13, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 6, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0054' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 496, false, null, null, 452, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, null, true, null, null, 534, '已達標（原目標為文字，數字待補）' from stores s, kpi_items i where s.code = '0054' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 3, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 2, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0054' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0054' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.042, null from stores s, kpi_items i where s.code = '0054' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 12, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 4, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 282, false, null, null, 294, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 319, false, null, null, 278, null from stores s, kpi_items i where s.code = '0055' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 16, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 7, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0055' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.035, null from stores s, kpi_items i where s.code = '0055' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 4, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 6, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0056' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, null, true, null, null, 653, '已達標（原目標為文字，數字待補）' from stores s, kpi_items i where s.code = '0056' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, null, true, null, null, 759, '已達標（原目標為文字，數字待補）' from stores s, kpi_items i where s.code = '0056' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 4, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 1, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 15, null from stores s, kpi_items i where s.code = '0056' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0056' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.053, null from stores s, kpi_items i where s.code = '0056' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 7, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 3, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 316, false, null, null, 248, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 376, false, null, null, 309, null from stores s, kpi_items i where s.code = '0057' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 1, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0057' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 3, null from stores s, kpi_items i where s.code = '0057' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.059, null from stores s, kpi_items i where s.code = '0057' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 3, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0058' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 421, false, null, null, 368, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 381, false, null, null, 323, null from stores s, kpi_items i where s.code = '0058' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 5, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 3, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 1, null from stores s, kpi_items i where s.code = '0058' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 3, null from stores s, kpi_items i where s.code = '0058' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.028, null from stores s, kpi_items i where s.code = '0058' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 3, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 10, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0059' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 346, false, null, null, 311, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 376, false, null, null, 365, null from stores s, kpi_items i where s.code = '0059' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 4, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 1, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0059' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0059' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.048, null from stores s, kpi_items i where s.code = '0059' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 20, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 10, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0060' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 363, false, null, null, 363, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 388, false, null, null, 388, null from stores s, kpi_items i where s.code = '0060' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 4, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 2, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 3, null from stores s, kpi_items i where s.code = '0060' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 6, null from stores s, kpi_items i where s.code = '0060' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.041, null from stores s, kpi_items i where s.code = '0060' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 4, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 1, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 10, null from stores s, kpi_items i where s.code = '0061' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 290, false, null, null, 217, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 318, false, null, null, 239, null from stores s, kpi_items i where s.code = '0061' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 2, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0061' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 0, null from stores s, kpi_items i where s.code = '0061' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.092, null from stores s, kpi_items i where s.code = '0061' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 20, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 5, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 472, false, null, null, 417, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, null, true, null, null, 574, '已達標（原目標為文字，數字待補）' from stores s, kpi_items i where s.code = '0062' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 3, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 0, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 3, null from stores s, kpi_items i where s.code = '0062' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 3, null from stores s, kpi_items i where s.code = '0062' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.106, null from stores s, kpi_items i where s.code = '0062' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 40, false, null, null, 12, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 25, false, null, null, 4, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Kamedis'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 10, false, null, null, 2, null from stores s, kpi_items i where s.code = '0063' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 593, false, null, null, 577, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 501, false, null, null, 450, null from stores s, kpi_items i where s.code = '0063' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 1, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 8, false, null, null, 0, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 4, null from stores s, kpi_items i where s.code = '0063' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 5, false, null, null, 2, null from stores s, kpi_items i where s.code = '0063' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-10-01', s.id, i.id, 0.04, false, null, null, 0.074, null from stores s, kpi_items i where s.code = '0063' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 77, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 800, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 750, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0011' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 60, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 800, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 750, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0046' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 552, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, null, true, null, null, null, '已達標' from stores s, kpi_items i where s.code = '0054' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0054' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 394, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 378, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0055' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, null, true, null, null, null, '已達標' from stores s, kpi_items i where s.code = '0056' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, null, true, null, null, null, '已達標' from stores s, kpi_items i where s.code = '0056' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0056' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 348, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 409, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0057' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 468, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 423, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0058' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 411, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 465, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0059' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 461, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 488, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0060' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 317, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 339, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0061' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 517, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, null, true, null, null, null, '已達標' from stores s, kpi_items i where s.code = '0062' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0062' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 20, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Moraz'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 10, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = '團購'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 677, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = 'Google評論總數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 550, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = '社群總人數'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 8, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素三重蛋白（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = '固元素糖尿病（箱）'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = 'ID尿布'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 5, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = '外泌體'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
insert into kpi_entries (month, store_id, item_id, target, target_met, a10, a20, a_end, note)
select '2026-11-01', s.id, i.id, 0.04, false, null, null, null, null from stores s, kpi_items i where s.code = '0063' and i.name = '加購率'
on conflict (month, store_id, item_id) do update set target = excluded.target, target_met = excluded.target_met, a10 = excluded.a10, a20 = excluded.a20, a_end = excluded.a_end, note = excluded.note;
-- 人員
insert into employees (code, name, left_on) values ('FK1141', '洪姿綸', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1142', '陳怡妙', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1144', '呂幸如', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1151', '劉淑瑜', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1154', '郭士俞', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1157', '胡彙琳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1158', '劉壹蕎', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1159', '龍甄婷', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1160', '林妤芳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1161', '莊雅如', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1162', '陳聖哲', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1164', '陳妍希', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1165', '邱珮瑜', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1166', '李美緣', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1173', '陳映潔', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1174', '陳怡君', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1176', '陳誼瑄', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1177', '蕭靖樺', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1178', '黃意文', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1179', '陳裕庭', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1182', '李朝揚', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1190', '曾瑋婷', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1191', '王橧漩', '2026-10-31') on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1194', '張詠暄', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1196', '傅如媖', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1197', '黃柏勳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1198', '邱歈紋', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1199', '吳佳芳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1200', '陳宥羽', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1201', '莊若君', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1202', '張峻豪', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1203', '林淑芬', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1206', '蔡沛諭', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1209', '陳秀微', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1213', '蔡郁萱', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1222', '莫怡瑩', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1226', '黃妘欣', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1230', '黃麗君', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1235', '王書婷', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1238', '黃梓言', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1242', '黃綠模', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1245', '黃筱筑', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1246', '謝采彤', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1248', '簡宥心', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1249', '黃國銓', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1251', '陳曉蓉', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1257', '顏俊儒', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1265', '李宗憲', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1266', '陳盈臻', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1277', '林耘嫣', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1286', '陳沛妤', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKPT073', '童沛婕', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKPT094', '黃昭儒', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1292', '蔡雅婷', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1293', '胡仕杰', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0304', '劉家妃', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1156', '趙翎軒', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0188', '吳侑容', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1136', '黃淳宜', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKPT086', '朱平', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0129', '葉宸延', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0129A1', '葉宸延督導', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0484', '吳岱盈', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1129', '葉怡伶', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0882', '吳怡萱', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKF04604', '施美吟', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0001', '蘇崑彰', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0910', '鄭琳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0922', '李佳臻', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0658', '施博涵', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK04602', '洪藝庭', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKF04601', '蘇桂瑢', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKF04602', '洪藝庭', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKPT093', '劉瓊月', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK0409', '林琬淳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FKPT101', '林琬淳', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
insert into employees (code, name, left_on) values ('FK1297', '陳庭宇', null) on conflict (code) do update set name = excluded.name, left_on = excluded.left_on;
-- 11 月名冊（本店、個人目標、考核階數）
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 1, 66000, true from employees where code = 'FK1141'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 1, 80000, true from employees where code = 'FK1142'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 1, 70000, true from employees where code = 'FK1144'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0057'), null, 0, 80000, true from employees where code = 'FK1151'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 1, 66000, true from employees where code = 'FK1154'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 3, 90000, true from employees where code = 'FK1157'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 1, 80000, true from employees where code = 'FK1158'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 1, 80000, true from employees where code = 'FK1159'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 1, 80000, true from employees where code = 'FK1160'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 3, 80000, true from employees where code = 'FK1161'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 2, 80000, true from employees where code = 'FK1162'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0062'), null, 2, 67000, true from employees where code = 'FK1164'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0062'), null, 1, 67000, true from employees where code = 'FK1165'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0062'), null, 2, 77000, true from employees where code = 'FK1166'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0061'), null, 1, 80000, true from employees where code = 'FK1173'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 2, 82000, true from employees where code = 'FK1174'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 1, 82000, true from employees where code = 'FK1176'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 1, 82000, true from employees where code = 'FK1177'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 3, 92000, true from employees where code = 'FK1178'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0061'), null, 0, 80000, true from employees where code = 'FK1179'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0057'), null, 2, 80000, true from employees where code = 'FK1182'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0063'), null, 1, 120000, true from employees where code = 'FK1190'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0063'), null, 1, 110000, true from employees where code = 'FK1194'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0059'), null, 2, 100000, true from employees where code = 'FK1196'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 2, null, false from employees where code = 'FK1197'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0055'), null, 2, 98000, true from employees where code = 'FK1198'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 1, 70000, true from employees where code = 'FK1199'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0055'), null, 2, 98000, true from employees where code = 'FK1200'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 1, 66000, true from employees where code = 'FK1201'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0056'), null, 2, 90000, true from employees where code = 'FK1202'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0056'), null, 2, 100000, true from employees where code = 'FK1203'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0056'), null, 1, 90000, true from employees where code = 'FK1206'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0062'), null, 1, 67000, true from employees where code = 'FK1209'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0056'), null, 3, 90000, true from employees where code = 'FK1213'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0063'), null, 3, 110000, true from employees where code = 'FK1222'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0055'), null, 2, 98000, true from employees where code = 'FK1226'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0059'), null, 3, 100000, true from employees where code = 'FK1230'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 1, 60000, true from employees where code = 'FK1235'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 1, 60000, true from employees where code = 'FK1238'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0059'), null, 0, 100000, true from employees where code = 'FK1242'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0061'), null, 1, 80000, true from employees where code = 'FK1245'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 1, 60000, true from employees where code = 'FK1246'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0056'), null, 1, 60000, true from employees where code = 'FK1248'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0056'), null, 1, 60000, true from employees where code = 'FK1249'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0057'), null, 0, 60000, true from employees where code = 'FK1251'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0057'), null, 0, 80000, true from employees where code = 'FK1257'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0055'), null, 1, 60000, true from employees where code = 'FK1265'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0060'), null, 1, 60000, true from employees where code = 'FK1266'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0054'), null, 1, 60000, true from employees where code = 'FK1277'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0057'), null, 1, 30000, true from employees where code = 'FK1286'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), '兼職人員', 1, null, false from employees where code = 'FKPT073'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), '兼職人員', 1, null, false from employees where code = 'FKPT094'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), null, 0, 30000, true from employees where code = 'FK1292'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0062'), null, 0, 30000, true from employees where code = 'FK1293'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0011'), null, 3, 90000, true from employees where code = 'FK0304'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 0, null, false from employees where code = 'FK1156'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0188'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0011'), null, 2, 90000, true from employees where code = 'FK1136'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0011'), '兼職人員', 1, null, false from employees where code = 'FKPT086'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0129'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0129A1'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0011'), null, 3, 90000, true from employees where code = 'FK0484'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0011'), null, 2, 90000, true from employees where code = 'FK1129'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0882'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0046'), null, 1, 90000, true from employees where code = 'FKF04604'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0001'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0011'), null, 3, 90000, true from employees where code = 'FK0910'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 1, null, false from employees where code = 'FK0922'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0658'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0046'), null, 3, 90000, true from employees where code = 'FK04602'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0046'), null, 3, 90000, true from employees where code = 'FKF04601'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0046'), null, 3, 90000, true from employees where code = 'FKF04602'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', (select id from stores where code = '0058'), '兼職人員', 0, null, false from employees where code = 'FKPT093'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 3, null, false from employees where code = 'FK0409'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, '兼職人員', 0, null, false from employees where code = 'FKPT101'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
insert into employee_months (employee_id, month, store_id, title, level, target, eligible)
select id, '2026-11-01', null, null, 0, null, false from employees where code = 'FK1297'
on conflict (employee_id, month) do update set store_id = excluded.store_id, level = excluded.level, target = excluded.target, eligible = excluded.eligible;
commit;
