import Link from "next/link";
import { NAV_ITEMS } from "@/data/portfolio";

export default function NotFound() {
  return (
    <section style={{ paddingBlock: 64, maxWidth: 680 }}>
      <p className="font-mono" style={{ color: "var(--accent-signal)", marginBottom: 12 }}>
        404 / TRACK NOT FOUND
      </p>
      <h1 className="font-serif" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "0 0 16px" }}>
        This sleeve is empty.
      </h1>
      <p className="font-serif" style={{ fontStyle: "italic", color: "var(--text-secondary)", fontSize: 20, marginBottom: 32 }}>
        Try one of the five pressed sides below.
      </p>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
        {NAV_ITEMS.map((item) => (
          <li key={item.href} className="hairline-box" style={{ paddingInline: 18 }}>
            <Link
              href={item.href}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                minHeight: 48,
                textDecoration: "none",
                color: "var(--text-primary)",
              }}
            >
              <span className="font-mono">{item.code}</span>
              <span className="font-serif" style={{ fontSize: 22 }}>
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
