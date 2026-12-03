"use client";

import { useState } from "react";
import { saveBlob, snap } from "@/lib/snap";

/** 下載 KPI 追蹤圖 */
export function ShareButton({ target, file }: { target: string; file: string }) {
  const [busy, setBusy] = useState<string | null>(null);
  return (
    <div className="row">
      {busy && <span className="saving busy"><i />{busy}</span>}
      <button className="btn" disabled={!!busy} onClick={async () => {
        setBusy("產生圖片中…");
        try { saveBlob(await snap(target), file); setBusy(null); }
        catch (e) { setBusy((e as Error).message); }
      }}>⤓ 下載 KPI 追蹤圖（傳給門市）</button>
    </div>
  );
}
