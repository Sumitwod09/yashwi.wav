# yashvi.md
## Yashwi Jain (@yashwi.wav) Portfolio: Review and Revised Spec v3

Scope: full v3 rewrite of the PRD, TRD, Design Guidelines, Security Review, and Pre-Launch Checklist for Yashwi Jain's portfolio. Replaces the dark "Nocturnal Studio Diary" direction with **"Daytime Mixtape Zine"**: cheerful, playful, bright, flat. No code, except the folder tree. Where a decision needs Yashwi's input, it is listed in section 11.

---

## Changelog v2 to v3

- **Visual direction**: Replaced "Nocturnal Studio Diary" (`#0B0B0D` dark canvas) with **"Daytime Mixtape Zine"** (`#FFF6D6` paper, `#16131F` ink, `#2B4DFF` cobalt, `#FF5A3C` tomato, `#7DE0B8` mint, `#C9B6FF` lilac, `#FFD23F` sun). Enforced `color-scheme: light only` in meta and CSS so forced dark modes do not invert the site.
- **Typography**: Switched from Instrument Serif / Inter / JetBrains Mono to **Fraunces** (soft, slightly wonky display), **DM Sans** (16 px / 1.65 body), and **DM Mono** (12 px minimum uppercase labels). Variable axes limited; total woff2 font budget set to **90 KB**.
- **Shape & surface**: Replaced 1 px dark hairlines and `#17171C` elevation with 2 px ink borders (`#16131F`), 14 to 20 px card radii, full-pill stickers, and solid accent-colored offset blocks. Zero blur shadows, zero gradients, zero film grain.
- **Motion**: Added sticker hover wobble (up to 2 degrees), overshoot easing `cubic-bezier(0.34, 1.56, 0.64, 1)` for pops, 2 px button press-down, a CSS-only role marquee (pauses on hover and under `prefers-reduced-motion`), and a burst of at most 12 CSS shapes on "Copy Brief".
- **Components & pages**:
  - Sleeve gallery rewritten as a **daylight record-shop crate** with flat candy-colored vinyl fills.
  - Thumbnail Test labels styled as **stickers** (`3000 PX`, `300 PX`, `64 PX`).
  - Swatch click sets a scoped container accent with a **build-time-selected** ink or paper text pair passing 4.5:1.
  - Inspect Grid becomes a **Layout Sheet** with cobalt construction lines and margin notes.
  - Music "B-side" flips to a **cobalt color block with paper text** for quieter songs; lyric card stays on paper with handwriting scan.
  - Voice clips become **ticket stubs** (notches via pseudo-elements); mode toggle switches accent pairs and strings (`Mumbai Indie` = `sun`/`tomato`, `Posh British` = `lilac`/`cobalt`).
  - Bilty slip becomes **butter carbon-copy paper** with perforated edge, **odometer-style distance meter**, and a **"RECEIVED" stamp** on copy.
  - 404 reads **"Wrong side of the record."**
- **Decoration & performance**: Dropped the grain layer entirely. Added at most 8 hand-drawn SVG doodles (1 KB each, 12 KB total). Updated OG images to the bright palette. Confirmed CSP and host headers remain unaffected.

## Assumptions

- Yashwi's music and voice work can coexist with a bright, daytime editorial wrapper as long as individual cover art is shown unmodified.
- All v2 strategic, audio-engine, static-export, hosting, and security decisions remain locked unless explicitly modified for the bright palette or removed grain layer.
- Placeholder SVG doodles and handwriting scans will be replaced with Yashwi's actual pen-and-ink scans before production deploy.

---

## 0. How to read this

### Confidence tags

| Tag | Meaning |
| --- | --- |
| **[CERTAIN]** | Documented behavior, arithmetic, or something that can be reproduced in a browser in a minute |
| **[LIKELY]** | Strong evidence, but verify in your own build or environment |
| **[INFERENCE]** | Reasoned from patterns and experience, not measured here |
| **[GUESS]** | Filling a gap with no evidence. Treat as a prompt to test, not a fact |

Confidence mix: most findings are CERTAIN or LIKELY. INFERENCE items are marked inline. GUESS is used rarely and is called out each time.

### The ten things that anchor v3

1. **Pick one job for the site.** Primary conversion is a qualified inquiry brief; rank the four audiences and put the primary asset first on every page. [INFERENCE]
2. **Fix the audio bug.** Collapsing or hiding the Spotify iframe does not pause playback. Use the Spotify iFrame API inside a singleton `AudioEngine`. [CERTAIN]
3. **Put Spotify behind a click.** Load the iframe only on first play. Zero third-party requests or cookies before user action. [CERTAIN on mechanism, LIKELY on size of gain]
4. **Honest JS budget.** Next.js App Router has a floor near 100 KB gzipped. Measure the empty scaffold first (shared budget under 130 KB, per-page under 25 KB). [LIKELY]
5. **Ship as a static export with no server runtime.** Zero server routes, zero middleware, zero image optimizer endpoint, eliminating server-side framework RCE exposure. [LIKELY, see section 6]
6. **Enforce bright-palette contrast strictly.** Tomato (`#FF5A3C`) is 2.86:1 on paper (`#FFF6D6`) and fails both text and UI thresholds. Use tomato only as a fill with ink text (`5.91:1`) and 2 px ink borders. [CERTAIN, arithmetic in Appendix A]
7. **One governing metaphor: daytime record-shop crate.** Candy-colored flat vinyl, A/B-side tracklist with accent chips, sticker labels, and ticket stubs. Drop film grain, blurs, gradients, and ambient glow.
8. **Lock light mode only.** Set `color-scheme: light only` in CSS and `<meta name="color-scheme" content="light only">` so forced dark modes do not invert paper and ink. [CERTAIN]
9. **Design for the Instagram in-app browser first.** Bio-link traffic hits clipboard, autoplay, and viewport-height quirks there. [LIKELY]
10. **Verify every fact and rights claim before launch.** Unreleased audio, co-written lyrics, and label artwork are public on deploy. [INFERENCE]

