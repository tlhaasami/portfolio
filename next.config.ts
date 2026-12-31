import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const repoName = process.env.GITHUB_REPOSITORY 
  ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}`
  : "";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Files named *.dev.ts work only under "npm run dev" and are never published.
  ...(isDev ? { pageExtensions: ["dev.ts", "tsx", "ts"] } : { output: "export" }),
  // Writes services/index.html, which every static host can serve.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isGithubActions ? repoName : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubActions ? repoName : "",
  },
  allowedDevOrigins: ['172.20.161.39'],
};

export default nextConfig;
