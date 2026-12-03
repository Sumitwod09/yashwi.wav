import type { Metadata } from "next";
import { VoiceStudio } from "@/components/VoiceStudio";

export const metadata: Metadata = {
  title: "04 / Voice",
  description:
    "54-second voiceover reel, commercial and character samples, transcripts, and British RP mode by Yashwi Jain.",
};

export default function VoicePage() {
  return (
    <div>
      <section style={{ paddingBottom: 28 }}>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
          04 / VOICE
        </div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "0 0 12px" }}>
          Voice Reel and Reads
        </h1>
        <p className="measure" style={{ color: "var(--text-secondary)", margin: 0 }}>
          Short web previews only. Clean 48 kHz / 24 bit WAV files delivered on booking. No training or voice cloning without written consent.
        </p>
      </section>

      <VoiceStudio />
    </div>
  );
}
