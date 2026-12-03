"use client";

export interface SpotifyEmbedController {
  play?: () => void;
  pause?: () => void;
  togglePlay?: () => void;
  destroy?: () => void;
}

type Listener = (activeId: string | null) => void;

/**
 * Singleton coordinator ensuring only one audio source (local clip or Spotify embed) plays at once.
 */
class AudioCoordinator {
  private currentAudio: HTMLAudioElement | null = null;
  private currentId: string | null = null;
  private spotifyController: SpotifyEmbedController | null = null;
  private spotifyPlaying = false;
  private listeners = new Set<Listener>();

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    for (const fn of this.listeners) {
      fn(this.currentId);
    }
  }

  getActiveId(): string | null {
    return this.currentId;
  }

  isSpotifyPlaying(): boolean {
    return this.spotifyPlaying;
  }

  registerSpotifyController(controller: SpotifyEmbedController | null) {
    this.spotifyController = controller;
  }

  setSpotifyPlayingState(isPlaying: boolean) {
    this.spotifyPlaying = isPlaying;
    if (isPlaying) {
      this.pauseLocalOnly();
      this.currentId = "spotify-dock";
      this.notify();
    } else if (this.currentId === "spotify-dock") {
      this.currentId = null;
      this.notify();
    }
  }

  private pauseLocalOnly() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
  }

  pauseAll() {
    this.pauseLocalOnly();
    if (this.spotifyController && this.spotifyPlaying && this.spotifyController.pause) {
      this.spotifyController.pause();
    }
    this.spotifyPlaying = false;
    this.currentId = null;
    this.notify();
  }

  async playLocal(
    id: string,
    src: string,
    meta?: { title: string; artist?: string }
  ): Promise<boolean> {
    if (this.currentId === id && this.currentAudio && !this.currentAudio.paused) {
      this.currentAudio.pause();
      this.currentId = null;
      this.notify();
      return false;
    }

    // Pause Spotify embed if active
    if (this.spotifyController && this.spotifyPlaying && this.spotifyController.pause) {
      this.spotifyController.pause();
      this.spotifyPlaying = false;
    }

    this.pauseLocalOnly();

    const audio = new Audio(src);
    audio.preload = "none";
    this.currentAudio = audio;
    this.currentId = id;
    this.notify();

    audio.addEventListener("ended", () => {
      if (this.currentId === id) {
        this.currentId = null;
        this.currentAudio = null;
        this.notify();
      }
    });

    if ("mediaSession" in navigator && meta) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: meta.title,
        artist: meta.artist ?? "Yashwi Jain (@yashwi.wav)",
      });
    }

    try {
      await audio.play();
      return true;
    } catch {
      this.currentId = null;
      this.currentAudio = null;
      this.notify();
      return false;
    }
  }
}

export const audioEngine = new AudioCoordinator();

export function trackEvent(
  eventName: "inquiry_copied_or_sent" | "voice_reel_played" | "release_played" | "outbound_streaming"
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("yashwi:analytics", { detail: { eventName } }));
}
