// 共用的小元件（伺服器與瀏覽器都可用）
import { TIER_NAMES } from "@/lib/rules";
import { fmtInt } from "@/lib/format";

export function OkIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="8" fill="#4E8A63" />
      <path d="M4.6 8.2l2.2 2.2 4.6-4.7" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BadIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="8" fill="#B5574B" />
      <path d="M8 4.2v4.6" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="8" cy="11.4" r="1.1" fill="#fff" />
    </svg>
  );
}

export function CrossIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="8" fill="#B5574B" />
      <path d="M5.3 5.3l5.4 5.4M10.7 5.3l-5.4 5.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function WarnIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <path d="M8 1.2l7.2 13.2H.8z" fill="#C9952B" />
      <path d="M8 6v3.6" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="8" cy="12" r="1" fill="#fff" />
    </svg>
  );
}

export function TodoIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="7" fill="none" stroke="#A39C90" strokeWidth="1.6" strokeDasharray="3 2" />
    </svg>
  );
}

export function InfoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="7.2" fill="none" stroke="#6B7780" strokeWidth="1.4" />
      <path d="M8 7.2v4" stroke="#6B7780" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="4.9" r="1" fill="#6B7780" />
    </svg>
  );
}

/** 檻數標籤：一律「圖示＋文字」 */
export function TierTag({ tier, bonus }: { tier: number | null; bonus?: number }) {
  if (tier == null) return <span className="tier none">尚無資料</span>;
  if (tier === 0) return <span className="tier miss"><BadIcon />未達標</span>;
  return (
    <span className="tier">
      <OkIcon />
      <b style={{ fontWeight: 600 }}>{TIER_NAMES[tier]}</b>
      {bonus != null && <span className="muted">${fmtInt(bonus)}</span>}
    </span>
  );
}

export function Meter({ value, good }: { value: number | null; good: boolean }) {
  const w = value == null ? 0 : Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className="meter" role="meter" aria-valuenow={value == null ? undefined : Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <b style={{ width: `${w}%`, background: good ? "var(--good)" : "var(--bad)" }} />
    </div>
  );
}

export function Delta({ value, digits = 1 }: { value: number | null | undefined; digits?: number }) {
  if (value == null || !Number.isFinite(value)) return <span className="faint">—</span>;
  const v = Math.abs(value * 100).toFixed(digits);
  return <span className={value >= 0 ? "up" : "down"}>{value > 0 ? "+" : value < 0 ? "−" : ""}{v}%</span>;
}

export function KpiAdj({ value, applies = true }: { value: number | null | undefined; applies?: boolean }) {
  if (!applies) return <span className="faint small">不適用</span>;
  if (value == null) return <span className="faint">—</span>;
  if (value === 0) return <span>0%</span>;
  return <span className={value > 0 ? "up" : "down"}>{value > 0 ? "+" : "−"}{Math.round(Math.abs(value) * 100)}%</span>;
}
