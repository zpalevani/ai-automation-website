import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/ai-automation-website" : undefined,
  assetPrefix: isGitHubPages ? "/ai-automation-website/" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