---

## 1. Strategy review

### 1.1 What each visitor needs in 30 seconds

| Visitor | What they actually do | What they need in 30 seconds |
| --- | --- | --- |
| Label or creative director | Looks at cover art, checks credits, looks for a way to contact | 3 unmodified covers at full size, who they were for, a contact path |
| Producer or fellow artist | Presses play, judges the voice | One track that starts instantly, a link to the full release |
| Casting director or brand | Wants a reel, range, turnaround | One 45 to 60 second reel above the fold, file formats, languages |
| Listener or press | Wants the release | Spotify, Apple Music, a short bio, a bright link preview |

[INFERENCE] Playfulness (stickers, crate, odometer, mode toggle) is memorable, but never sits ahead of the primary asset for that visitor.

### 1.2 Rank the audiences and the conversion

Recommended ranking, to confirm with Yashwi:

1. Design commissions (most repeatable income, easiest to evidence on a static site)
2. Vocal and songwriting features
3. Voiceover
4. Listeners and press

Primary conversion: **a completed inquiry brief** (copied or emailed). Secondary: **play of the featured release**, **voice reel play**, **outbound Spotify click**. These remain the only four analytics events (section 4.8).

### 1.3 Content inventory rule

| Page | Minimum content to justify its own page | If under the minimum |
| --- | --- | --- |
| Design | 3 cover projects plus 2 process items | Merge into a single Work page |
| Music | 1 release plus 2 demos or loops | Merge into Work as a tab |
| Voice | 3 clips of 15 to 45 seconds plus 1 reel | Merge into Work as a tab |
| About and Booking | Bio, credits, bilty builder | Always its own page |
| Index | Hero, marquee, role tracklist, contents | Always its own page |

### 1.4 The missing "no photography" answer

Keep the site human without portraits of Yashwi:

- Scans of her actual lyric notebook and pen annotations (used in the lyric card and zine margins)
- Rejected cover directions and type tests in the Design crate
- A 54-second voice reel as the "face" of the Voice page
- Hand-drawn SVG doodles (at most 8, 12 KB total)

### 1.5 Facts to verify before they ship

- The 10-minute vocal and guitar improv origin of "still so far"
- Sand Jar and `@plslilhelp` credit wording
- Azadi Records roster and exact credit lines for `@thedizlaw`
- Spotify album ID `1XZ3gLRasxUKi3GJYPvUQ2` loads, plays, and is the intended release (test in a private window)
- All flavor details ("3 AM voice notes", "Bandra signal", "ACE mini-truck") confirmed or rewritten in Yashwi's own phrasing

---

## 2. Issue register (ranked)

| ID | Area | Issue | Severity | Confidence |
| --- | --- | --- | --- | --- |
| A-01 | Audio | Hiding or collapsing the Spotify iframe does not pause it | High | CERTAIN |
| A-02 | Audio | Logged-out visitors get a 30 second preview, not the full track | High (expectation) | LIKELY, test in private window |
| A-03 | Audio | `allow="autoplay"` does not enable autoplay; browsers need a user gesture | Medium | CERTAIN |
| A-04 | Audio | Persistent dock + bottom nav on mobile can eat roughly 30% of the viewport | High | LIKELY |
| P-01 | Speed | 85 KB gzipped JS target is below Next.js App Router baseline | High | LIKELY |
| P-02 | Speed | Eager third-party iframe in the global layout loads on every route | High | CERTAIN |
| P-03 | Speed | Unbounded SVG doodles, Fraunces variable axes, or JS-driven marquee/confetti hurt mobile INP and LCP | Medium | LIKELY |
| P-04 | Speed | Un-subsetted variable fonts can exceed the 90 KB woff2 budget | Medium | LIKELY |
| P-05 | Speed | `preload` on many audio clips multiplies requests and data use | Medium | CERTAIN |
| P-06 | Speed | Lighthouse 95+ is a lab score; real-user INP must stay under 200 ms | Medium | CERTAIN |
| D-01 | Design | `#FF5A3C` (tomato) is 2.86:1 on `#FFF6D6` (paper); fails both 4.5:1 text and 3:1 UI | High | CERTAIN |
| D-02 | Design | Forced dark mode in Android/Chrome browsers can invert `#FFF6D6` paper unless `color-scheme: light only` is set | High | LIKELY |
| D-03 | Design | Hover-only crate/vinyl reveal is unusable by keyboard and touch | High | CERTAIN |
| D-04 | Design | Nav labels do not match routes (`VISUALS` vs `/design`, `SOUND` vs `/music`) | Low | CERTAIN |
| D-05 | Design | Equal three-card rows and icon grids clash with zine editorial hierarchy | Medium | INFERENCE |
| D-06 | Design | Sticker wobble, confetti burst, and marquee can trigger vestibular discomfort without reduced-motion guards | High | CERTAIN |
| S-01 | Security | No security headers or CSP specified without host rules | Medium | CERTAIN |
| S-02 | Security | Strict CSP with nonces conflicts with static export | Medium | CERTAIN |
| S-03 | Security | Spotify iframe over-permissioned, no `referrerpolicy`, loads before consent | Medium | CERTAIN |
| S-04 | Security | Unreleased audio, lyrics, and client art in a public build | Medium | CERTAIN |
| S-05 | Security | Clean public voice clips are voice-cloning material | Medium | LIKELY |
| S-06 | Security | Raw email in static HTML invites scraping | Low | CERTAIN |
| S-07 | Security | Framework CVEs apply if a server runtime ships | Medium | LIKELY |
| S-08 | Security | Image optimizer and audio egress create a cost-abuse surface | Low | LIKELY |
| S-09 | Security | Domain, registrar, Instagram, Spotify for Artists accounts are the crown jewels | Medium | INFERENCE |
| S-10 | Security | No clickjacking protection without `frame-ancestors 'none'` | Low | CERTAIN |

