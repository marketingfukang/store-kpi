import type { NextRequest } from "next/server";
import { sql } from "./db";

export const OAUTH_COOKIE = "line_oauth";

export function appUrl(req: NextRequest) {
  return (process.env.APP_URL || req.nextUrl.origin).replace(/\/$/, "");
}

export function callbackUrl(req: NextRequest) {
  return `${appUrl(req)}/api/auth/line/callback`;
}

/** 只允許站內相對路徑，避免被拿來轉址到外部網站 */
export function safeNext(next: string | null | undefined) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

/**
 * 登入成功後建立或更新使用者。
 * 系統裡還沒有任何管理者時，第一位登入的人自動成為總部管理者；之後的人都是「等待審核」。
 */
export async function upsertLineUser(lineUserId: string, name: string | null, picture: string | null) {
  const [user] = await sql<{ id: string; role: string }[]>`
    insert into app_users (line_user_id, display_name, picture_url, role, last_login_at)
    values (
      ${lineUserId}, ${name}, ${picture},
      case when exists (select 1 from app_users where role = 'admin') then 'pending' else 'admin' end,
      now()
    )
    on conflict (line_user_id) do update
      set display_name = excluded.display_name,
          picture_url = excluded.picture_url,
          last_login_at = now()
    returning id, role`;
  return user;
}
