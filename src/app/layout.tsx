import type { Metadata, Viewport } from "next";
import "@fontsource/noto-sans-tc/400.css";
import "@fontsource/noto-sans-tc/500.css";
import "@fontsource/noto-sans-tc/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "富康門市營運管理",
  description: "富康各區門市日均毛利、KPI 與業績獎金管理",
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: "門市營運", capable: true, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#536B78",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
