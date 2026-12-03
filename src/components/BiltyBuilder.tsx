"use client";

import { useMemo, useState } from "react";
import { BILTY_TAGS, BUDGET_BUCKETS, SITE } from "@/data/portfolio";
import { trackEvent } from "./AudioEngine";

export function BiltyBuilder() {
  const [selectedTag, setSelectedTag] = useState<string>(BILTY_TAGS[0]);
  const [fromName, setFromName] = useState("");
  const [fromCity, setFromCity] = useState("");
  const [scope, setScope] = useState("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState<string>(BUDGET_BUCKETS[3]);
  const [refs, setRefs] = useState("");
  const [source, setSource] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showFallback, setShowFallback] = useState(false);

  const filledCount = [fromName, fromCity, scope, deadline].filter((v) => v.trim().length > 0).length;
  const distanceKm = 148 + filledCount * 32;

  const briefText = useMemo(() => {
    return [
      "CONSIGNMENT SLIP (BILTY) / YASHWI JAIN (@yashwi.wav)",
      `CONSIGNMENT: ${selectedTag}`,
      `FROM: ${fromName.trim() || "[Your name or label]"} (${fromCity.trim() || "[City]"})`,
      "TO: Yashwi Jain, Mumbai / Pune",
      `WEIGHT / SCOPE: ${scope.trim() || "[Project details]"}`,
      `DELIVERY DATE: ${deadline.trim() || "[Target timeline]"}`,
      `BUDGET RANGE: ${budget}`,
      `REFERENCE LINKS: ${refs.trim() || "None"}`,
      `FOUND VIA: ${source.trim() || "Direct"}`,
    ].join("\n");
  }, [selectedTag, fromName, fromCity, scope, deadline, budget, refs, source]);

  async function handleCopyBrief() {
    trackEvent("inquiry_copied_or_sent");
    try {
      await navigator.clipboard.writeText(briefText);
      setStatusMessage("Brief copied to clipboard. Paste into DM or email.");
      setShowFallback(false);
    } catch {
      setShowFallback(true);
      setStatusMessage("Clipboard blocked in this browser. Copy manually from the box below.");
    }
  }

  function handleEmailBrief() {
    trackEvent("inquiry_copied_or_sent");
    const address = `${SITE.contactUser}@${SITE.contactDomain}`;
    const subject = encodeURIComponent(`[Bilty] ${selectedTag} - ${fromName.trim() || "Inquiry"}`);
    const body = encodeURIComponent(briefText);
    const mailtoUrl = `mailto:${address}?subject=${subject}&body=${body}`;

    if (mailtoUrl.length > 1600) {
      setShowFallback(true);
      setStatusMessage("Brief is too long for a mailto link. Copied below for manual paste.");
      navigator.clipboard?.writeText(briefText).catch(() => {});
      return;
    }

    window.location.href = mailtoUrl;
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    minHeight: 44,
    padding: "10px 12px",
    backgroundColor: "var(--bg-canvas)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-control)",
    fontFamily: "var(--font-sans)",
    fontSize: 15,
  };

  return (
    <div
      className="hairline-box"
      style={{
        padding: "clamp(18px, 3vw, 32px)",
        borderStyle: "dashed",
        borderColor: "var(--border-control)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          paddingBottom: 16,
          marginBottom: 20,
          borderBottom: "1px solid var(--border-hairline)",
        }}
      >
        <div>
          <div className="font-mono" style={{ color: "var(--accent-signal)" }}>
            CONSIGNMENT SLIP / BILTY
          </div>
          <h2 className="font-serif" style={{ fontSize: 30, margin: "4px 0 0" }}>
            Book a Slot or Send a Brief
          </h2>
        </div>

        <div
          className="font-mono"
          style={{
            padding: "8px 12px",
            border: "1px solid var(--border-hairline)",
            backgroundColor: "var(--bg-canvas)",
            color: "var(--accent-signal)",
          }}
        >
          ROUTE METER: {distanceKm} KM / NO QUOTE
        </div>
      </div>

      {/* Consignment tags */}
      <div style={{ marginBottom: 20 }}>
        <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 8 }}>
          01 / CONSIGNMENT TYPE
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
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
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <label style={{ display: "grid", gap: 6 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            02 / FROM (NAME OR LABEL)
          </span>
          <input
            type="text"
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            placeholder="Aarav / Indie Label"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            03 / ORIGIN CITY
          </span>
          <input
            type="text"
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
            placeholder="Mumbai / Bengaluru / London"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            04 / DELIVERY DATE (TIMELINE)
          </span>
          <input
            type="text"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="e.g. Dec 18 / 2 weeks"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            05 / BUDGET RANGE (OPTIONAL)
          </span>
          <select value={budget} onChange={(e) => setBudget(e.target.value)} style={inputStyle}>
            {BUDGET_BUCKETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label style={{ display: "grid", gap: 6, marginBottom: 16 }}>
        <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
          06 / WEIGHT (PROJECT SCOPE & DELIVERABLES)
        </span>
        <textarea
          rows={3}
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          placeholder="Single cover art + 64 px check, or 30s commercial voiceover in neutral English..."
          style={{ ...inputStyle, minHeight: 88, resize: "vertical" }}
        />
      </label>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <label style={{ display: "grid", gap: 6 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            07 / REFERENCE LINKS
          </span>
          <input
            type="text"
            value={refs}
            onChange={(e) => setRefs(e.target.value)}
            placeholder="Spotify / Drive / moodboard URL"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "grid", gap: 6 }}>
          <span className="font-mono" style={{ color: "var(--text-secondary)" }}>
            08 / HOW DID YOU FIND ME
          </span>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Instagram / Spotify / referral"
            style={inputStyle}
          />
        </label>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className="btn-primary" onClick={handleCopyBrief}>
          Copy Brief
        </button>
        <button type="button" className="btn-secondary" onClick={handleEmailBrief}>
          Open in Email Client
        </button>
      </div>

      {statusMessage && (
        <p role="status" className="font-mono" style={{ color: "var(--accent-signal)", marginTop: 14 }}>
          {statusMessage}
        </p>
      )}

      {showFallback && (
        <div style={{ marginTop: 12 }}>
          <label className="font-mono" style={{ display: "block", marginBottom: 6, color: "var(--text-secondary)" }}>
            MANUAL COPY FALLBACK
          </label>
          <textarea
            readOnly
            rows={7}
            value={briefText}
            onFocus={(e) => e.currentTarget.select()}
            style={{ ...inputStyle, fontFamily: "var(--font-mono)", fontSize: 12 }}
          />
        </div>
      )}
    </div>
  );
}
