"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const label = (ym: string) => `${ym.slice(0, 4)} 年 ${Number(ym.slice(5, 7))} 月`;

/** 月份選單：改變時更新網址的 ?month= */
export function MonthSelect({ month, months, param = "month", suffix = "" }: { month: string; months: string[]; param?: string; suffix?: string }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const opts = months.includes(month) ? months : [month, ...months].sort().reverse();
  return (
    <select
      className="select"
      value={month}
      style={{ opacity: pending ? 0.6 : 1 }}
      onChange={(e) => {
        const next = new URLSearchParams(params.toString());
        next.set(param, e.target.value);
        start(() => router.push(`${path}?${next.toString()}`));
      }}
      aria-label="選擇月份"
    >
      {opts.map((m) => (
        <option key={m} value={m}>{label(m)}{suffix}</option>
      ))}
    </select>
  );
}