---

## 3. Revised PRD

### 3.1 Product statement (rewrite)

> Yashwi Jain is a designer and singer in Mumbai and Pune. The site lets a label hire her for cover art, a producer press play on her voice, and a casting director hear a reel, each in under 30 seconds, wrapped in a cheerful daytime record-shop zine that shows her taste.

Tone rules:

- Cheerful, dry, and specific. One gag per section, never two.
- At most **one exclamation mark per page**.
- Every micro-story 25 words or fewer.
- Default copy reads professionally with every playful toggle turned off.
- No em dashes anywhere. Use periods, colons, commas, or slashes.
- No agency jargon ("solutions", "elevate", "craft", "journey").

### 3.2 Success metrics

| Metric | Target | How measured |
| --- | --- | --- |
| Inquiry briefs copied or sent | Baseline in first month, then grow | Cookieless event |
| Voice reel plays | Baseline | Cookieless event |
| Featured release plays started | Baseline (click on facade) | Cookieless event |
| Outbound Spotify and Apple Music clicks | Baseline | Cookieless event |
| Median time to first audio after tap | Under 500 ms on 4G | Manual test plus field timing |
| Real-user Core Web Vitals (p75, mobile) | LCP 2.5 s or better, INP 200 ms or better, CLS 0.1 or better | Search Console or cookieless RUM |

### 3.3 Global chrome (revised)

**Navigation**

- Labels equal routes: `01 / INDEX`, `02 / DESIGN`, `03 / MUSIC`, `04 / VOICE`, `05 / ABOUT`. Booking lives inside About and is reachable via a persistent `BOOK` sticker button.
- Desktop: top bar on `#FFF6D6` paper with a 2 px `#16131F` ink bottom border, the five labels, the availability badge, and `BOOK`.
- Mobile: slim top bar with name, `BOOK`, and a `MENU` button. No bottom nav, leaving the bottom free for the audio dock only.
- **Layout Sheet** (replaces Inspect Grid): lives out of the nav. Triggered via `Shift + G` (modifier key required per WCAG 2.1.4) or by clicking the footer `.wav` metadata line. Renders cobalt (`#2B4DFF`) construction lines and margin notes.
- **Availability badge**: data-driven pill sticker (`OPEN FOR COVER ART / 2 SLOTS / DEC`) with 2 px ink border and sun (`#FFD23F`) or mint (`#7DE0B8`) fill.

**Audio dock (revised)**

- Collapsed state: a 56 px mini-player bar on `#FFF6D6` paper with a 2 px `#16131F` top border, title, play button, and expand control.
- Expanded state: a sheet revealing the Spotify iframe (152 px compact) only after the visitor taps play for the first time.
- Mini-player and Spotify iframe sync through the Spotify iFrame API (section 4.4). Fixed-position, zero CLS.

**Footer: `.wav` metadata line**

`yashwi.wav / 48 kHz / 24 bit / stereo / duration = Xs`. Doubles as the Layout Sheet trigger.

### 3.4 Page 1: Index (revised)

Above the fold at 390 x 844 and 1440 x 900:

1. `Yashwi Jain` in huge **Fraunces**, `@yashwi.wav` in DM Mono
2. One positioning line ("Designer and singer, Mumbai / Pune. Covers, features, voice.")
3. Three big sticker buttons: `Hear`, `See`, `Book` (full-pill, 2 px ink border, 2 px press-down, max 2-degree hover wobble)
4. Availability badge

**CSS-only role marquee.** A single horizontal band of her six roles separated by small star doodles. Pure CSS animation (`transform`), pauses on hover and stops completely under `prefers-reduced-motion` (falling back to a static wrapped list). *Trade-off: CSS marquee over JS scroll-linked motion saves main-thread work and preserves INP.*

