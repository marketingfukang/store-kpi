"use client";

import { useState } from "react";
import { saveBlob as save, snap } from "@/lib/snap";

export function DownloadButtons({ month, current, all }: { month: string; current: { id: string; file: string }; all: { id: string; file: string }[] }) {
  const [busy, setBusy] = useState<string | null>(null);
  const m = `${Number(month.slice(5))}月`;

  const one = async () => {
    setBusy("產生圖片中…");
    try { save(await snap(current.id), `${current.file}_${m}業績獎金.png`); setBusy(null); }
    catch (e) { setBusy((e as Error).message); }
  };

  const zip = async () => {
    try {
      const { zipSync } = await import("fflate");
      const files: Record<string, Uint8Array> = {};
      for (let i = 0; i < all.length; i++) {
        setBusy(`產生中 ${i + 1}/${all.length}…`);
        const b = await snap(all[i].id);
        files[`${all[i].file}_${m}業績獎金.png`] = new Uint8Array(await b.arrayBuffer());
      }
      const data = zipSync(files, { level: 0 });
      save(new Blob([data as BlobPart], { type: "application/zip" }), `${month}_門市獎金報表.zip`);
      setBusy(null);
    } catch (e) { setBusy((e as Error).message); }
  };

  return (
    <div className="row">
      {busy && <span className="saving busy"><i />{busy}</span>}
      <button className="btn" onClick={zip} disabled={!!busy}>一次下載 {all.length} 張（ZIP）</button>
      <button className="btn primary" onClick={one} disabled={!!busy}>⤓ 下載這張圖片</button>
    </div>
  );
}
