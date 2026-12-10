"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { addWhiteboard } from "./actions";

/** 頁面最下面：新增一塊白板，勾選要顯示的區 */
export function NewBoard({ regions }: { regions: { id: number; name: string }[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();

  if (!open) return <button className="btn wb-new" onClick={() => setOpen(true)}>＋ 新增白板</button>;

  const create = () => start(async () => {
    setErr(null);
    const r = await addWhiteboard(title, picked);
    if (!r.ok) { setErr(r.error); return; }
    setOpen(false); setTitle(""); setPicked([]);
    router.refresh();
  });

  return (
    <section className="card stack">
      <h2>新增白板</h2>
      <input className="input" placeholder="白板標題（例如：2027/02 人力狀況）" value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} style={{ maxWidth: 420 }} autoFocus />
      <div className="wb-regions">
        <span className="muted small">要顯示的區：</span>
        {regions.map((r) => (
          <label key={r.id} className="wb-check">
            <input type="checkbox" checked={picked.includes(r.id)} onChange={(e) => setPicked((p) => e.target.checked ? [...p, r.id] : p.filter((x) => x !== r.id))} />
            {r.name}
          </label>
        ))}
      </div>
      <div className="row">
        <button className="btn primary" onClick={create} disabled={pending}>{pending ? "建立中…" : "建立白板"}</button>
        <button className="btn" onClick={() => setOpen(false)} disabled={pending}>取消</button>
        <span className="muted small">勾選的區會照目前名冊帶入門市與人員，之後都可以自己改。</span>
        {err && <span className="small" style={{ color: "var(--bad-text)" }}>{err}</span>}
      </div>
    </section>
  );
}
