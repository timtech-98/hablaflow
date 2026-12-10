import type { NextConfig } from "next";

// GitHub Pages serves static files below /<repo>; redirects need a server.
const staticBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = staticBasePath
  ? { output: "export", basePath: staticBasePath, trailingSlash: true }
  : {
  // FLOW-001 / ADR-008: listening and writing live inside units and the mixed
  // review; the stage learning path is replaced by the units overview.
  async redirects() {
    return [
      { source: "/listen", destination: "/review", permanent: false },
      { source: "/write", destination: "/review", permanent: false },
      { source: "/learn", destination: "/units", permanent: false },
    ];
  },
};

export default nextConfig;
