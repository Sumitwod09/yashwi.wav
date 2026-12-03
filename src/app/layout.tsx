import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/data/portfolio";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AudioDock } from "@/components/AudioDock";
import { WelcomeSongPopup } from "@/components/WelcomeSongPopup";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name} (${SITE.handle})`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    title: SITE.title,
    description: SITE.description,
    siteName: `${SITE.name} (${SITE.handle})`,
    images: [{ url: "/covers/still-so-far.svg", width: 800, height: 800, alt: SITE.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    alternateName: SITE.handle,
    url: `https://${SITE.domain}`,
    jobTitle: "Designer, Singer, Voice Actor",
    sameAs: [SITE.social.instagram, SITE.social.spotify],
  };

  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="grain-layer" aria-hidden="true" />
        <Nav />
        <main id="main-content" className="container" style={{ paddingTop: 40 }}>
          {children}
        </main>
        <Footer />
        <AudioDock />
        <WelcomeSongPopup />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
