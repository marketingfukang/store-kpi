import postgres from "postgres";

// numeric / bigint 轉成 JS number（金額以元為單位，不會超過安全整數範圍）
// date 保留 "YYYY-MM-DD" 字串，避免時區位移
const toNumber = { to: 1700, from: [1700, 20], serialize: (x: number) => String(x), parse: (x: string) => Number(x) };
const keepDate = { to: 1082, from: [1082], serialize: (x: string) => x, parse: (x: string) => x };

function createClient() {
  return postgres(process.env.DATABASE_URL ?? "", {
    // Supabase transaction pooler 不支援 prepared statements
    prepare: false,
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
