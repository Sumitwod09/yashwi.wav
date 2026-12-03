"use client";

import { useEffect, useState } from "react";
import { FEATURED_RELEASE } from "@/data/portfolio";

const DISMISS_KEY = "yashwi_welcome_song_dismissed";

export function WelcomeSongPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const dismissed = window.sessionStorage.getItem(DISMISS_KEY);
      if (!dismissed) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleClose() {
    setOpen(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors in restricted webviews
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-song-title"
      className="no-print"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        backgroundColor: "rgba(11, 11, 13, 0.78)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="hairline-box"
        style={{
          width: "100%",
          maxWidth: 460,
          maxHeight: "90dvh",
          overflowY: "auto",
          padding: "clamp(18px, 3vw, 28px)",
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-control)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <span className="font-mono" style={{ color: "var(--accent-signal)" }}>
            NOW PLAYING / {FEATURED_RELEASE.title}
          </span>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: 40, padding: "4px 12px" }}
            onClick={handleClose}
            aria-label="Close song popup"
          >
            CLOSE
          </button>
        </div>

        <h2
          id="welcome-song-title"
          className="font-serif"
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.1rem)",
            fontStyle: "italic",
            margin: "0 0 8px",
            lineHeight: 1.15,
          }}
        >
          Listen to it, maybe you&apos;ll feel better.
        </h2>

        <p style={{ margin: "0 0 16px", fontSize: 14, color: "var(--text-secondary)" }}>
          {FEATURED_RELEASE.title} by {FEATURED_RELEASE.artists}
        </p>

        <iframe
          data-testid="welcome-embed-iframe"
          title={`${FEATURED_RELEASE.title} on Spotify`}
          style={{ borderRadius: "12px", border: 0, marginBottom: 16 }}
          src="https://open.spotify.com/embed/album/1XZ3gLRasxUKi3GJYPvUQ2?utm_source=generator&si=b88087b245844a6e"
          width="100%"
          height={152}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
        />

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button type="button" className="btn-secondary" onClick={handleClose}>
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
