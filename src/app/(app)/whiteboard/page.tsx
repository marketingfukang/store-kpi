import { getScope } from "@/lib/scope";
import { listWhiteboards } from "@/lib/whiteboard";
import { BonusClosed } from "@/components/BonusClosed";
import { Whiteboard } from "./Whiteboard";
import { NewBoard } from "./NewBoard";

// 人力白板：阿棉區、家妃區督導與管理者使用；只是白板，不會改名冊。可以有好幾塊。
export default async function WhiteboardPage() {
  const sc = await getScope();
  if (!sc.canBonus) return <BonusClosed />;
  const boards = await listWhiteboards();
  const regions = sc.regions.map((r) => ({ id: r.id, name: r.name }));
  return (
    <>
      <div className="head">
        <div>
          <h1>人力白板</h1>
          <p className="sub">這是白板，只記文字，不會改到名冊。勾選要顯示的區，會照目前名冊帶入門市與人員。按每列最後一格（未排班／其他）的「＋」打名字，再拖到正確的班別；名字後面空一格可以加標示和考核階數（例如「黃意文 藥師 二階」）；點名字可以修改或刪除，拖拉可以換格子（手機：點名字，再點要放的格子）。每塊白板各自按「儲存」。</p>
        </div>
      </div>
      {boards.map((b) => <Whiteboard key={b.key} initial={b} regions={regions} readOnly={false} deletable={b.key !== "whiteboard"} />)}
      <NewBoard regions={regions} />
    </>
  );
}
