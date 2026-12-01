# Technoholic 6.0 — Karmaveer Bhaurao Patil College

A responsive React recreation of the Technoholic 6.0 poster: the college masthead,
the dark green navigation, the glowing hero on a bright meadow, event cards,
About with the previous-edition video, sponsor slots, social handles and the
meadow footer.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build on http://localhost:4173
```

Requires Node 18+. No UI framework, no CSS-in-JS, no state library — React
function components plus hand-written CSS.

## Structure

```
src/
├─ App.jsx                 # page composition, active-section tracking, modal state
├─ main.jsx                # entry point + font imports
├─ components/
│  ├─ CollegeHeader.jsx    # trust, college name, affiliation, crest, SDG lock-up
│  ├─ Navbar.jsx           # sticky nav, active link, mobile drawer
│  ├─ Hero.jsx             # PRESENTS / Technoholic / tagline / robot + SDG globe
│  ├─ Counters.jsx         # static 60 / 88 / 88 / 88 values
│  ├─ EventsSection.jsx    # four event cards + Details dialogs
│  ├─ EventDetailsModal.jsx
│  ├─ AboutSection.jsx     # poster paragraph, Know More reveal, video
│  ├─ VideoPreview.jsx     # plays an official URL, otherwise explains the placeholder
│  ├─ SponsorsSection.jsx  # four "YOUR LOGO HERE" slots
│  ├─ SocialLinks.jsx      # Instagram / LinkedIn / YouTube
│  ├─ Footer.jsx           # SDG tiles, credit line, "Together for a Better Tomorrow"
│  ├─ RegisterModal.jsx    # validated preview registration form
│  ├─ SectionHeading.jsx   # leaf + rule heading used by three sections
│  └─ Icons.jsx            # inline SVG icon set
├─ data/
│  ├─ content.js           # every piece of visible copy, in one file
│  └─ sdgColors.js         # the 17 official SDG colours
├─ hooks/
│  ├─ useModal.js          # focus trap, Escape, scroll lock, focus restore
│  └─ useSmoothScroll.js   # smooth scroll that respects reduced motion
├─ styles/
│  ├─ theme.css            # CSS custom properties: colour, type, spacing, radii
│  └─ app.css              # layout and component styles
└─ assets/                 # generated illustrations (webp, transparent where needed)
```

## Content rules

- Copy is kept exactly as printed on the poster, including `60 Days`, the
  `XX` college count and the `YOUR LOGO HERE` placeholders.
- The counters are **static values**, not a countdown.
- No official social URLs or sponsor names were supplied, so those links are
  intentionally absent (the list renders as non-links with a short note). Add
  `href` values in `src/data/content.js` when the college shares them.
- `site.about.video.url` is `null` until an official previous-edition video
  exists. With a URL set, `VideoPreview` renders a real `<video>` element;
  without one it shows a clear placeholder message.
- The registration form validates in the browser only. Submitting it never
  sends or stores personal data — the confirmation text says so.

## Accessibility & responsiveness

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`,
  ordered headings, and a skip link.
- Every control is a real `button`/`a`/`input`; dialogs use `role="dialog"`,
  `aria-modal`, labelled titles, a focus trap, Escape to close and focus
  restoration. Event details expose the same copy as the card.
- Visible `:focus-visible` rings with a dark outer halo so they read on both
  lime and cream surfaces; live regions announce the video placeholder and
  form success state.
- Decorative SVG is `aria-hidden`; illustrations carry descriptive `alt` text.
- Layout: 4 event cards on desktop, 2 at tablet/phone; hero goes from a
  three-column poster composition to a stacked one; all body text is real,
  selectable HTML.
- Contrast of body copy against the meadow gradient is checked to stay at
  4.5:1 or better; motion is reduced when `prefers-reduced-motion` is set.
