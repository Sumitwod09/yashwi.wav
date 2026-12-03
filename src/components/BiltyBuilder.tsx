"use client";

import { useState } from "react";
import { BILTY_TAGS, SITE } from "@/data/portfolio";
import { trackEvent } from "./AudioEngine";

type TagType = (typeof BILTY_TAGS)[number];

export function BiltyBuilder() {
  const [selectedTag, setSelectedTag] = useState<TagType>(BILTY_TAGS[0]);

  // Shared / per-form fields
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("Open to discuss");
  const [refs, setRefs] = useState("");
  const [notes, setNotes] = useState("");

  // Design-specific
  const [projectTitle, setProjectTitle] = useState("");
  const [deliverables, setDeliverables] = useState("Single cover (3000 px)");

  // Vocal-specific
  const [bpmKey, setBpmKey] = useState("");
  const [demoLink, setDemoLink] = useState("");

  // Voiceover-specific
  const [accentLang, setAccentLang] = useState("Indian English");
  const [usageType, setUsageType] = useState("Web / Social");
  const [wordCount, setWordCount] = useState("");

  function buildBody(): string {
    const lines: string[] = [`Type: ${selectedTag}`, `From: ${name.trim() || "-"}`];

    if (selectedTag === "Cover art / visual identity") {
      lines.push(
        `Project: ${projectTitle.trim() || "-"}`,
        `Deliverables: ${deliverables}`,
        `Deadline: ${deadline.trim() || "-"}`,
        `Budget: ${budget}`,
        `References: ${refs.trim() || "-"}`,
        `Notes: ${notes.trim() || "-"}`
      );
    } else if (selectedTag === "Vocal feature") {
      lines.push(
        `BPM / Key: ${bpmKey.trim() || "-"}`,
        `Demo / Stems: ${demoLink.trim() || "-"}`,
        `Target Release: ${deadline.trim() || "-"}`,
        `Budget: ${budget}`,
        `Direction: ${notes.trim() || "-"}`
      );
    } else if (selectedTag === "Voiceover / accent gig") {
      lines.push(
        `Accent / Language: ${accentLang}`,
        `Usage: ${usageType}`,
        `Length / Word Count: ${wordCount.trim() || "-"}`,
        `Deadline: ${deadline.trim() || "-"}`,
        `Budget: ${budget}`,
        `Script / Notes: ${notes.trim() || "-"}`
      );
    } else {
      lines.push(`City: ${city.trim() || "-"}`, `Message: ${notes.trim() || "-"}`);
    }

    return lines.join("\n");
  }

  function handleSendEmail(e: React.FormEvent) {
    e.preventDefault();
    trackEvent("inquiry_copied_or_sent");
    const address = `${SITE.contactUser}@${SITE.contactDomain}`;
    const subject = encodeURIComponent(`${selectedTag} — ${name.trim() || "Inquiry"}`);
    const body = encodeURIComponent(buildBody().slice(0, 1400));
    window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    minHeight: 44,
    padding: "10px 14px",
    borderRadius: 12,
    backgroundColor: "var(--bg-canvas)",
    color: "var(--text-primary)",
    border: "none",
    fontFamily: "var(--font-sans)",
    fontSize: 15,
  };

  return (
    <form
      onSubmit={handleSendEmail}
      className="hairline-box"
      style={{
        padding: "clamp(18px, 3vw, 32px)",
        backgroundColor: "var(--bg-elevated)",
      }}
    >
      <div style={{ marginBottom: 20 }}>
        <div className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 4 }}>
          BOOKING
        </div>
        <h2 className="font-serif" style={{ fontSize: 30, margin: 0 }}>
          Send a Brief
        </h2>
      </div>

      {/* Category chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
        {BILTY_TAGS.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedTag(tag)}
              className={active ? "btn-primary" : "btn-secondary"}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Tailored form fields per chip */}
      {selectedTag === "Cover art / visual identity" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Name or Label</span>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav / Label" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Release Title</span>
            <input type="text" value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} placeholder="Single / EP name" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Deliverables</span>
            <select value={deliverables} onChange={(e) => setDeliverables(e.target.value)} style={inputStyle}>
              <option value="Single cover (3000 px)">Single cover (3000 px)</option>
              <option value="EP / Album package">EP / Album package</option>
              <option value="Visual identity + merch">Visual identity + merch</option>
            </select>
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Deadline</span>
            <input type="text" value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="e.g. Dec 20" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Budget (₹)</span>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Open to discuss (or enter ₹ amount)"
              style={inputStyle}
            />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Moodboard / Links</span>
            <input type="text" value={refs} onChange={(e) => setRefs(e.target.value)} placeholder="Drive / Pinterest / Spotify" style={inputStyle} />
          </label>
        </div>
      )}

      {selectedTag === "Vocal feature" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Artist / Producer</span>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name or handle" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>BPM & Key</span>
            <input type="text" value={bpmKey} onChange={(e) => setBpmKey(e.target.value)} placeholder="e.g. 92 BPM / F#m" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Demo / Stems Link</span>
            <input type="text" value={demoLink} onChange={(e) => setDemoLink(e.target.value)} placeholder="Private SoundCloud / Drive" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Target Release</span>
            <input type="text" value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="e.g. January" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Fee / Budget (₹)</span>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Open to discuss (or enter ₹ amount)"
              style={inputStyle}
            />
          </label>
        </div>
      )}

      {selectedTag === "Voiceover / accent gig" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Brand / Agency</span>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name or studio" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Accent / Language</span>
            <select value={accentLang} onChange={(e) => setAccentLang(e.target.value)} style={inputStyle}>
              <option value="Indian English">Indian English</option>
              <option value="British RP">British RP</option>
              <option value="Neutral English">Neutral English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Usage</span>
            <select value={usageType} onChange={(e) => setUsageType(e.target.value)} style={inputStyle}>
              <option value="Web / Social">Web / Social</option>
              <option value="Commercial / Broadcast">Commercial / Broadcast</option>
              <option value="Character / Narration">Character / Narration</option>
            </select>
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Word Count / Duration</span>
            <input type="text" value={wordCount} onChange={(e) => setWordCount(e.target.value)} placeholder="e.g. 120 words / 45s" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Deadline</span>
            <input type="text" value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="e.g. 48 hours" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Budget (₹)</span>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Open to discuss (or enter ₹ amount)"
              style={inputStyle}
            />
          </label>
        </div>
      )}

      {selectedTag === "Just saying hi" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>Your Name</span>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name or handle" style={inputStyle} />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="font-mono" style={{ color: "var(--text-secondary)" }}>City</span>
            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Mumbai / Pune / Anywhere" style={inputStyle} />
          </label>
        </div>
      )}

      <label style={{ display: "grid", gap: 6, marginBottom: 20 }}>
        <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
          {selectedTag === "Just saying hi" ? "Message" : "Notes / Script"}
        </span>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Keep it brief..."
          style={{ ...inputStyle, minHeight: 88, resize: "vertical" }}
        />
      </label>

      <button type="submit" className="btn-primary">
        Send Email
      </button>
    </form>
  );
}
