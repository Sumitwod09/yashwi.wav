"use client";

import Link from "next/link";
import { FEATURED_RELEASE } from "@/data/portfolio";
import { trackEvent } from "./AudioEngine";

export function FeaturedReleaseBlock() {
  return (
    <div
      className="hairline-box"
      style={{
        padding: "clamp(18px, 3vw, 24px)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 20,
      }}
    >
      <div>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
          FEATURED RELEASE / {FEATURED_RELEASE.year}
        </div>
        <h3 className="font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 8px" }}>
          {FEATURED_RELEASE.title}
        </h3>
        <p className="font-mono" style={{ color: "var(--text-secondary)", margin: 0 }}>
          {FEATURED_RELEASE.artists}
        </p>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a
          href={FEATURED_RELEASE.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          onClick={() => trackEvent("outbound_streaming")}
        >
          Listen on Spotify
        </a>
        <Link href="/music" className="btn-secondary">
          Open Music Page
        </Link>
      </div>
    </div>
  );
}
