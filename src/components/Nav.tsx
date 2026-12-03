"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS, SITE } from "@/data/portfolio";

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="hairline-bottom no-print"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 45,
        backgroundColor: "rgba(11, 11, 13, 0.94)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        className="container"
        style={{
          minHeight: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          paddingBlock: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Link
            href="/"
            className="font-mono link-signal"
            style={{ textDecoration: "none", color: "var(--text-primary)" }}
          >
            {SITE.handle}
          </Link>
          <span
            className="font-mono nav-availability"
            style={{
              color: "var(--accent-signal)",
              borderLeft: "1px solid var(--border-hairline)",
              paddingLeft: 14,
            }}
          >
            {SITE.availability}
          </span>
        </div>

        {/* Desktop links */}
        <nav aria-label="Primary" className="nav-desktop">
          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono"
                    aria-current={active ? "page" : undefined}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: 44,
                      textDecoration: active ? "underline" : "none",
                      textUnderlineOffset: "6px",
                      textDecorationColor: "var(--accent-signal)",
                      color: active ? "var(--accent-signal)" : "var(--text-primary)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/about#booking" className="btn-primary" style={{ minHeight: 38, padding: "6px 14px" }}>
                BOOK
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile menu button */}
        <div className="nav-mobile-controls" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Link href="/about#booking" className="btn-primary" style={{ minHeight: 44, padding: "6px 12px" }}>
            BOOK
          </Link>
          <button
            type="button"
            className="btn-secondary"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile primary"
          className="container hairline-top nav-mobile-drawer"
          style={{ paddingBlock: 12 }}
        >
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: 4,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono"
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      minHeight: 44,
                      textDecoration: "none",
                      color: active ? "var(--accent-signal)" : "var(--text-primary)",
                    }}
                  >
                    {item.code} / {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

    </header>
  );
}
