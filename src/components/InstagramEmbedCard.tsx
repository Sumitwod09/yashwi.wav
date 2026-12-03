"use client";

import { useState } from "react";

export interface InstagramWork {
  id: string;
  title: string;
  credit: string;
  kind: "Post" | "Reel";
  permalink: string;
}

export function InstagramEmbedCard({ work }: { work: InstagramWork }) {
  const [ready, setReady] = useState(false);

  const cleanPermalink = work.permalink.endsWith("/")
    ? work.permalink
    : `${work.permalink}/`;

  return (
    <article
      className="hairline-box"
      style={{
        padding: "clamp(16px, 2.5vw, 24px)",
        backgroundColor: "var(--bg-elevated)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span className="font-mono" style={{ color: "var(--accent-signal)" }}>
          {work.credit}
        </span>
        <a
          href={cleanPermalink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono link-signal"
        >
          OPEN
        </a>
      </div>

      <h2 className="font-serif" style={{ fontSize: "clamp(1.35rem, 2.6vw, 1.75rem)", margin: 0 }}>
        {work.title}
      </h2>

      {/* Cropped, non-scrollable container showing just the post media */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1",
          borderRadius: 12,
          overflow: "hidden",
          backgroundColor: "var(--bg-canvas)",
        }}
      >
        {!ready && (
          <div
            aria-hidden="true"
            className="skeleton-pulse"
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "var(--bg-canvas)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 18,
              zIndex: 2,
            }}
          >
            <div style={{ width: "45%", height: 12, borderRadius: 6, backgroundColor: "rgba(231, 249, 169, 0.14)" }} />
            <div style={{ width: "100%", height: "72%", borderRadius: 10, backgroundColor: "rgba(231, 249, 169, 0.08)" }} />
            <div style={{ width: "60%", height: 12, borderRadius: 6, backgroundColor: "rgba(231, 249, 169, 0.12)" }} />
          </div>
        )}

        <iframe
          title={work.title}
          src={`${cleanPermalink}embed/`}
          scrolling="no"
          loading="lazy"
          onLoad={() => setReady(true)}
          style={{
            position: "absolute",
            top: -54,
            left: 0,
            width: "100%",
            height: "calc(100% + 160px)",
            border: 0,
            overflow: "hidden",
            pointerEvents: "auto",
          }}
        />
      </div>
    </article>
  );
}