**Bio as A/B-side tracklist.** Six roles as a record-back tracklist, each role wearing its own flat accent chip (`sun`, `mint`, `lilac`, `tomato`, `cobalt` with white text, `paper`). Selecting a row expands a serif italic one-liner inline (`aria-expanded`).

**Contents index.** Editorial numbered rows (`02 Design`, `03 Music`, `04 Voice`) with 2 px ink dividers. No equal three-card rows.

**Featured release.** Single "still so far" block with unmodified cover art, preview play button, and `Listen on Spotify`.

### 3.5 Page 2: Design (revised)

1. **Unmodified covers first.** Each project opens with the cover at full size, free of stickers, overlays, or tinting so labels and art directors can judge the artwork honestly.
2. **Record-shop crate second.** A keyboard-accessible "Open Crate" toggle (`aria-expanded`) slides the sleeve up to reveal a flat candy-colored vinyl disc (`mint`, `lilac`, `sun`, or `tomato` flat fill with 2 px ink center ring) and inner-jacket notes. Reduced-motion fallback is a fade.
3. **Thumbnail Test stickers.** Each cover shown at 3000, 300, and 64 px, labeled with pill stickers (`3000 PX`, `300 PX`, `64 PX`).
4. **Process strip.** Rejected directions and type/color studies.
5. **Credits block.** Role, client, label, year, tools, plus written sign-off status.
6. **Swatches.** Four hex chips per project. Clicking copies the hex and sets a scoped accent on **that project container only**, using a **build-time-selected** ink (`#16131F`) or paper (`#FFF6D6`) text pair guaranteed to pass 4.5:1. Resets after 4 seconds.
7. **Cross-link** to the matching Music item.

### 3.6 Page 3: Music (revised)

- **Debut spotlight** ("still so far"): unmodified cover, self-hosted preview button, click-to-load 352 px Spotify facade, `Open in Spotify`, and the logged-out 30-second preview note.
- **B-side cobalt block.** Quieter songs and demos flip to a **cobalt (`#2B4DFF`) color block with paper (`#FFF6D6`) text** (bold weight, not black) and 2 px ink border. Paper on cobalt is 5.38:1 [CERTAIN].
- **Lyric card** (toothbrush song): stays on `#FFF6D6` paper with a scan of Yashwi's actual handwriting, selectable lines (`button`), terracotta/tomato-free highlight (uses `sun` `#FFD23F` fill with `ink` `#16131F` text at 12.68:1), and "Copy Line with Credit".
- **Tape log table**: static HTML table with `<th scope>` for BPM, key, collaborators, mood.

### 3.7 Page 4: Voice (revised)

- **Reel first.** One 45 to 60 second reel at the very top, no toggles ahead of it.
- **Mode toggle** sits below the reel (`role="switch"`, `aria-live="polite"`, `localStorage` persisted after hydration):
  - **Mumbai Indie** (default): `sun` (`#FFD23F`) and `tomato` (`#FF5A3C`) accent fills with `ink` text.
  - **Posh British**: `lilac` (`#C9B6FF`) and `cobalt` (`#2B4DFF`) accents (`white` text on cobalt, `ink` on lilac), setting `lang="en-GB"` on swapped copy regions.
- **Ticket stub clip cards.** Spoken word, Commercial and narrative, Character and accent. Cards styled as perforated ticket stubs with semicircular side notches created via CSS pseudo-elements (`::before` / `::after`), 2 px ink borders, visible transcript, duration, and file size.
- **Voice facts block**: languages, accents, turnaround, delivery format (`WAV 48 kHz / 24 bit`), recording setup.

### 3.8 Page 5: About and Booking (revised)

- **Editorial bio** in two columns on desktop, one on mobile.
- **Credits directory** table with verification links.
- **Bilty inquiry slip (butter carbon-copy paper).** Styled in warm paper (`#FFF6D6`) with a dashed/perforated top and bottom edge, 2 px ink border, and an **odometer-style distance meter** (shows km between origin and Mumbai/Pune, never a price).
- Fields: tags, From, Origin city, Weight (scope), Delivery date (timeline), Budget range (optional bucket), Reference links, How they found her.
- **Copy Brief** (primary): copies brief, displays a **"RECEIVED" stamp** in tomato (`#FF5A3C`) fill with ink border and text, and triggers a **burst of at most 12 CSS shapes** (`transform` and `opacity` only, skipped under `prefers-reduced-motion`). Includes a manual-copy fallback textarea for restricted webviews.
- **Open in Email Client** (secondary): assembles `mailto:` at click time with a 1,600-character cap and copy fallback.

### 3.9 Accessibility requirements (WCAG 2.2 AA)

- `color-scheme: light only` in CSS and `<meta name="color-scheme" content="light only">`.
- Minimum 4.5:1 for all text and 3:1 for all interactive control edges (enforced via 2 px `#16131F` ink borders).
- Tomato (`#FF5A3C`) is never used as text on paper (`2.86:1` fails).
- Skip link, visible cobalt (`#2B4DFF`) focus ring (2 px, 2 px offset), one `h1` per page, 44 px minimum tap targets.
- Real `button` and `a` elements only; keyboard equivalents for crate reveals.
- `prefers-reduced-motion`: marquee stops, sticker wobble and confetti burst disabled, crate slides become fades.
- `aria-hidden="true"` on Layout Sheet overlay and all decorative SVG doodles.
- Test with VoiceOver (iOS) and TalkBack (Android).

