"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURED_RELEASE } from "@/data/portfolio";
import { audioEngine, trackEvent, SpotifyEmbedController } from "./AudioEngine";

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (IFrameAPI: {
      createController: (
        element: HTMLElement,
        options: { uri: string; height: number; width?: string },
        callback: (controller: SpotifyEmbedController & {
          addListener?: (event: string, cb: (e: { data: { isPaused: boolean } }) => void) => void;
        }) => void
      ) => void;
    }) => void;
  }
}

export function AudioDock() {
  const [expanded, setExpanded] = useState(false);
  const [spotifyLoaded, setSpotifyLoaded] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const embedHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return audioEngine.subscribe(setActiveId);
  }, []);

  const isPreviewPlaying = activeId === "dock-preview";
  const isSpotifyPlaying = activeId === "spotify-dock";
  const isAnythingPlaying = isPreviewPlaying || isSpotifyPlaying;

  function loadSpotifyEmbed() {
    if (spotifyLoaded) {
      setExpanded(true);
      return;
    }
    setSpotifyLoaded(true);
    setExpanded(true);
    trackEvent("release_played");

    // Pause any local clip before loading Spotify
    audioEngine.pauseAll();

    const mountSpotify = () => {
      if (!embedHostRef.current || !window.onSpotifyIframeApiReady) return;
    };

    window.onSpotifyIframeApiReady = (IFrameAPI) => {
      if (!embedHostRef.current) return;
      IFrameAPI.createController(
        embedHostRef.current,
        {
          uri: `spotify:album:${FEATURED_RELEASE.spotifyAlbumId}`,
          width: "100%",
          height: 152,
        },
        (controller) => {
          audioEngine.registerSpotifyController(controller);
          controller.addListener?.("playback_update", (e) => {
            audioEngine.setSpotifyPlayingState(!e.data.isPaused);
          });
          controller.play?.();
        }
      );
    };

    if (!document.getElementById("spotify-iframe-api")) {
      const script = document.createElement("script");
      script.id = "spotify-iframe-api";
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      document.body.appendChild(script);
    } else {
      mountSpotify();
    }
  }

  async function handleQuickPlay() {
    if (isSpotifyPlaying) {
      audioEngine.pauseAll();
      return;
    }
    trackEvent("release_played");
    await audioEngine.playLocal("dock-preview", FEATURED_RELEASE.previewAudioSrc, {
      title: FEATURED_RELEASE.title,
      artist: FEATURED_RELEASE.artists,
    });
  }

  return (
    <aside
      aria-label="Audio dock"
      className="no-print"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 50,
        backgroundColor: "var(--bg-elevated)",
        borderTop: "1px solid var(--border-control)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {expanded && (
        <div
          className="container"
          style={{
            paddingTop: 12,
            paddingBottom: 12,
            borderBottom: "1px solid var(--border-hairline)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
              gap: 12,
            }}
          >
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
              {spotifyLoaded
                ? "SPOTIFY EMBED ACTIVE / FULL TRACK IF LOGGED IN"
                : "LOADS SPOTIFY ON PLAY / SPOTIFY MAY SET COOKIES"}
            </span>
            <button
              type="button"
              className="btn-secondary"
              style={{ minHeight: 36, padding: "4px 12px" }}
              onClick={() => setExpanded(false)}
            >
              Collapse
            </button>
          </div>

          {!spotifyLoaded ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
                padding: 12,
                border: "1px solid var(--border-hairline)",
                backgroundColor: "var(--bg-canvas)",
              }}
            >
              <div>
                <div className="font-serif" style={{ fontSize: 20 }}>
                  {FEATURED_RELEASE.title}
                </div>
                <div className="font-mono" style={{ color: "var(--text-secondary)" }}>
                  {FEATURED_RELEASE.artists}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button type="button" className="btn-primary" onClick={loadSpotifyEmbed}>
                  Load Spotify Player
                </button>
                <a
                  href={FEATURED_RELEASE.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  onClick={() => trackEvent("outbound_streaming")}
                >
                  Open Spotify
                </a>
              </div>
            </div>
          ) : (
            <div ref={embedHostRef} style={{ minHeight: 152 }} />
          )}
        </div>
      )}

      {/* Collapsed 56px mini-player bar */}
      <div
        className="container"
        style={{
          height: "var(--dock-height)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          <button
            type="button"
            className="btn-primary"
            style={{ minHeight: 44, minWidth: 76, padding: "6px 12px" }}
            onClick={handleQuickPlay}
            aria-label={isAnythingPlaying ? "Pause featured release" : "Play featured release"}
          >
            {isAnythingPlaying ? "PAUSE" : "PLAY"}
          </button>
          <div style={{ minWidth: 0 }}>
            <div
              className="font-serif"
              style={{
                fontSize: 18,
                lineHeight: 1.15,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {FEATURED_RELEASE.title}
            </div>
            <div
              className="font-mono"
              style={{
                color: "var(--text-secondary)",
                fontSize: 11,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {isSpotifyPlaying
                ? "PLAYING VIA SPOTIFY"
                : isPreviewPlaying
                ? "PLAYING PREVIEW"
                : `${FEATURED_RELEASE.previewDuration} PREVIEW / ${FEATURED_RELEASE.year}`}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-secondary"
          style={{ minHeight: 44, padding: "6px 12px" }}
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "HIDE" : "SPOTIFY"}
        </button>
      </div>
    </aside>
  );
}
