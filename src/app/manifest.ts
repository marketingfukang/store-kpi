import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "中南部門市營運管理",
    short_name: "門市營運",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F1EA",
    theme_color: "#536B78",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
