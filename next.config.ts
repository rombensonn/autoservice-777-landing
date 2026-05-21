import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const githubPagesBasePath = "/autoservice-777-landing";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  assetPrefix: isGitHubPages ? githubPagesBasePath : undefined,
  basePath: isGitHubPages ? githubPagesBasePath : undefined,
  trailingSlash: isGitHubPages,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? githubPagesBasePath : "",
    NEXT_PUBLIC_STATIC_EXPORT: isGitHubPages ? "true" : "false",
  },
  images: {
    unoptimized: isGitHubPages,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
