"use client";

import { useState } from "react";
import { LYRIC_CARD } from "@/data/portfolio";

export function LyricCard() {
  const [skin, setSkin] = useState<"print" | "notebook">("print");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const selectedLine = LYRIC_CARD.lines[selectedIndex];

  async function copySelectedLine() {
    const payload = `"${selectedLine}"\n${LYRIC_CARD.title} / Yashwi Jain & ${LYRIC_CARD.coWriter}`;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // Fallback handled by status text
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 3000);
  }

  return (
    <div
      className="hairline-box"
      style={{
        padding: "clamp(18px, 3vw, 28px)",
        backgroundColor: skin === "notebook" ? "#4A0B18" : "var(--bg-elevated)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <div className="font-mono" style={{ color: "var(--accent-signal)" }}>
            LYRIC CARD / {LYRIC_CARD.coWriter}
          </div>
          <h3 className="font-serif" style={{ fontSize: 28, margin: "4px 0 0" }}>
            {LYRIC_CARD.title}
          </h3>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className={skin === "print" ? "btn-primary" : "btn-secondary"}
            onClick={() => setSkin("print")}
            aria-pressed={skin === "print"}
          >
            Clean Print
          </button>
          <button
            type="button"
            className={skin === "notebook" ? "btn-primary" : "btn-secondary"}
            onClick={() => setSkin("notebook")}
            aria-pressed={skin === "notebook"}
          >
            Notebook Scan
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gap: 6,
          marginBottom: 20,
          maxHeight: 280,
          overflowY: "auto",
          paddingRight: 6,
        }}
      >
        {LYRIC_CARD.lines.map((line, i) => {
          const active = i === selectedIndex;
          return (
            <button
              key={line}
              type="button"
              onClick={() => setSelectedIndex(i)}
              aria-pressed={active}
              className="font-serif"
              style={{
                textAlign: "left",
                padding: "10px 14px",
                minHeight: 44,
                borderRadius: 10,
                fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)",
                fontStyle: skin === "notebook" ? "italic" : "normal",
                backgroundColor: active ? "#E7F9A9" : "transparent",
                color: active ? "#3D0814" : "var(--text-primary)",
                border: "none",
                cursor: "pointer",
              }}
            >
              {line}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <button type="button" className="btn-secondary" onClick={copySelectedLine}>
          {copied ? "Copied Line with Credit" : "Copy Line with Credit"}
        </button>
        <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
          {LYRIC_CARD.note}
        </span>
      </div>

      <div aria-live="polite" style={{ position: "absolute", left: -9999 }}>
        {copied ? "Copied lyric line with credit" : ""}
      </div>
    </div>
  );
}
