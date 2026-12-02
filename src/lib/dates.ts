// 月份一律用 "YYYY-MM"，日期一律用 "YYYY-MM-DD"（台灣時間）

export function todayTW(): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(new Date());
}

export function currentMonth(): string {
  return todayTW().slice(0, 7);
}

export function isMonth(s: unknown): s is string {
  return typeof s === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
}

export function addMonths(ym: string, n: number): string {
  const [y, m] = ym.split("-").map(Number);
  const t = y * 12 + (m - 1) + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
}

export function monthStart(ym: string) {
  return `${ym}-01`;
}

export function daysInMonth(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/** 同一天的去年日期（2/29 → 2/28） */
export function lastYear(date: string): string {
  const y = Number(date.slice(0, 4)) - 1;
  const ym = `${y}-${date.slice(5, 7)}`;
  const d = Math.min(Number(date.slice(8, 10)), daysInMonth(ym));
  return `${ym}-${String(d).padStart(2, "0")}`;
}

export function monthLabel(ym: string) {
  return `${ym.slice(0, 4)} 年 ${Number(ym.slice(5, 7))} 月`;
}

export function shortMonth(ym: string) {
  return `${Number(ym.slice(5, 7))}月`;
}

export function isValidDate(y: number, m: number, d: number) {
  if (y < 1990 || y > 2100 || m < 1 || m > 12 || d < 1) return false;
  return d <= daysInMonth(`${y}-${String(m).padStart(2, "0")}`);
}

export function ymd(y: number, m: number, d: number) {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
