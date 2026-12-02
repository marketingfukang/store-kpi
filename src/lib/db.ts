import postgres from "postgres";

// numeric / bigint 轉成 JS number（金額以元為單位，不會超過安全整數範圍）
// date 保留 "YYYY-MM-DD" 字串，避免時區位移
const toNumber = { to: 1700, from: [1700, 20], serialize: (x: number) => String(x), parse: (x: string) => Number(x) };
const keepDate = { to: 1082, from: [1082], serialize: (x: string) => x, parse: (x: string) => x };

function createClient() {
  return postgres(process.env.DATABASE_URL ?? "", {
    // Supabase transaction pooler 不支援 prepared statements
    prepare: false,
    // Supabase transaction pooler（Supavisor）遇到同一條連線上同時送出多個查詢（pipelining）會卡住不回應，
    // 或把答案對錯查詢，所以一條連線一次只送一個查詢
    max_pipeline: 1,
    // 萬一連線池沒回應，20 秒就放棄並重新連線，不要讓頁面卡到 Vercel 的 300 秒上限
    query_timeout: 20,
    max: 5,
    idle_timeout: 20,
    types: { numeric: toNumber, date: keepDate },
  });
}

const g = globalThis as unknown as { __sql?: ReturnType<typeof createClient> };
export const sql = g.__sql ?? createClient();
if (process.env.NODE_ENV !== "production") g.__sql = sql;

/** 交易中的 sql（sql.begin 回呼的參數） */
export type Tx = postgres.TransactionSql<{ numeric: number; date: string }>;
