import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  agentRules: false,
  devIndicators: false,
  reactStrictMode: false,
  experimental: {
    agentUpgrade: false
  },
  turbopack: {
    root: projectRoot
  }
};

export default nextConfig;
