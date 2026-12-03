import type { Metadata } from "next";
import { InstagramEmbedCard, InstagramWork } from "@/components/InstagramEmbedCard";

export const metadata: Metadata = {
  title: "02 / Design",
  description:
    "Design posts and reels by Yashwi Jain (@yashwi.wav) and Dishant Kamble (@thedizlaw).",
};

const DESIGN_POSTS: InstagramWork[] = [
  {
    id: "dizlaw-post-1",
    title: "Dizlaw (@thedizlaw) / Artwork I",
    credit: "@thedizlaw",
    kind: "Post",
    permalink: "https://www.instagram.com/p/DRpCi8qig3i/",
    captionNote: "Shared by Dizlaw - Dishant Kamble (@thedizlaw).",
  },
  {
    id: "dizlaw-reel-1",
    title: "Dizlaw (@thedizlaw) / Motion Reel",
    credit: "@thedizlaw",
    kind: "Reel",
    permalink: "https://www.instagram.com/reel/DLmpQP5hcVK/",
    captionNote: "Reel shared by Dizlaw - Dishant Kamble (@thedizlaw).",
  },
  {
    id: "dizlaw-post-2",
    title: "Dizlaw (@thedizlaw) / Artwork II",
    credit: "@thedizlaw",
    kind: "Post",
    permalink: "https://www.instagram.com/p/DQG6UqsgaHg/",
    captionNote: "Shared by Dizlaw - Dishant Kamble (@thedizlaw).",
  },
  {
    id: "yashwi-post-1",
    title: "yashwi (@yashwi.wav) / Artwork",
    credit: "@yashwi.wav",
    kind: "Post",
    permalink: "https://www.instagram.com/p/DP3sFWhAYgk/",
    captionNote: "Shared by yashwi (@yashwi.wav).",
  },
];

export default function DesignPage() {
  return (
    <div>
      <section style={{ paddingBottom: 32 }}>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
          02 / DESIGN
        </div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "0 0 12px" }}>
          Selected Design Work
        </h1>
        <p className="measure" style={{ color: "var(--text-secondary)", margin: 0 }}>
          Published Instagram posts and reels. Embeds load on click to keep page speed fast.
        </p>
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "var(--gutter)",
          alignItems: "start",
        }}
      >
        {DESIGN_POSTS.map((work) => (
          <InstagramEmbedCard key={work.id} work={work} />
        ))}
      </div>
    </div>
  );
}
