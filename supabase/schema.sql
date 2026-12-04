-- 中南部門市營運管理：資料表結構
-- 在 Supabase 的 SQL Editor 貼上整份執行一次（可重複執行，不會刪資料）。

create extension if not exists pgcrypto;

-- ============ 帳號 ============
create table if not exists app_users (
  id             uuid primary key default gen_random_uuid(),
  line_user_id   text not null unique,
  display_name   text,
  picture_url    text,
  -- admin = 管理者（可開通帳號、改設定）；member = 主管（可看可填）；pending = 等待開通；disabled = 停用
  role           text not null default 'pending' check (role in ('admin', 'member', 'pending', 'disabled')),
  created_at     timestamptz not null default now(),
  last_login_at  timestamptz
);

-- ============ 門市 ============
create table if not exists stores (
  id          serial primary key,
  code        text not null unique,               -- 四碼店號，永遠不變，例如 0054
  name        text not null,                      -- 顯示名稱，可改，例如 永華
  kpi_adjust  boolean not null default true,      -- 是否適用 KPI 加減（小港、鳳杉不適用）
  is_active   boolean not null default true
);

-- 每店每月設定與（舊資料用的）手填實績；月份一律存該月 1 日
create table if not exists store_months (
  store_id             int  not null references stores(id) on delete cascade,
  month                date not null check (extract(day from month) = 1),
  daily_target         numeric(12, 0),   -- 日均毛利目標（一檻）
  days_override        int,              -- 計算天數（空白＝依 POS 截止日自動）
  chronic_target       int,              -- 慢箋目標
  chronic_actual       int,              -- 實際慢箋
  gross_profit_manual  numeric(14, 2),   -- 沒有 POS 資料時使用的月毛利（歷史資料）
  customers_manual     int,              -- 沒有來客數報表時使用的來客數（歷史資料）
  updated_at           timestamptz not null default now(),
  primary key (store_id, month)
);

-- ============ 上傳的報表 ============
create table if not exists uploads (
  id             serial primary key,
  kind           text not null check (kind in ('pos_cashier', 'store_traffic', 'addon', 'bonus_item')),
  month          date not null,
  as_of          date,                -- 資料截止日（POS、來客數、加購）
  bonus_item_id  int,                 -- kind = bonus_item 時，對應哪個獎金項目
  file_name      text,
  row_count      int not null default 0,
  summary        jsonb,
  uploaded_by    uuid references app_users(id) on delete set null,
  created_at     timestamptz not null default now()
);
create index if not exists uploads_month_idx on uploads(kind, month, as_of);

-- POS 收銀員報表（門市 × 收銀員）
create table if not exists pos_cashier_rows (
  upload_id     int  not null references uploads(id) on delete cascade,
  store_id      int  not null references stores(id) on delete cascade,
  emp_code      text not null,        -- POS 上的原始員編
  emp_name      text,
  transactions  int,
  sales         numeric(14, 2),
  gross_profit  numeric(14, 2) not null default 0
);
create index if not exists pos_cashier_upload_idx on pos_cashier_rows(upload_id);

-- 門市來客數報表
create table if not exists store_traffic_rows (
  upload_id     int not null references uploads(id) on delete cascade,
  store_id      int not null references stores(id) on delete cascade,
  customers     int,
  sales         numeric(14, 2),
  gross_profit  numeric(14, 2)
);
create index if not exists store_traffic_upload_idx on store_traffic_rows(upload_id);

-- 加購發票數（上傳時已依「店號＋發票編號」去重後統計）
create table if not exists addon_rows (
  upload_id  int not null references uploads(id) on delete cascade,
  store_id   int not null references stores(id) on delete cascade,
  invoices   int not null
);
create index if not exists addon_upload_idx on addon_rows(upload_id);

-- ============ 人員 ============
create table if not exists employees (
  id          serial primary key,
  code        text not null unique,    -- 保留的主要員編
  name        text not null,
  hired_on    date,
  left_on     date,                    -- 離職日；之後的月份不再出現
  note        text,
  created_at  timestamptz not null default now()
);

-- 合併後的其他員編（POS 出現這些號碼時自動算到同一人）
create table if not exists employee_aliases (
  alias_code   text primary key,
  employee_id  int not null references employees(id) on delete cascade
);

-- 每人每月資料（預設沿用上月）
create table if not exists employee_months (
  employee_id     int  not null references employees(id) on delete cascade,
  month           date not null check (extract(day from month) = 1),
  store_id        int references stores(id) on delete set null,   -- 本店；空白＝督導／支援
  title           text,
  shift           text,
  level           int not null default 1 check (level between 0 and 3),  -- 考核階數
  ratio_override  numeric(6, 4),         -- 考核比例覆寫（例如 PT 特例）
  target          numeric(12, 0),        -- 個人月毛利目標（含跨店支援）
  eligible        boolean not null default true,  -- 是否計團體獎金
  needs_review    boolean not null default false, -- POS 自動新增、待補資料
  note            text,
  updated_at      timestamptz not null default now(),
  primary key (employee_id, month)
);

