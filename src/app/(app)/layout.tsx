import Link from "next/link";
import { ROLE_LABEL } from "@/lib/auth";
import { getScope } from "@/lib/scope";
import { Nav } from "@/components/Nav";
import { RegionSelect } from "@/components/RegionSelect";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sc = await getScope();
  const user = sc.user;
  const myRegion = sc.regions.find((r) => r.id === user.region_id);
  const links = [
    { href: "/", label: "業績總覽" },
    { href: "/kpi", label: "KPI 追蹤" },
    { href: "/stores", label: "單店檢視" },
    { href: "/roster", label: "人員名冊" },
    ...(sc.canBonus ? [{ href: "/bonus", label: "獎金" }] : []),
    { href: "/import", label: "資料匯入" },
    ...(sc.canBonus ? [{ href: "/whiteboard", label: "人力白板" }] : []),
    { href: "/spring", label: "春節營業" },
    { href: "/settings", label: "設定" },
  ];
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot.webp" alt="" />
            富康門市營運管理
          </Link>
          <Nav links={links} />
          <RegionSelect value={sc.view ? String(sc.view.id) : "all"} regions={sc.regions.map((r) => ({ id: r.id, name: r.name }))} mine={user.region_id} />
          <div className="me">
            {user.picture_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="avatar" src={user.picture_url} alt="" />
            ) : (
              <span className="avatar">{(user.display_name ?? "主").slice(0, 1)}</span>
            )}
            <span className="who">{user.display_name}・{myRegion ? `${myRegion.name}督導` : ROLE_LABEL[user.role]}</span>
            <form action="/api/auth/logout" method="post">
              <button className="logout" type="submit">登出</button>
            </form>
          </div>
        </div>
      </header>
      <main className="page">
        {!sc.canEdit && (
          <div className="readonly-note">
            {user.region_id == null
              ? "你的帳號還沒有指派區域，目前只能檢視。請管理者到「設定 → 帳號」指派。"
              : `目前檢視：${sc.label}（只能看，不能修改）。要填寫或匯入，請在上方選回「${myRegion?.name ?? "自己的區"}」。`}
          </div>
        )}
        {children}
      </main>
    </>
  );
}
