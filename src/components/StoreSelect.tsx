"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { setViewRegion } from "@/lib/scope-actions";

type Opt = { code: string; name: string; regionId?: number | null };

/**
 * 門市選單：先選區、再選店。
 * - 區域選單跟上方的區域選單同步（換區後整個網站都切到那一區），並跳到該區第一家店。
 * - 門市選單只列該區的店；選「全部區域」時依區分組列出全部。
 * /stores/[code] 用路徑切換；其他頁用 ?store=。extra 是固定放在最後的選項（例如「沒有本店」）。
 */
export function StoreSelect({ code, stores, param, regions, region, extra = [] }: {
  code: string; stores: Opt[]; param?: string;
  regions?: { id: number; name: string }[]; region?: number | null; extra?: Opt[];
}) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const list = regions && region != null ? stores.filter((s) => s.regionId === region) : stores;
  const all = [...list, ...extra];
  const idx = all.findIndex((s) => s.code === code);
  const href = (c: string) => {
    const q = new URLSearchParams(params.toString());
    if (param) { q.set(param, c); return `${path}?${q.toString()}`; }
    return `/stores/${c}?${q.toString()}`;
  };
  const go = (c: string) => start(() => router.push(href(c)));
  const label = (s: Opt) => (/^\d/.test(s.code) ? `${s.code} ${s.name}` : s.name);

  const changeRegion = (v: string) => start(async () => {
    await setViewRegion(v);
    const next = v === "all" ? stores : stores.filter((s) => s.regionId === Number(v));
    const keep = next.some((s) => s.code === code) || extra.some((s) => s.code === code);
    if (!keep && next[0]) router.push(href(next[0].code));
    router.refresh();
  });

  return (
    <div className="row" style={{ gap: 4, opacity: pending ? 0.6 : 1 }}>
      {regions && (
        <select className="select" value={region ?? "all"} onChange={(e) => changeRegion(e.target.value)} aria-label="選擇區域" style={{ width: 120 }}>
          <option value="all">全部區域</option>
          {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      )}
      <button className="btn sm" disabled={idx <= 0} onClick={() => go(all[idx - 1].code)} aria-label="上一家">◀</button>
      <select className="select" value={code} onChange={(e) => go(e.target.value)} aria-label="選擇門市">
        {regions && region == null
          ? <>
              {regions.map((r) => {
                const g = stores.filter((s) => s.regionId === r.id);
                return g.length ? <optgroup key={r.id} label={r.name}>{g.map((s) => <option key={s.code} value={s.code}>{label(s)}</option>)}</optgroup> : null;
              })}
              {stores.some((s) => s.regionId == null) && (
                <optgroup label="未分區">{stores.filter((s) => s.regionId == null).map((s) => <option key={s.code} value={s.code}>{label(s)}</option>)}</optgroup>
              )}
            </>
          : list.map((s) => <option key={s.code} value={s.code}>{label(s)}</option>)}
        {!list.some((s) => s.code === code) && !extra.some((s) => s.code === code) && stores.filter((s) => s.code === code).map((s) => <option key={s.code} value={s.code}>{label(s)}</option>)}
        {extra.map((s) => <option key={s.code} value={s.code}>{label(s)}</option>)}
      </select>
      <button className="btn sm" disabled={idx < 0 || idx >= all.length - 1} onClick={() => go(all[idx + 1].code)} aria-label="下一家">▶</button>
    </div>
  );
}