-- 已處理的提醒（例如「不是同一人」）
create table if not exists alert_dismissals (
  month       date not null,
  alert_key   text not null,
  created_by  uuid references app_users(id) on delete set null,
  created_at  timestamptz not null default now(),
  primary key (month, alert_key)
);

-- ============ KPI ============
create table if not exists kpi_items (
  id                 serial primary key,
  name               text not null unique,
  unit               text,
  is_percent         boolean not null default false,
  counts_for_adjust  boolean not null default false,  -- 是否列入 KPI 加減 %
  auto               text,                             -- addon_rate＝加購率自動計算
  sort_order         int not null default 0,
  is_active          boolean not null default true
);

create table if not exists kpi_entries (
  month       date not null check (extract(day from month) = 1),
  store_id    int  not null references stores(id) on delete cascade,
  item_id     int  not null references kpi_items(id) on delete cascade,
  target      numeric(14, 4),
  target_met  boolean not null default false,   -- 目標欄為「已達標」
  target_auto boolean not null default false,   -- 目標由公式自動算（Google評論、社群人數：上月底 +100）；手動改過就是 false
  a10         numeric(14, 4),                    -- 10 日實際
  a20         numeric(14, 4),                    -- 20 日實際
  a_end       numeric(14, 4),                    -- 月底實際
  note        text,
  updated_at  timestamptz not null default now(),
  primary key (month, store_id, item_id)
);

-- ============ 獎金 ============
create table if not exists bonus_items (
  id              serial primary key,
  name            text not null unique,
  label_template  text not null,      -- {M}＝業績月份、{P}＝上個月，例如「{M}月美妝／{P}月單品」
  source          text not null check (source in ('upload', 'manual', 'both')),
  active_months   int[],              -- 只在這些業績月份出現；空白＝每月
  sort_order      int not null default 0,
  is_active       boolean not null default true
);

create table if not exists bonus_amounts (
  month        date not null check (extract(day from month) = 1),   -- 業績月份
  item_id      int  not null references bonus_items(id) on delete cascade,
  employee_id  int  not null references employees(id) on delete cascade,
  amount       numeric(12, 0) not null default 0,
  updated_at   timestamptz not null default now(),
  primary key (month, item_id, employee_id)
);

-- ============ 規則設定 ============
create table if not exists settings (
  key    text primary key,
  value  jsonb not null
);

insert into settings (key, value) values ('rules', '{
  "tier_step": 1000,
  "tier_bonuses": [3000, 5000, 7000, 8000, 10000],
  "kpi_step": 0.05,
  "level_ratios": [0, 0.333333333333, 0.666666666667, 1],
  "rate_cap": 1,
  "payday": 15,
  "kpi_adjust_from": "2026-11"
}') on conflict (key) do nothing;

insert into bonus_items (name, label_template, source, active_months, sort_order) values
  ('美妝／單品獎金', '{M}月美妝／{P}月單品', 'upload', null, 10),
  ('團購獎金', '{P}月團購', 'manual', null, 20),
  ('滿額單品獎金', '{P}月滿額單品', 'manual', '{11,12,1,5,6,7}', 30)
on conflict (name) do nothing;

-- 開啟 RLS 且不建立 policy：Supabase 公開 API 讀不到任何資料，只有本系統後端能存取
alter table app_users          enable row level security;
alter table stores             enable row level security;
alter table store_months       enable row level security;
alter table uploads            enable row level security;
alter table pos_cashier_rows   enable row level security;
alter table store_traffic_rows enable row level security;
alter table addon_rows         enable row level security;
alter table employees          enable row level security;
alter table employee_aliases   enable row level security;
alter table employee_months    enable row level security;
alter table alert_dismissals   enable row level security;
alter table kpi_items          enable row level security;
alter table kpi_entries        enable row level security;
alter table bonus_items        enable row level security;
alter table bonus_amounts      enable row level security;
alter table settings           enable row level security;

-- 2026-12：既有資料庫補欄位（新建的資料庫上面已經有）
alter table kpi_entries add column if not exists target_auto boolean not null default false;

-- 2026-12：多督導分區（區域、門市所屬區／加盟、帳號所屬區、上傳範圍）。各區門市清單見 migrations_2026-12_regions.sql
create table if not exists regions (
  id          serial primary key,
  name        text not null unique,
  sort_order  int not null default 0
);
alter table regions enable row level security;
alter table stores add column if not exists region_id int references regions(id) on delete set null;
alter table stores add column if not exists is_franchise boolean not null default false;
alter table app_users add column if not exists region_id int references regions(id) on delete set null;
alter table uploads add column if not exists region_id int references regions(id) on delete set null;

-- 人員所屬門市（依人力分配表；獎金、名冊顯示「所屬 ○○」）
alter table employees add column if not exists home_store_id int references stores(id) on delete set null;