### 3.10 SEO and sharing

- Per-page title and description with `@yashwi.wav`.
- Static build-time Open Graph images using the **new bright palette** (`#FFF6D6` paper, `#16131F` ink, `#2B4DFF` cobalt / `#FFD23F` sun accents, and unmodified cover art).
- `Person` JSON-LD, `sitemap.xml`, `robots.txt`, custom domain.

---

## 4. Revised TRD

### 4.1 Architecture decision

| Option | Pros | Cons | Verdict |
| --- | --- | --- | --- |
| **Next.js App Router, static export** | Shared layout state (audio dock) across routes, React ecosystem, easy to hire for | JS floor near 100 KB gzipped | **Recommended default** |
| **Astro with islands and View Transitions** | Near-zero JS on most pages, tiny output | Persisting a live iframe across navigations needs prototype verification | Strong alternative if JS budget tightens [INFERENCE] |

Build the empty scaffold first; if shared first-load JS exceeds 130 KB gzipped, prototype Astro before committing. No `middleware`, no API routes, no server actions, no `headers()` in `next.config` (set at host).

### 4.2 Hosting

Cloudflare Pages (static hosting, strong India edge, commercial use allowed, easy `_headers` rules) + Cloudflare R2 (or hashed static files) for audio.

### 4.3 Folder and component structure (revised)

```text
src/
  app/
    layout.tsx           server: meta color-scheme light only, fonts, skip link, JSON-LD
    globals.css          v3 tokens, 2px ink borders, marquee, ticket notches, print rules
    page.tsx             Index: hero, CSS marquee, A/B tracklist, contents, release
    design/page.tsx      Design: unmodified covers first, crate, sticker tests, swatches
    music/page.tsx       Music: spotlight facade, cobalt B-side block, lyric card, tape log
    voice/page.tsx       Voice: reel first, mode toggle, ticket-stub clips, facts
    about/page.tsx       About: bio, credits table, bilty slip
    not-found.tsx        "Wrong side of the record." 404
    sitemap.ts           static sitemap
  components/
    Nav.tsx              server/client island: top bar, availability sticker, mobile menu
    Footer.tsx           .wav metadata line + dynamic LayoutSheet trigger
    LayoutSheet.tsx      dynamically imported cobalt construction lines and margin notes
    AudioDock.tsx        56 px mini-player + click-to-load Spotify iFrame API facade
    AudioEngine.ts       singleton coordinator for local clips + Spotify controller
    RoleTracklist.tsx    A/B tracklist with flat accent chips and inline expand
    CrateGallery.tsx     keyboard-accessible record-shop crate + candy vinyl reveal
    ThumbnailTest.tsx    3000 / 300 / 64 px cover checks with pill sticker labels
    SwatchRow.tsx        4 hex chips; click sets scoped accent + build-time 4.5:1 text pair
    MusicSpotlight.tsx   self-hosted preview + 352 px Spotify facade
    LyricCard.tsx        paper lyric card + handwriting scan + copy line with credit
    VoiceStudio.tsx      reel + Mumbai Indie / Posh British toggle + ticket-stub clips
    ClipCard.tsx         ticket-stub audio card (CSS pseudo-element notches) + transcript
    BiltyBuilder.tsx     butter carbon-copy slip, odometer meter, RECEIVED stamp, 12-shape burst
    Doodles.tsx          up to 8 inline hand-drawn SVGs (<= 1 KB each, <= 12 KB total)
  data/
    portfolio.ts         all copy, mode pairs, swatches with precomputed textContrast, credits
  public/
    covers/              pre-built AVIF and WebP at 3 widths per cover (EXIF stripped)
    audio/               hashed AAC .m4a clips (<= 45s, metadata stripped)
    _headers             Cloudflare Pages security & caching headers
    robots.txt           AI crawler signals + sitemap
    .well-known/security.txt
```

### 4.4 Audio architecture

Unchanged from v2: singleton `AudioEngine`, Spotify iFrame API loaded only on first play tap, `preload="none"` on all local `.m4a` clips (64 to 96 kbps mono), Media Session API metadata, and Safari byte-range verification on iOS.

### 4.5 Performance budget (revised for v3)

| Metric | Target | Notes |
| --- | --- | --- |
| Initial gzipped JS | Shared under 130 KB, per-page under 25 KB | Measure empty scaffold first |
| Lighthouse performance | 95+ desktop, 90+ mobile | CI regression gate |
| LCP | Lab desktop 1.2 s, lab mobile 2.0 s, field p75 under 2.5 s | Unmodified covers + fonts |
| CLS | Under 0.02 | Fixed dock, explicit image dimensions |
| INP | Field p75 under 200 ms | CSS-only marquee, <= 12-shape burst |
| Fonts (woff2 total) | **Under 90 KB** | Fraunces (limited axes), DM Sans (400/700), DM Mono (400/500) |
| Decorative SVGs total | **Under 12 KB** | At most 8 doodles, <= 1 KB each |
| Film grain / blur | **0 KB / removed** | Dropped entirely |
| Third-party requests on first load | **0** | Click-to-load Spotify facade |

