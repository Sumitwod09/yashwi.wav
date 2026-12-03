"use client";

import { useState } from "react";

interface SleeveCardProps {
  title: string;
  coverSrc: string;
  coverAlt: string;
  rationale: string;
  client: string;
  year: string;
}

export function SleeveCard({
  title,
  coverSrc,
  coverAlt,
  rationale,
  client,
  year,
}: SleeveCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Reserved 74% sleeve / 26% disc-peek container so mobile never overflows horizontally */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 480,
          aspectRatio: "1.28 / 1",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Vinyl disc */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            width: "70%",
            aspectRatio: "1 / 1",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, var(--bg-elevated) 0 18%, #070709 19% 100%)",
            border: "1px solid var(--border-control)",
            transform: open ? "translateX(35%)" : "translateX(6%)",
            opacity: open ? 1 : 0,
            transition: "transform 450ms var(--ease-sleeve), opacity 250ms ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "28%",
              height: "28%",
              borderRadius: "50%",
              backgroundColor: "var(--accent-primary)",
              border: "1px solid var(--border-control)",
            }}
          />
        </div>

        {/* Front cover sleeve */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "74%",
            aspectRatio: "1 / 1",
            border: "1px solid var(--border-control)",
            backgroundColor: "var(--bg-elevated)",
            boxShadow: "inset 10px 0 0 rgba(243, 239, 234, 0.04)",
          }}
        >
          <img
            src={coverSrc}
            alt={coverAlt}
            width={800}
            height={800}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <button
          type="button"
          className="btn-secondary"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close Sleeve" : "Inspect Sleeve & Notes"}
        </button>

        {open && (
          <div
            className="hairline-box"
            style={{
              marginTop: 12,
              padding: 16,
              maxWidth: 480,
            }}
          >
            <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 6 }}>
              INNER JACKET / {title} / {year}
            </div>
            <p style={{ margin: "0 0 8px", fontSize: 15 }}>{rationale}</p>
            <div className="font-mono" style={{ color: "var(--text-secondary)" }}>
              CLIENT: {client}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
