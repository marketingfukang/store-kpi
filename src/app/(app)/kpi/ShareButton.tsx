"use client";

import { useState } from "react";
import { saveBlob, snap } from "@/lib/snap";

/** 下載 KPI 追蹤圖 */
export function ShareButton({ target, file, label, primary }: { target: string; file: string; label: string; primary?: boolean }) {
  const [busy, setBusy] = useState<string | null>(null);
  return (
    <div className="row">
      {busy && <span className="saving busy"><i />{busy}</span>}
      <button className={primary ? "btn primary" : "btn"} disabled={!!busy} onClick={async () => {
        setBusy("產生圖片中…");
        try { saveBlob(await snap(target), file); setBusy(null); }
        catch (e) { setBusy((e as Error).message); }
      }}>⤓ {label}</button>
    </div>
  );
}
