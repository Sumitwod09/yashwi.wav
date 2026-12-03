"use client";

import { useEffect, useState } from "react";

interface ComputedMetrics {
  cols: string;
  gutter: string;
  margin: string;
  bodyFont: string;
}

export function InspectGridOverlay() {
  const [metrics, setMetrics] = useState<ComputedMetrics>({
    cols: "12-COL",
    gutter: "24PX",
    margin: "32PX",
    bodyFont: "16PX",
  });

  useEffect(() => {
    const update = () => {
      const root = getComputedStyle(document.documentElement);
      const body = getComputedStyle(document.body);
      const w = window.innerWidth;
      const cols = w >= 1024 ? "12-COL SWISS GRID" : w >= 768 ? "8-COL GRID" : "4-COL GRID";
      setMetrics({
        cols,
        gutter: root.getPropertyValue("--gutter").trim().toUpperCase() || "24PX",
        margin: root.getPropertyValue("--page-margin").trim().toUpperCase() || "32PX",
        bodyFont: body.fontSize.toUpperCase(),
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="inspect-overlay" aria-hidden="true">
      <div
        style={{
          position: "fixed",
          top: 12,
          right: 16,
          padding: "4px 8px",
          backgroundColor: "var(--bg-canvas)",
          border: "1px solid var(--accent-signal)",
          color: "var(--accent-signal)",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: "0.08em",
        }}
      >
        {metrics.cols} / GUTTER {metrics.gutter} / MARGIN {metrics.margin} / BODY {metrics.bodyFont}
      </div>
    </div>
  );
}
