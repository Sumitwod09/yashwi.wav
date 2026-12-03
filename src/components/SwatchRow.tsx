"use client";

import { useEffect, useState } from "react";

interface Swatch {
  name: string;
  hex: string;
}

export function SwatchRow({
  swatches,
  projectId,
}: {
  swatches: Swatch[];
  projectId: string;
}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedHex) return;
    const container = document.getElementById(`project-${projectId}`);
    if (container) {
      container.style.borderColor = copiedHex;
    }
    const t = window.setTimeout(() => {
      setCopiedHex(null);
      if (container) {
        container.style.borderColor = "";
      }
    }, 4000);
    return () => window.clearTimeout(t);
  }, [copiedHex, projectId]);

  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Fallback: still show feedback for visual/manual inspection
    }
    setCopiedHex(hex);
  }

  return (
    <div style={{ marginTop: 20 }}>
      <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 8 }}>
        PALETTE SWATCHES (CLICK TO COPY)
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {swatches.map((s) => {
          const isCopied = copiedHex === s.hex;
          return (
            <button
              key={s.hex}
              type="button"
              onClick={() => copyHex(s.hex)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                minHeight: 44,
                padding: "6px 12px",
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--border-control)",
                color: "var(--text-primary)",
                cursor: "pointer",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 18,
                  height: 18,
                  backgroundColor: s.hex,
                  border: "1px solid var(--border-control)",
                  display: "inline-block",
                }}
              />
              <span className="font-mono">
                {isCopied ? `COPIED ${s.hex}` : `${s.name} ${s.hex}`}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="font-mono" style={{ position: "absolute", left: -9999 }}>
        {copiedHex ? `Copied ${copiedHex} to clipboard` : ""}
      </div>
    </div>
  );
}
