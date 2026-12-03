"use server";

import { cookies } from "next/headers";
import { getCurrentUser } from "./auth";
import { REGION_COOKIE } from "./scope";

/** 切換目前看的區域（"all"＝全部） */
export async function setViewRegion(value: string) {
  if (!(await getCurrentUser())) return;
  if (value !== "all" && !/^\d+$/.test(value)) return;
  (await cookies()).set(REGION_COOKIE, value, { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 365 });
}
