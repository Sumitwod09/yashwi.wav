"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";

const InspectGridOverlay = dynamic(
  () => import("./InspectGrid").then((m) => m.InspectGridOverlay),
  { ssr: false }
);

export function Footer() {
  const [secondsOnPage, setSecondsOnPage] = useState(0);
  const [inspectOn, setInspectOn] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsOnPage((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-inspect", inspectOn ? "true" : "false");
  }, [inspectOn]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && (e.key === "G" || e.key === "g")) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        e.preventDefault();
        setInspectOn((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {inspectOn && <InspectGridOverlay />}
      <footer className="hairline-top no-print" style={{ marginTop: 72, paddingBlock: 24 }}>
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <button
            type="button"
            onClick={() => setInspectOn((prev) => !prev)}
            aria-pressed={inspectOn}
            title="Toggle Inspect Grid (Shift + G)"
            className="font-mono"
            style={{
              background: "none",
              border: "none",
              padding: "8px 0",
              minHeight: 44,
              color: inspectOn ? "var(--accent-signal)" : "var(--text-secondary)",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            {SITE.footerMeta} / duration = {secondsOnPage}s {inspectOn ? "[GRID ON]" : ""}
          </button>

          <div className="font-mono" style={{ color: "var(--text-secondary)" }}>
            NO COOKIES BEFORE PLAY / STATIC EXPORT
          </div>
        </div>
      </footer>
    </>
  );
}
