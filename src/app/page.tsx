import Link from "next/link";
import { CONTENTS_INDEX, SITE } from "@/data/portfolio";
import { RoleTracklist } from "@/components/RoleTracklist";
import { FeaturedReleaseBlock } from "@/components/FeaturedReleaseBlock";

export default function IndexPage() {
  return (
    <div>
      {/* Above-the-fold Hero */}
      <section style={{ paddingBlock: "clamp(24px, 5vw, 56px)" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            HOME {SITE.handle}
          </span>
          <span className="font-mono" style={{ color: "var(--accent-signal)" }}>
            {SITE.availability}
          </span>
        </div>

        <h1
          className="font-serif"
          style={{
            fontSize: "clamp(3.25rem, 11vw, 9.5rem)",
            lineHeight: 0.94,
            margin: "0 0 20px",
          }}
        >
          {SITE.name}
        </h1>

        <p className="measure" style={{ fontSize: "clamp(1.05rem, 2vw, 1.25rem)", margin: "0 0 28px" }}>
          {SITE.positioning}
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/music" className="btn-primary">
            Hear
          </Link>
          <Link href="/design" className="btn-secondary">
            See
          </Link>
          <Link href="/about#booking" className="btn-secondary">
            Book
          </Link>
        </div>
      </section>

      {/* Bio as A/B Tracklist */}
      <section className="hairline-top" style={{ paddingBlock: 48 }}>
        <div style={{ marginBottom: 20 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            LINER NOTES / ROLES
          </span>
          <h2 className="font-serif" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", margin: "6px 0 0" }}>
            Tracklist
          </h2>
        </div>
        <RoleTracklist />
      </section>

      {/* Editorial Table of Contents */}
      <section className="hairline-top" style={{ paddingBlock: 48 }}>
        <div style={{ marginBottom: 16 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            CONTENTS
          </span>
        </div>

        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
          {CONTENTS_INDEX.map((row) => (
            <li key={row.href} className="hairline-box" style={{ paddingInline: 20 }}>
              <Link
                href={row.href}
                className="link-signal"
                style={{
                  display: "grid",
                  gridTemplateColumns: "44px minmax(0, 1fr) auto",
                  alignItems: "center",
                  gap: 16,
                  paddingBlock: 20,
                  textDecoration: "none",
                }}
              >
                <span className="font-mono" style={{ color: "var(--accent-signal)" }}>
                  {row.number}
                </span>
                <div>
                  <div className="font-serif" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", lineHeight: 1.1 }}>
                    {row.title}
                  </div>
                  <div className="font-mono" style={{ color: "var(--text-secondary)", marginTop: 4 }}>
                    {row.descriptor}
                  </div>
                </div>
                <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
                  OPEN
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured Release */}
      <section className="hairline-top" style={{ paddingTop: 48 }}>
        <FeaturedReleaseBlock />
      </section>
    </div>
  );
}