*Conflict rule note: Limiting Fraunces variable axes and capping decorative SVGs at 12 KB trades extra typographic flourish for meeting the 90 KB font budget and mobile 4G LCP.*

### 4.6 CSS and motion rules

- Animate `transform` and `opacity` only.
- **Sticker wobble**: up to `rotate(2deg)` on hover.
- **Pop / crate overshoot**: `cubic-bezier(0.34, 1.56, 0.64, 1)` (250 to 400 ms).
- **Button press**: `translateY(2px)` on `:active`, paired with a solid 2 px ink offset shadow that collapses on press (zero blur).
- **Role marquee**: pure CSS `@keyframes` translating `translateX(-50%)`, paused on `:hover` / `:focus-within` and disabled under `prefers-reduced-motion: reduce`.
- **Copy Brief burst**: at most 12 CSS `span` shapes animated with `transform` and `opacity` on click; skipped under `prefers-reduced-motion: reduce`.
- **Ticket stub notches**: CSS `::before` and `::after` circles matching `--bg-paper` with 2 px `--ink` borders.

### 4.7 Layout Sheet (replaces Inspect Grid)

- State stored as `data-layout-sheet="true"` on `<html>`.
- Lazy-loaded via dynamic import when triggered (`Shift + G` or footer click).
- Displays `#2B4DFF` cobalt construction lines, column counts, computed gutters/margins, and margin notes. `aria-hidden="true"`, `pointer-events: none`.

### 4.8 Analytics & 4.9 Testing

- Four cookieless events only (`inquiry_copied_or_sent`, `voice_reel_played`, `release_played`, `outbound_streaming`).
- CI gates: Lighthouse CI, Playwright + axe-core, link checker, SVG/font size budget check, `npm audit`, securityheaders.com / Mozilla Observatory, and manual testing on iOS Safari, Android Chrome, and the **Instagram in-app browser** (clipboard fallback, forced-dark-mode check, dynamic viewport height).

---

## 5. Design guidelines v3

### 5.1 Aesthetic direction: "Daytime Mixtape Zine"

Cheerful, playful, bright, flat. Governing metaphor: **a record-shop crate in daylight.**

| Layer | Metaphor | Where |
| --- | --- | --- |
| Outer | Record-shop crate & candy vinyl | Design gallery, Index hero |
| Inner | Liner notes & ticket stubs | Tracklist, Voice clips |
| Slip | Butter carbon-copy bilty | About / Booking |

Removed on purpose: dark palette, film grain, ambient glow, neon grid lines, blur shadows, gradients, gradient blobs, pastel mesh backgrounds, and equal three-card rows.

Strict copy rule: **zero em dashes** and **at most one exclamation mark per page**.

### 5.2 Color system (v3)

| Token | Hex | Allowed Use | Contrast Rule |
| --- | --- | --- | --- |
| `--bg-paper` | `#FFF6D6` | Page canvas, cards, lyric sheet, bilty slip | Base surface |
| `--ink` | `#16131F` | Primary text, 2 px borders, solid offset blocks, text on fills | `16.92:1` on paper [CERTAIN] |
| `--text-secondary` | `#5B5566` | Captions, mono metadata, secondary labels on paper | `6.61:1` on paper [CERTAIN] |
| `--cobalt` | `#2B4DFF` | Links/text on paper, focus ring, Layout Sheet lines, Music B-side block | `5.38:1` on paper; use `#FFFFFF` (`5.82:1`) or `#FFF6D6` (`5.38:1`) text on cobalt [CERTAIN] |
| `--tomato` | `#FF5A3C` | Sticker/button fills, RECEIVED stamp, vinyl accent | **Never text on paper** (`2.86:1` fails). Use `#16131F` ink text on tomato (`5.91:1`) [CERTAIN] |
| `--mint` | `#7DE0B8` | Availability badge, role chip, candy vinyl | Ink text only (`11.53:1`) [CERTAIN] |
| `--lilac` | `#C9B6FF` | Posh British mode fill, role chip, candy vinyl | Ink text only (`10.13:1`) [CERTAIN] |
| `--sun` | `#FFD23F` | Mumbai Indie mode fill, lyric highlight, role chip | Ink text only (`12.68:1`) [CERTAIN] |
| `--white` | `#FFFFFF` | Text on cobalt fills only | `5.82:1` on cobalt [CERTAIN] |

Set `color-scheme: light only` on `:root` and `<meta name="color-scheme" content="light only">`.

### 5.3 Typography

| Role | Font | Rules |
| --- | --- | --- |
| Display | Fraunces | Soft, slightly wonky serif; limit variable axes to stay within 90 KB total font budget |
| Body | DM Sans | 16 px, line-height 1.65, measure ~62 ch, ink or cobalt on paper |
| Mono | DM Mono | Uppercase labels, 12 px minimum, `+0.08em` tracking |

### 5.4 Grid, borders, and spacing

