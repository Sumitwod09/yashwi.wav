import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

export default function config(phase: string): NextConfig {
  const isBuild = phase === PHASE_PRODUCTION_BUILD;
  return {
    output: isBuild ? "export" : undefined,
    distDir: isBuild ? ".next-export" : ".next",
    poweredByHeader: false,
    productionBrowserSourceMaps: false,
    images: {
      unoptimized: true,
    },
  };
}
