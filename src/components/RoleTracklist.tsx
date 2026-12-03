"use client";

import { useState } from "react";
import { ROLE_TRACKS, RoleTrack } from "@/data/portfolio";

export function RoleTracklist() {
  const [openNumber, setOpenNumber] = useState<string | null>("01");

  const sideA = ROLE_TRACKS.filter((t) => t.side === "A");
  const sideB = ROLE_TRACKS.filter((t) => t.side === "B");

  function renderSide(side: "A" | "B", tracks: RoleTrack[]) {
    return (
      <div>
        <div
          className="font-mono hairline-bottom"
          style={{ paddingBottom: 8, marginBottom: 4, color: "var(--text-secondary)" }}
        >
          SIDE {side}
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {tracks.map((track) => {
            const isOpen = openNumber === track.number;
            return (
              <li key={track.number} className="hairline-bottom">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenNumber(isOpen ? null : track.number)}
                  style={{
                    width: "100%",
                    minHeight: 48,
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    border: "none",
                    borderRadius: 12,
                    marginBottom: 6,
                    backgroundColor: isOpen ? "#9A9B73" : "rgba(76, 13, 27, 0.55)",
                    color: isOpen ? "#3D0814" : "var(--text-primary)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background-color 150ms ease",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                    <span
                      className="font-mono"
                      style={{ color: isOpen ? "#3D0814" : "var(--text-secondary)" }}
                    >
                      {track.number}
                    </span>
                    <span className="font-serif" style={{ fontSize: 22 }}>
                      {track.role}
                    </span>
                  </span>
                  <span
                    className="font-mono"
                    style={{ color: isOpen ? "#3D0814" : "var(--text-secondary)" }}
                  >
                    {track.timecode}
                  </span>
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: "12px 16px 16px 46px",
                      marginBottom: 8,
                      borderRadius: 12,
                      backgroundColor: "var(--bg-elevated)",
                    }}
                  >
                    <p
                      className="font-serif"
                      style={{
                        margin: 0,
                        fontStyle: "italic",
                        fontSize: 18,
                        color: "var(--text-primary)",
                      }}
                    >
                      {track.note}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
        gap: "var(--gutter)",
      }}
    >
      {renderSide("A", sideA)}
      {renderSide("B", sideB)}
    </div>
  );
}