- 12 columns desktop (24 px gutter, 32 px margin), 8 columns tablet (20 px / 24 px), 4 columns mobile (16 px / 20 px), max width 1440 px.
- Card radius: 14 to 20 px, 2 px `#16131F` ink borders, solid flat offset shadows (`4px 4px 0 #16131F`, zero blur). Full-pill radius (`9999px`) on stickers.

### 5.5 Component rules

- **Crate gallery**: unmodified cover first; "Open Crate" button reveals flat candy-colored vinyl and jacket notes.
- **Role tracklist**: full-width buttons, 44 px minimum height, flat accent chip per role, mono timecode.
- **Ticket stub clip cards**: 2 px ink border, CSS pseudo-element side notches, visible transcript, duration, and file size.
- **Swatch chips**: hex text inside chip; click tints project container using build-time-verified ink or paper text.
- **Bilty slip**: butter carbon-copy paper (`#FFF6D6`), perforated top/bottom edge, odometer distance meter, "RECEIVED" stamp + <= 12-shape CSS burst on copy.

### 5.6 SVG doodles

- At most 8 hand-drawn SVG doodles (star, squiggle, arrow, spark).
- Each SVG <= 1 KB; total <= 12 KB.
- Prefer scans of Yashwi's real handwriting for zine margin notes. No icon grids, no emoji clutter.

---

## 6. Security review

All v2 threat-model findings, static-export constraints (`output: 'export'`, no middleware, no server runtime), Spotify iframe hardening (`referrerpolicy="strict-origin-when-cross-origin"`, click-to-load facade, trimmed `allow` list), audio/image metadata stripping, voice-cloning protections, click-time `mailto:` assembly, and host-level headers (`HSTS`, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `CSP` Report-Only -> enforce) remain **unchanged**.

- **v3 delta**: Static OG images use the bright v3 palette (no external requests); dropping the grain layer and keeping SVG doodles inline/static preserves the exact same `img-src 'self' data:` and `style-src 'self' 'unsafe-inline'` CSP profile.

---

## 7. New signature ideas (v3)

1. **Daylight record-shop crate**: Unmodified covers first; click reveals flat candy-colored vinyl and notes.
2. **Thumbnail Test stickers**: 3000, 300, and 64 px checks labeled with pill stickers.
3. **CSS-only role marquee**: Scrolling zine ribbon of her six roles, pausing on hover and reduced motion.
4. **Cobalt B-side block**: Music page flips to a `#2B4DFF` cobalt block with `#FFF6D6` paper text for quieter demos.
5. **Ticket stub voice clips**: Perforated stubs with CSS pseudo-element notches and visible scripts.
6. **Mode-paired accents**: Voice toggle flips both copy and palette (`Mumbai Indie` = sun/tomato, `Posh British` = lilac/cobalt).
7. **Butter carbon-copy bilty**: Perforated slip with an odometer distance meter, "RECEIVED" stamp, and 12-shape CSS burst.
8. **Cobalt Layout Sheet**: `Shift + G` or footer click reveals cobalt construction lines and margin notes.
9. **Wrong side of the record (404)**: In-character 404 listing the five routes as a tracklist.
10. **`.wav` metadata footer**: `yashwi.wav / 48 kHz / 24 bit / stereo / duration = Xs`.

---

## 8. Phased build plan

| Phase | Goal | Exit criteria |
| --- | --- | --- |
| 0. Decisions and content | Confirm bright direction, rank audiences, verify facts/rights, domain | Section 11 answers in hand; written sign-offs collected |
| 1. Foundation | Static export scaffold, v3 tokens, `color-scheme: light only`, Fraunces/DM Sans/DM Mono (<= 90 KB), nav, headers | Empty-scaffold JS measured; header grade A; font budget met |
| 2. Index and Design | Hero, CSS marquee, A/B tracklist, unmodified covers, crate reveal, sticker tests, build-time swatch pairs | Lighthouse & axe pass; keyboard-only crate run works |
| 3. Music and audio engine | Facade, iFrame API controller, singleton engine, cobalt B-side block, handwriting lyric card | Overlap bug verified fixed on iOS/Android |
| 4. Voice | Reel first, Mumbai/British mode toggle, ticket-stub clips, facts | Screen reader pass (`en-GB` verified); stub notches clean |
| 5. About and Booking | Bio, credits, butter bilty slip, odometer, RECEIVED stamp, 12-shape burst, `mailto:` fallback | Works with no mail client; address absent from static HTML |
| 6. Hardening | Forced-dark-mode browser check, throttled Android, Instagram in-app browser, CSP enforce | All budgets in 4.5 met; SVG doodles <= 12 KB |
| 7. Launch and monitor | DNS, `security.txt`, bright OG images, analytics, advisory re-check | Live; 30-day vitals and event review |

---

## 9. Pre-launch checklist

**Content and rights**

- [ ] Every credit and claim verified by Yashwi
- [ ] Written OK from Azadi Records, `@thedizlaw`, Sand Jar, `@plslilhelp`, `@mdfahadd10`
- [ ] Copy reviewed: zero em dashes, at most one exclamation mark per page, micro-stories <= 25 words

**Performance and assets**

