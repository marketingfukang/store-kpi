import { cache } from "react";
import { redirect } from "next/navigation";
import { sql } from "./db";
import { readSessionUserId } from "./session";

export type Role = "admin" | "member" | "pending" | "disabled";

export type AppUser = {
  id: string;
  line_user_id: string;
  display_name: string | null;
  picture_url: string | null;
  role: Role;
  region_id: number | null;   // 督導所屬區；管理者可空白（看全部）
};

export const ROLE_LABEL: Record<Role, string> = {
  admin: "管理者",
  member: "督導",
  pending: "等待開通",
  disabled: "已停用",
};

export const getCurrentUser = cache(async (): Promise<AppUser | null> => {
  const id = await readSessionUserId();
  if (!id) return null;
  const rows = await sql<AppUser[]>`
    select id, line_user_id, display_name, picture_url, role, region_id from app_users where id = ${id}`;
  return rows[0] ?? null;
});

const active = (u: AppUser | null) => !!u && (u.role === "admin" || u.role === "member");

/** 已登入且已開通，否則導向登入頁或等待開通頁 */
export async function requireUser(): Promise<AppUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!active(user)) redirect("/pending");
  return user;
}

export async function requireAdmin(): Promise<AppUser> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/");
  return user;
}

/** 給 server action / API 用：沒有權限就丟錯誤（不導向） */
export async function assertUser(adminOnly = false): Promise<AppUser> {
  const user = await getCurrentUser();
  if (!active(user) || (adminOnly && user!.role !== "admin")) throw new Error("沒有權限");
  return user!;
}
