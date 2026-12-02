import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { createSession } from "@/lib/session";
import { appUrl } from "@/lib/line";

/**
 * 本機開發用的假登入：/api/auth/dev?as=admin 或 ?as=member
 * 只有在非正式環境且 DEV_LOGIN=1 時才有作用。
 */
export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV === "production" || process.env.DEV_LOGIN !== "1") {
    return new NextResponse("Not found", { status: 404 });
  }
  const as = req.nextUrl.searchParams.get("as") === "member" ? "member" : "admin";
  const lineId = `dev-${as}`;
  const name = as === "admin" ? "測試管理者" : "測試主管";
  const [user] = await sql<{ id: string }[]>`
    insert into app_users (line_user_id, display_name, role, last_login_at)
    values (${lineId}, ${name}, ${as}, now())
    on conflict (line_user_id) do update set last_login_at = now()
    returning id`;
  await createSession(user.id);
  return NextResponse.redirect(`${appUrl(req)}/`);
}
