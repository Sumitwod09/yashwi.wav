"use client";

import { FEATURED_RELEASE } from "@/data/portfolio";
import { trackEvent } from "./AudioEngine";

export function MusicSpotlight() {
  return (
    <div
      className="hairline-box"
      style={{
        padding: "clamp(18px, 3vw, 32px)",
        display: "grid",
        gap: 20,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
        }}
      >
        <div>
          <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
            DEBUT SPOTLIGHT / {FEATURED_RELEASE.year}
          </div>
          <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)", margin: "0 0 8px" }}>
            {FEATURED_RELEASE.title}
          </h2>
          <p className="font-mono" style={{ color: "var(--text-secondary)", margin: 0 }}>
            {FEATURED_RELEASE.artists}
          </p>
        </div>

        <a
          href={FEATURED_RELEASE.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          onClick={() => trackEvent("outbound_streaming")}
        >
          Open in Spotify
        </a>
      </div>

      <iframe
        data-testid="embed-iframe"
        title={`${FEATURED_RELEASE.title} on Spotify`}
        style={{ borderRadius: "12px", border: 0 }}
        src="https://open.spotify.com/embed/album/1XZ3gLRasxUKi3GJYPvUQ2?utm_source=generator&si=b88087b245844a6e"
        width="100%"
        height={352}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
      />

      <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
        Full track plays if you are logged in to Spotify in this browser. Otherwise you will hear a preview.
      </p>
    </div>
  );
}
