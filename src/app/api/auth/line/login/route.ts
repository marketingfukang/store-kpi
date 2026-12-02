import { NextRequest, NextResponse } from "next/server";
import { OAUTH_COOKIE, callbackUrl, safeNext } from "@/lib/line";

export async function GET(req: NextRequest) {
  const channelId = process.env.LINE_CHANNEL_ID;
  if (!channelId) return new NextResponse("LINE_CHANNEL_ID 未設定", { status: 500 });

  const state = crypto.randomUUID();
  const nonce = crypto.randomUUID();
  const next = safeNext(req.nextUrl.searchParams.get("next"));

  const url = new URL("https://access.line.me/oauth2/v2.1/authorize");
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", channelId);
  url.searchParams.set("redirect_uri", callbackUrl(req));
  url.searchParams.set("state", state);
  url.searchParams.set("scope", "profile openid");
  url.searchParams.set("nonce", nonce);

  const res = NextResponse.redirect(url);
  res.cookies.set(OAUTH_COOKIE, JSON.stringify({ state, nonce, next }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return res;
}
