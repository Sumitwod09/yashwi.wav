import type { Metadata } from "next";
import {
  ABOUT_BIO,
  COMMISSION_STEPS,
  CREDITS_DIRECTORY,
  SITE,
} from "@/data/portfolio";
import { BiltyBuilder } from "@/components/BiltyBuilder";

export const metadata: Metadata = {
  title: "05 / About & Booking",
  description:
    "Bio, verified credits directory, commission process, and bilty inquiry builder for Yashwi Jain (@yashwi.wav).",
};

export default function AboutPage() {
  return (
    <div>
      <section style={{ paddingBottom: 32 }}>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 8 }}>
          05 / ABOUT & BOOKING
        </div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "0 0 16px" }}>
          {SITE.name} ({SITE.handle})
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "var(--gutter)",
          }}
        >
          {ABOUT_BIO.map((para) => (
            <p key={para} className="measure" style={{ margin: 0 }}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Commission process & availability */}
      <section className="hairline-top" style={{ paddingBlock: 36 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            HOW A COMMISSION WORKS
          </span>
          <span className="font-mono" style={{ color: "var(--accent-signal)" }}>
            {SITE.availability}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {COMMISSION_STEPS.map((item) => (
            <div key={item.step} className="hairline-box" style={{ padding: 18 }}>
              <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 6 }}>
                STEP {item.step}
              </div>
              <h2 className="font-serif" style={{ fontSize: 24, margin: "0 0 8px" }}>
                {item.title}
              </h2>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 15 }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Credits directory */}
      <section className="hairline-top" style={{ paddingBlock: 36 }}>
        <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 12 }}>
          CREDITS DIRECTORY
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", minWidth: 480 }}>
            <thead>
              <tr className="hairline-bottom">
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  COLLABORATOR
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  ROLE
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  PROJECT
                </th>
                <th scope="col" className="font-mono" style={{ padding: "12px 10px", color: "var(--text-secondary)" }}>
                  LINK
                </th>
              </tr>
            </thead>
            <tbody>
              {CREDITS_DIRECTORY.map((row) => (
                <tr key={row.collaborator} className="hairline-bottom">
                  <th scope="row" className="font-serif" style={{ padding: "14px 10px", fontSize: 20, fontWeight: 400 }}>
                    {row.collaborator}
                  </th>
                  <td style={{ padding: "14px 10px" }}>{row.role}</td>
                  <td style={{ padding: "14px 10px", color: "var(--text-secondary)" }}>{row.project}</td>
                  <td style={{ padding: "14px 10px" }}>
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono link-signal"
                    >
                      VERIFY
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bilty Booking Builder */}
      <section id="booking" className="hairline-top no-print" style={{ paddingTop: 36 }}>
        <BiltyBuilder />
      </section>

      {/* Privacy & Security note */}
      <section className="hairline-top" style={{ marginTop: 48, paddingTop: 24 }}>
        <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 8 }}>
          PRIVACY & MEDIA RIGHTS
        </div>
        <p className="measure" style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
          This site sets no cookies and runs no analytics trackers before user action. Spotify embeds load only after you tap play. Audio samples may not be scraped, cloned, or used for synthetic voice training without written permission.
        </p>
      </section>
    </div>
  );
}
