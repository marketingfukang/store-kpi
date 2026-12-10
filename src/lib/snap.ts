// 把畫面上的某一塊轉成 PNG 並下載（只在瀏覽器端呼叫）

export async function snap(id: string, pixelRatio = 2): Promise<Blob> {
  const node = document.getElementById(id);
  if (!node) throw new Error("找不到要下載的圖");
  const { toBlob } = await import("html-to-image");
  const blob = await toBlob(node, { pixelRatio, backgroundColor: "#ffffff", skipFonts: true, cacheBust: true });
  if (!blob) throw new Error("產生圖片失敗");
  return blob;
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