- [ ] Shared JS under 130 KB, per-page under 25 KB
- [ ] Fonts (Fraunces, DM Sans, DM Mono) under 90 KB woff2 total
- [ ] Hand-drawn SVG doodles <= 8 items, <= 1 KB each, <= 12 KB total
- [ ] AVIF/WebP covers generated, EXIF and audio ID3 metadata stripped
- [ ] Zero third-party requests before first tap; zero film grain or blur shadows

**Accessibility and light-mode lock**

- [ ] `color-scheme: light only` tested against Android/Chrome forced dark mode
- [ ] All text pairs >= 4.5:1 and control edges >= 3:1 (tomato never used as text on paper)
- [ ] Keyboard-only, VoiceOver, TalkBack, and `prefers-reduced-motion` passes complete

**Audio, security, and sharing**

- [ ] Audio overlap fixed across Spotify, reel, and clips; Safari range requests verified on iOS
- [ ] Static export confirmed; host headers and CSP enforced; 2FA and DNS/DMARC set
- [ ] Bright-palette OG images, sitemap, `robots.txt`, and Instagram in-app browser tested

---

## 10. Risks if shipped without v3 fixes

1. Tomato (`#FF5A3C`) used as text or borderless UI on `#FFF6D6` paper fails WCAG contrast at `2.86:1`. [CERTAIN]
2. Forced dark mode on mobile browsers inverts `#FFF6D6` paper into muddy brown/grey without `color-scheme: light only`. [LIKELY]
3. Un-subsetted Fraunces variable fonts + heavy SVG doodles push mobile LCP past 2.5 s on 4G. [LIKELY]
4. Competing audio plays simultaneously if the Spotify iFrame API singleton is skipped. [CERTAIN]
5. Unreleased audio or client cover art leaks if published before written label/collaborator approval. [CERTAIN]

---

## 11. Questions only Yashwi can answer

1. **Is Yashwi comfortable with a bright brand when her music is late-night R&B?**
2. Which audience matters most this year: design commissions, vocal features, or voiceover?
3. What can you commit to publicly: availability, turnaround, pricing "from", languages?
4. Which unreleased pieces are cleared to be heard, and who must approve?
5. Do Azadi Records and `@thedizlaw` approve showing the artwork and credit wording?
6. Are you comfortable with a self-hosted 30 to 45 second preview of "still so far"?
7. Will you supply pen-and-ink handwriting scans and up to 8 small doodles for the zine margins?
8. Which of the flavor details (3 AM voice notes, Bandra signal, ACE truck) are actually true?
9. What domain name do you want, and do you already own it?
10. Is voice cloning a concern you want explicit language about?

---

## Appendix A: Contrast arithmetic (relative luminance method)

| Foreground | Background | Ratio | Pass / Rule |
| --- | --- | --- | --- |
| `--ink` (`#16131F`) | `--bg-paper` (`#FFF6D6`) | **16.92 : 1** | Pass AAA (body, headings, 2 px borders) |
| `--text-secondary` (`#5B5566`) | `--bg-paper` (`#FFF6D6`) | **6.61 : 1** | Pass AA / AAA (metadata, captions) |
| `--cobalt` (`#2B4DFF`) | `--bg-paper` (`#FFF6D6`) | **5.38 : 1** | Pass AA (links, cobalt text, focus ring) |
| `--tomato` (`#FF5A3C`) | `--bg-paper` (`#FFF6D6`) | **2.86 : 1** | **FAIL** (never text or sole border on paper) |
| `--white` (`#FFFFFF`) | `--cobalt` (`#2B4DFF`) | **5.82 : 1** | Pass AA (white text on cobalt only) |
| `--bg-paper` (`#FFF6D6`) | `--cobalt` (`#2B4DFF`) | **5.38 : 1** | Pass AA (Music B-side block) |
| `--ink` (`#16131F`) | `--tomato` (`#FF5A3C`) | **5.91 : 1** | Pass AA (ink text on tomato fill) |
| `--ink` (`#16131F`) | `--mint` (`#7DE0B8`) | **11.53 : 1** | Pass AAA (ink text on mint fill) |
| `--ink` (`#16131F`) | `--lilac` (`#C9B6FF`) | **10.13 : 1** | Pass AAA (ink text on lilac fill) |
| `--ink` (`#16131F`) | `--sun` (`#FFD23F`) | **12.68 : 1** | Pass AAA (ink text on sun fill) |
| `--ink` (`#16131F`) | `--cobalt` (`#2B4DFF`) | **3.15 : 1** | **FAIL text** (use white or paper on cobalt) |

## Appendix B: Naming alignment

| Label | Route |
| --- | --- |
| 01 / INDEX | `/` |
| 02 / DESIGN | `/design` |
| 03 / MUSIC | `/music` |
| 04 / VOICE | `/voice` |
| 05 / ABOUT | `/about` (booking inside) |

## Appendix C: One-paragraph summary for Yashwi

The site is a bright, daylight record-shop zine with one job: turn a visitor into a clear inquiry or a play. Covers go first unmodified, the voice reel goes first on Voice, and every playful piece (candy vinyl crate, sticker labels, ticket-stub clips, butter carbon-copy bilty) sits cleanly after the proof. It ships as a light-only static site with no server, Spotify loads only when you press play, and nothing unreleased goes live without written permission.
