import { getScope } from "@/lib/scope";
import { getSpring, springDefault } from "@/lib/spring";
import { SpringBoard } from "./SpringBoard";

// 春節營業時間規劃：大家一起討論每間門市除夕到初四的時段，最後下載成表格圖給設計。
export default async function SpringPage() {
  await getScope();
  const [board, preset] = await Promise.all([getSpring(), Promise.resolve(springDefault())]);
  return (
    <>
      <div className="head">
        <div>
          <h1>春節營業時間</h1>
          <p className="sub">要改的時候按右上角「✎ 修改」（會先讀取最新版本），改完按「儲存」。修改時先點上方的時段，再點（或按住拖過）格子就會填進去；選「✎ 打字」可以自己輸入，兩段時間用「、」隔開。刪除線小字是去年（2026）的時段，有改才會顯示。改完記得按「儲存」。</p>
        </div>
      </div>
      <SpringBoard initial={board} preset={preset} />
    </>
  );
}
