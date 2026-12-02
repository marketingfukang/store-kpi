import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "@/lib/session";
import { appUrl } from "@/lib/line";

export async function POST(req: NextRequest) {
  await clearSession();
  return NextResponse.redirect(`${appUrl(req)}/login`, { status: 303 });
}
