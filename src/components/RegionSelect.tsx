"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setViewRegion } from "@/lib/scope-actions";

/** 上方的區域選單：切換後整個網站只顯示該區門市 */
export function RegionSelect({ value, regions, mine }: { value: string; regions: { id: number; name: string }[]; mine: number | null }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <select className="select region-select" value={value} aria-label="選擇區域" style={{ opacity: pending ? 0.6 : 1 }}
      onChange={(e) => start(async () => { await setViewRegion(e.target.value); router.refresh(); })}>
      <option value="all">全部區域</option>
      {regions.map((r) => <option key={r.id} value={r.id}>{r.name}{r.id === mine ? "（我的）" : ""}</option>)}
    </select>
  );
}
