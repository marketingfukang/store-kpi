"use client";

import { useState } from "react";

async function snap(id: string): Promise<Blob> {
  const node = document.getElementById(id);
  if (!node) throw new Error("找不到報表");
  const { toBlob } = await import("html-to-image");
  const blob = await toBlob(node, { pixelRatio: 2, backgroundColor: "#ffffff", skipFonts: true, cacheBust: true });
  if (!blob) throw new Error("產生圖片失敗");
  return blob;
}

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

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
      <button className="btn" onClick={zip} disabled={!!busy}>一次下載 {all.length} 家（ZIP）</button>
      <button className="btn primary" onClick={one} disabled={!!busy}>⤓ 下載這家的圖片</button>
    </div>
  );
}
