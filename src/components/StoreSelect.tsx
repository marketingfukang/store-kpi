"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** 門市選單：/stores/[code] 用路徑切換；其他頁用 ?store= */
export function StoreSelect({ code, stores, param }: { code: string; stores: { code: string; name: string }[]; param?: string }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const idx = stores.findIndex((s) => s.code === code);
  const go = (c: string) => {
    const q = new URLSearchParams(params.toString());
    if (param) { q.set(param, c); router.push(`${path}?${q.toString()}`); }
    else router.push(`/stores/${c}?${q.toString()}`);
  };
  return (
    <div className="row" style={{ gap: 4 }}>
      <button className="btn sm" disabled={idx <= 0} onClick={() => go(stores[idx - 1].code)} aria-label="上一家">◀</button>
      <select className="select" value={code} onChange={(e) => go(e.target.value)} aria-label="選擇門市">
        {stores.map((s) => <option key={s.code} value={s.code}>{/^\d/.test(s.code) ? `${s.code} ${s.name}` : s.name}</option>)}
      </select>
      <button className="btn sm" disabled={idx < 0 || idx >= stores.length - 1} onClick={() => go(stores[idx + 1].code)} aria-label="下一家">▶</button>
    </div>
  );
}
