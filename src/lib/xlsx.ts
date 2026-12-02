import "server-only";
import writeExcelFile from "write-excel-file/node";

type V = string | number | null | undefined;

/** 產生 .xlsx 下載：第一列是標題（粗體） */
export async function xlsxResponse(fileName: string, header: string[], rows: V[][], numberFormats: Record<number, string> = {}) {
  const data = [
    header.map((h) => ({ value: h, fontWeight: "bold" as const, backgroundColor: "#E4E9EC" })),
    ...rows.map((r) => r.map((v, i) => (v == null || v === "" ? null : typeof v === "number" ? { value: v, format: numberFormats[i] ?? "#,##0" } : { value: String(v) }))),
  ];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const buffer = await writeExcelFile(data as any, { columns: header.map((h) => ({ width: Math.max(10, h.length * 2 + 2) })) } as any).toBuffer();
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
    },
  });
}
