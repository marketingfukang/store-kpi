import { getScope } from "@/lib/scope";
import { getWhiteboard } from "@/lib/whiteboard";
import { BonusClosed } from "@/components/BonusClosed";
import { Whiteboard } from "./Whiteboard";

// 人力白板：阿棉區、家妃區督導與管理者使用；只是白板，不會改名冊
export default async function WhiteboardPage() {
  const sc = await getScope();
  if (!sc.canBonus) return <BonusClosed />;
  const board = await getWhiteboard();
  return <Whiteboard initial={board} readOnly={false} />;
}
