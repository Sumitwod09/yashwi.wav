"use client";

import { useEffect, useState } from "react";
import { audioEngine, trackEvent } from "./AudioEngine";

interface ClipCardProps {
  id: string;
  title: string;
  category: string;
  duration: string;
  size: string;
  audioSrc: string;
  transcript: string;
  accentNote?: string;
  isReel?: boolean;
}

export function ClipCard({
  id,
  title,
  category,
  duration,
  size,
  audioSrc,
  transcript,
  accentNote,
  isReel,
}: ClipCardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    return audioEngine.subscribe(setActiveId);
  }, []);

  const isPlaying = activeId === id;

  async function togglePlay() {
    if (isReel && !isPlaying) {
      trackEvent("voice_reel_played");
    }
    await audioEngine.playLocal(id, audioSrc, { title });
  }

  return (
    <article
      className="hairline-box"
      style={{
        padding: isReel ? "clamp(18px, 3vw, 28px)" : 20,
        borderColor: isPlaying ? "var(--accent-signal)" : undefined,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div>
          <div className="font-mono" style={{ color: "var(--accent-signal)" }}>
            {category} {accentNote ? `/ ${accentNote}` : ""}
          </div>
          <h3 className="font-serif" style={{ fontSize: isReel ? 28 : 22, margin: "4px 0 0" }}>
            {title}
          </h3>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            {duration} / {size}
          </span>
          <button
            type="button"
            className={isPlaying ? "btn-primary" : "btn-secondary"}
            style={{ minWidth: 92 }}
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          >
            {isPlaying ? "PAUSE" : "PLAY"}
          </button>
        </div>
      </div>

      {/* Visible script excerpt / transcript */}
      <p
        style={{
          margin: 0,
          paddingTop: 12,
          borderTop: "1px solid var(--border-hairline)",
          color: "var(--text-secondary)",
          fontSize: 15,
        }}
      >
        <span className="font-mono" style={{ color: "var(--text-primary)", marginRight: 8 }}>
          SCRIPT:
        </span>
        {transcript}
      </p>
    </article>
  );
}
