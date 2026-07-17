import type { NextConfig } from "next";

// Workspace boundary pin — see ~/vibecoding/CLAUDE.md "Workspace boundary
// protection" for rationale. Both must point to this project. Absolute path
// is intentional; __dirname has been observed unreliable in Turbopack dev.
const PROJECT_ROOT = "/Users/shahzad/vibecoding/war-cost-tracker";

const nextConfig: NextConfig = {
  turbopack: {
    root: PROJECT_ROOT,
  },
  outputFileTracingRoot: PROJECT_ROOT,
};

export default nextConfig;
