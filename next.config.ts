import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["write-excel-file"],
  images: { remotePatterns: [{ protocol: "https", hostname: "profile.line-scdn.net" }] },
};

export default nextConfig;
