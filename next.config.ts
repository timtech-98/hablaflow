import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
