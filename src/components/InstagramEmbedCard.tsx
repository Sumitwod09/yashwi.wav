"use client";

import { useState } from "react";

export interface InstagramWork {
  id: string;
  title: string;
  credit: string;
  kind: "Post" | "Reel";
  permalink: string;
  captionNote: string;
}

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

function loadInstagramEmbedScript() {
  if (typeof document === "undefined") return;
  if (window.instgrm?.Embeds) {
    window.instgrm.Embeds.process();
    return;
  }
  if (!document.getElementById("instagram-embed-script")) {
    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => {
      window.instgrm?.Embeds?.process();
    };
    document.body.appendChild(script);
  }
}

export function InstagramEmbedCard({ work }: { work: InstagramWork }) {
  const [loaded, setLoaded] = useState(false);

  function handleLoad() {
    setLoaded(true);
    // Defer one tick so the blockquote is in the DOM before process() runs
    window.setTimeout(() => {
      loadInstagramEmbedScript();
    }, 0);
  }

  return (
    <article
      className="hairline-box"
      style={{
        padding: "clamp(16px, 2.5vw, 24px)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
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
          INSTAGRAM {work.kind.toUpperCase()} / {work.credit}
        </span>
        <a
          href={work.permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono link-signal"
        >
          OPEN POST
        </a>
      </div>

      <div>
        <h2 className="font-serif" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", margin: "0 0 6px" }}>
          {work.title}
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
          {work.captionNote}
        </p>
      </div>

      {!loaded ? (
        <div
          style={{
            border: "1px solid var(--border-hairline)",
            backgroundColor: "var(--bg-canvas)",
            padding: "28px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 12,
          }}
        >
          <p className="font-mono" style={{ margin: 0, color: "var(--text-secondary)" }}>
            EMBED PAUSED FOR FAST LOAD / CLICK TO VIEW
          </p>
          <button type="button" className="btn-primary" onClick={handleLoad}>
            Load Instagram {work.kind}
          </button>
        </div>
      ) : (
        <div style={{ width: "100%", overflowX: "auto" }}>
          <blockquote
            className="instagram-media"
            data-instgrm-captioned=""
            data-instgrm-permalink={`${work.permalink}?utm_source=ig_embed&utm_campaign=loading`}
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: 0,
              borderRadius: "3px",
              margin: "0 auto",
              maxWidth: "540px",
              minWidth: "280px",
              width: "100%",
              padding: 0,
            }}
          >
            <div style={{ padding: 16 }}>
              <a
                href={`${work.permalink}?utm_source=ig_embed&utm_campaign=loading`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#16131F", textDecoration: "none", fontSize: 14 }}
              >
                View this {work.kind.toLowerCase()} on Instagram ({work.credit})
              </a>
            </div>
          </blockquote>
        </div>
      )}
    </article>
  );
}
