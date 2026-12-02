import { NextRequest, NextResponse } from "next/server";
import { OAUTH_COOKIE, appUrl, callbackUrl, safeNext, upsertLineUser } from "@/lib/line";
import { createSession } from "@/lib/session";

function fail(req: NextRequest, reason: string) {
  const res = NextResponse.redirect(`${appUrl(req)}/login?error=${encodeURIComponent(reason)}`);
  res.cookies.delete(OAUTH_COOKIE);
  return res;
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  if (params.get("error")) return fail(req, "已取消 LINE 登入");

  let saved: { state?: string; nonce?: string; next?: string } = {};
  try {
    saved = JSON.parse(req.cookies.get(OAUTH_COOKIE)?.value ?? "{}");
  } catch {}
  const code = params.get("code");
  if (!code || !saved.state || params.get("state") !== saved.state) {
    return fail(req, "登入逾時或驗證失敗，請再試一次");
  }

  const channelId = process.env.LINE_CHANNEL_ID!;
  const channelSecret = process.env.LINE_CHANNEL_SECRET!;

  // 1. 用 code 換 token
  const tokenRes = await fetch("https://api.line.me/oauth2/v2.1/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: callbackUrl(req),
      client_id: channelId,
      client_secret: channelSecret,
    }),
  });
  if (!tokenRes.ok) return fail(req, "無法向 LINE 取得登入憑證");
  const token = (await tokenRes.json()) as { id_token?: string };
  if (!token.id_token) return fail(req, "LINE 未回傳身分資料，請確認 channel 已開啟 OpenID Connect");

  // 2. 請 LINE 驗證 id_token（含 nonce），取得使用者身分
  const verifyRes = await fetch("https://api.line.me/oauth2/v2.1/verify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ id_token: token.id_token, client_id: channelId, nonce: saved.nonce ?? "" }),
  });
  if (!verifyRes.ok) return fail(req, "LINE 身分驗證失敗");
  const profile = (await verifyRes.json()) as { sub: string; name?: string; picture?: string };

  // 3. 建立／更新使用者並登入
  const user = await upsertLineUser(profile.sub, profile.name ?? null, profile.picture ?? null);
  await createSession(user.id);

  const res = NextResponse.redirect(`${appUrl(req)}${safeNext(saved.next)}`);
  res.cookies.delete(OAUTH_COOKIE);
  return res;
}
