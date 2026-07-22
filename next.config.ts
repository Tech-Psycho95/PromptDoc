import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep standalone tracing scoped to this app when the parent workspace has its own lockfile.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
