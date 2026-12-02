const intFmt = new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 0 });
const oneDecimal = new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 1 });

export function fmtInt(n: number | null | undefined) {
  return n == null || !isFinite(n) ? "—" : intFmt.format(Math.round(n));
}

export function fmtMoney(n: number | null | undefined) {
  return n == null || !isFinite(n) ? "—" : `$${intFmt.format(Math.round(n))}`;
}

/** 大數字用「萬／億」縮寫：12,345,678 → 1,234.6 萬 */
export function fmtCompact(n: number | null | undefined) {
  if (n == null || !isFinite(n)) return "—";
  const a = Math.abs(n);
  if (a >= 1e8) return `${(n / 1e8).toFixed(2)} 億`;
  if (a >= 1e4) return `${oneDecimal.format(n / 1e4)} 萬`;
  return intFmt.format(Math.round(n));
}

export function fmtPct(r: number | null | undefined, digits = 1) {
  return r == null || !isFinite(r) ? "—" : `${(r * 100).toFixed(digits)}%`;
}

/** 帶正負號的百分比變化：+5.2% / −3.1% */
export function fmtDelta(r: number | null | undefined) {
  if (r == null || !isFinite(r)) return "—";
  const v = Math.abs(r * 100).toFixed(1);
  return r > 0 ? `+${v}%` : r < 0 ? `−${v}%` : "0.0%";
}

export function ratio(a: number | null | undefined, b: number | null | undefined) {
  return a == null || b == null || b === 0 ? null : a / b;
}
