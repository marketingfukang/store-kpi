import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  const user = await getCurrentUser();
  if (user) redirect(user.role === "admin" || user.role === "member" ? "/" : "/pending");

  const devLogin = process.env.NODE_ENV !== "production" && process.env.DEV_LOGIN === "1";
  const loginHref = `/api/auth/line/login${next ? `?next=${encodeURIComponent(next)}` : ""}`;

  return (
    <main className="login-wrap">
      <div className="card login-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mascot" src="/mascot.webp" alt="" />
        <div style={{ display: "grid", gap: 6 }}>
          <h1 style={{ fontSize: 24 }}>中南部門市營運管理</h1>
          <p className="muted" style={{ margin: 0 }}>日均毛利、KPI 與業績獎金</p>
        </div>
        {error && <div className="notice error">{error}</div>}
        <a className="btn line" href={loginHref}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="currentColor">
            <path d="M12 3C6.48 3 2 6.58 2 11c0 3.96 3.55 7.27 8.35 7.9.33.07.77.22.88.5.1.25.07.64.03.9l-.14.86c-.04.25-.2 1 .88.55 1.08-.46 5.82-3.43 7.94-5.87C21.38 14.24 22 12.7 22 11c0-4.42-4.48-8-10-8z" />
          </svg>
          使用 LINE 登入
        </a>
        <p className="muted small" style={{ margin: 0 }}>第一次登入後，需由管理者開通權限才能查看資料。</p>
        {devLogin && (
          <div className="stack small" style={{ borderTop: "1px solid var(--grid)", paddingTop: 14 }}>
            <span className="muted">本機測試登入（正式環境不會出現）</span>
            <div className="row" style={{ justifyContent: "center" }}>
              <a className="btn sm" href="/api/auth/dev?as=admin">以管理者身分</a>
              <a className="btn sm" href="/api/auth/dev?as=member">以主管身分</a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
