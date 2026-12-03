import type { Metadata } from "next";
import { InstagramEmbedCard, InstagramWork } from "@/components/InstagramEmbedCard";

export const metadata: Metadata = {
  title: "Design",
  description:
    "Design posts and reels by Yashwi Jain (@yashwi.wav) and Dishant Kamble (@thedizlaw).",
};

const DESIGN_POSTS: InstagramWork[] = [
  {
    id: "dizlaw-post-1",
    title: "Dizlaw / Artwork I",
    credit: "@thedizlaw",
    kind: "Post",
    permalink: "https://www.instagram.com/p/DRpCi8qig3i/",
  },
  {
    id: "dizlaw-reel-1",
    title: "Dizlaw / Motion Reel",
    credit: "@thedizlaw",
    kind: "Reel",
    permalink: "https://www.instagram.com/reel/DLmpQP5hcVK/",
  },
  {
    id: "dizlaw-post-2",
    title: "Dizlaw / Artwork II",
    credit: "@thedizlaw",
    kind: "Post",
    permalink: "https://www.instagram.com/p/DQG6UqsgaHg/",
  },
  {
    id: "yashwi-post-1",
    title: "yashwi / Artwork",
    credit: "@yashwi.wav",
    kind: "Post",
    permalink: "https://www.instagram.com/p/DP3sFWhAYgk/",
  },
];

export default function DesignPage() {
  return (
    <div>
      <section style={{ paddingBottom: 32 }}>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
          DESIGN
        </div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "0 0 12px" }}>
          Selected Design Work
        </h1>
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
