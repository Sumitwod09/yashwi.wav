import type { Metadata } from "next";
import { TAPE_LOG } from "@/data/portfolio";
import { MusicSpotlight } from "@/components/MusicSpotlight";
import { LyricCard } from "@/components/LyricCard";

export const metadata: Metadata = {
  title: "03 / Music",
  description:
    "still so far debut release, lyric notebook card, and studio tape log by Yashwi Jain.",
};

export default function MusicPage() {
  return (
    <div>
      <section style={{ paddingBottom: 32 }}>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
          03 / MUSIC
        </div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "0 0 12px" }}>
          Releases, Lyrics, and Tape Log
        </h1>
        <p className="measure" style={{ color: "var(--text-secondary)", margin: 0 }}>
          Spotify loads only on click so the page stays fast and cookieless until you press play.
        </p>
      </section>

      <section style={{ marginBottom: 48 }}>
        <MusicSpotlight />
      </section>

      <section style={{ marginBottom: 48 }}>
        <LyricCard />
      </section>

      <section className="hairline-top" style={{ paddingTop: 36 }}>
        <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 12 }}>
          TAPE LOG / DEMOS & LOOPS
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              minWidth: 540,
            }}
          >
            <thead>
              <tr className="hairline-bottom">
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  TITLE
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  BPM
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  KEY
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  COLLABORATORS
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  MOOD
                </th>
              </tr>
            </thead>
            <tbody>
              {TAPE_LOG.map((entry) => (
                <tr key={entry.title} className="hairline-bottom">
                  <th scope="row" className="font-serif" style={{ padding: "14px 10px", fontSize: 20, fontWeight: 400 }}>
                    {entry.title}
                  </th>
                  <td className="font-mono" style={{ padding: "14px 10px" }}>
                    {entry.bpm}
                  </td>
                  <td className="font-mono" style={{ padding: "14px 10px" }}>
                    {entry.key}
                  </td>
                  <td style={{ padding: "14px 10px" }}>{entry.collaborators}</td>
                  <td style={{ padding: "14px 10px", color: "var(--text-secondary)" }}>{entry.mood}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
