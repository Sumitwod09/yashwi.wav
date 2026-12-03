"use client";

import { useEffect, useState } from "react";
import {
  VOICE_CLIPS,
  VOICE_COPY_MODES,
  VOICE_FACTS,
  VOICE_REEL,
} from "@/data/portfolio";
import { ClipCard } from "./ClipCard";

export function VoiceStudio() {
  const [britishMode, setBritishMode] = useState(false);

  // Hydrate preference safely after mount to avoid SSR mismatch
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("yashwi_voice_mode");
      if (saved === "british") {
        setBritishMode(true);
      }
    } catch {
      // Ignore storage access errors in restricted webviews
    }
  }, []);

  function toggleMode() {
    setBritishMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("yashwi_voice_mode", next ? "british" : "neutral");
      } catch {
        // Ignore
      }
      return next;
    });
  }

  const copy = britishMode ? VOICE_COPY_MODES.british : VOICE_COPY_MODES.neutral;

  return (
    <div>
      {/* 1. Reel first above everything else */}
      <section style={{ marginBottom: 36 }}>
        <ClipCard
          id={VOICE_REEL.id}
          title={VOICE_REEL.title}
          category={copy.reelLabel}
          duration={VOICE_REEL.duration}
          size={VOICE_REEL.size}
          audioSrc={VOICE_REEL.audioSrc}
          transcript={VOICE_REEL.transcript}
          isReel
        />
      </section>

      {/* 2. Accent & Cadence toggle below the reel */}
      <section
        className="hairline-box"
        style={{
          padding: 18,
          marginBottom: 40,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div lang={britishMode ? "en-GB" : undefined}>
          <div
            className="font-mono"
            style={{
              color: britishMode ? "var(--accent-warm)" : "var(--accent-signal)",
              marginBottom: 4,
            }}
          >
            {copy.badge}
          </div>
          <h2 className="font-serif" style={{ fontSize: 28, margin: "0 0 6px" }}>
            {copy.heading}
          </h2>
          <p className="measure" style={{ margin: 0, color: "var(--text-secondary)", fontSize: 15 }}>
            {copy.subheading}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={britishMode}
          onClick={toggleMode}
          className="btn-secondary"
          style={{
            borderColor: britishMode ? "var(--accent-warm)" : "var(--border-control)",
          }}
        >
          {britishMode ? "British Mode: ON (Switch to Neutral)" : "Switch to British Mode"}
        </button>

        <div aria-live="polite" style={{ position: "absolute", left: -9999 }}>
          {britishMode ? "British mode enabled" : "Neutral studio mode enabled"}
        </div>
      </section>

      {/* 3. Categorized voice clips */}
      <section style={{ marginBottom: 48 }}>
        <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 14 }}>
          SAMPLES / TRANSCRIPTS INCLUDED
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          {VOICE_CLIPS.map((clip) => (
            <ClipCard
              key={clip.id}
              id={clip.id}
              title={clip.title}
              category={clip.category}
              duration={clip.duration}
              size={clip.size}
              audioSrc={clip.audioSrc}
              transcript={clip.transcript}
              accentNote={clip.accentNote}
            />
          ))}
        </div>
      </section>

      {/* 4. Voice facts block */}
      <section className="hairline-top" style={{ paddingTop: 32 }}>
        <h2
          className="font-serif"
          lang={britishMode ? "en-GB" : undefined}
          style={{ fontSize: 28, margin: "0 0 16px" }}
        >
          {copy.factsTitle}
        </h2>
        <dl
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
            margin: 0,
          }}
        >
          {VOICE_FACTS.map((fact) => (
            <div key={fact.label} className="hairline-box" style={{ padding: 16 }}>
              <dt className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 6 }}>
                {fact.label}
              </dt>
              <dd style={{ margin: 0 }}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
