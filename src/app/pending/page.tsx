import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function PendingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "admin" || user.role === "member") redirect("/");
  const disabled = user.role === "disabled";

  return (
    <main className="login-wrap">
      <div className="card login-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mascot" src={user.picture_url ?? "/mascot.webp"} alt="" style={{ borderRadius: "50%" }} />
        <h1 style={{ fontSize: 22 }}>{disabled ? "帳號已停用" : "等待開通"}</h1>
        <p className="muted" style={{ margin: 0 }}>
          {user.display_name}，
          {disabled
            ? "你的帳號已被停用，如有疑問請聯絡管理者。"
            : "你已成功用 LINE 登入。請通知管理者到「設定 → 帳號」開通你的權限，開通後重新整理這個頁面即可。"}
        </p>
        <div className="row" style={{ justifyContent: "center" }}>
          <a className="btn" href="/pending">重新整理</a>
          <form action="/api/auth/logout" method="post"><button className="btn" type="submit">登出</button></form>
        </div>
      </div>
    </main>
  );
}
