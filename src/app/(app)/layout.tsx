import Link from "next/link";
import { requireUser, ROLE_LABEL } from "@/lib/auth";
import { Nav } from "@/components/Nav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const links = [
    { href: "/", label: "業績總覽" },
    { href: "/kpi", label: "KPI 追蹤" },
    { href: "/stores", label: "單店檢視" },
    { href: "/roster", label: "人員名冊" },
    { href: "/bonus", label: "獎金" },
    { href: "/import", label: "資料匯入" },
    { href: "/settings", label: "設定" },
  ];
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot.webp" alt="" />
            中南部門市營運管理
          </Link>
          <Nav links={links} />
          <div className="me">
            {user.picture_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="avatar" src={user.picture_url} alt="" />
            ) : (
              <span className="avatar">{(user.display_name ?? "主").slice(0, 1)}</span>
            )}
            <span className="who">{user.display_name}・{ROLE_LABEL[user.role]}</span>
            <form action="/api/auth/logout" method="post">
              <button className="logout" type="submit">登出</button>
            </form>
          </div>
        </div>
      </header>
      <main className="page">{children}</main>
    </>
  );
}
