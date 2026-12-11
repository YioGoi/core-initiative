import path from "node:path";
import type { NextConfig } from "next";
import { defaultLocale } from "@core-initiative/common/config";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, ".."),
  poweredByHeader: false,
  deploymentId: process.env.DEPLOYMENT_VERSION,
  devIndicators: false,
  transpilePackages: ["@core-initiative/common"],
  async redirects() {
    return [{ source: "/", destination: `/${defaultLocale}`, permanent: true }];
  },
};

export default nextConfig;
