import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The parent folder has its own package-lock.json; pin the project root here.
  turbopack: { root: __dirname },
};

export default nextConfig;
