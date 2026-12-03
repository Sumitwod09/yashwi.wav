import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

export default function config(phase: string): NextConfig {
  return {
    output: "export",
    distDir: phase === PHASE_PRODUCTION_BUILD ? ".next-export" : ".next",
    poweredByHeader: false,
    productionBrowserSourceMaps: false,
    images: {
      unoptimized: true,
    },
  };
}
