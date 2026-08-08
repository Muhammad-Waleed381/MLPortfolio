# Design: Replace Case-Study Timeline with Proof of Shipping Section

Date: 2026-08-08

## Context

The site currently ends its main content with a case-study-style Timeline (`#cases`) showing three project entries (Rabtah AI Pipeline, OpenClaw Security Auditor, VibeVox Streaming) with stack chips. This is redundant: the BentoProjects section already links each project (rabtahai.com, clawhub.ai, GitHub) with descriptions, so the timeline's "case study" framing adds nothing. User requested replacing it with social proof.

## Decision

Replace the Timeline section with a "Proof of Shipping" section built from real, verifiable facts supplied by the user:

- 3k+ users on ClawHub for OpenClaw Security Auditor (already shown on site)
- 3 runner-up finishes in national hackathons (Soventure Web Dev FAST, MCS NUST AI Web Dev, + one more)
- Testimonial from Soban Farooq, CEO of Ashtech Digital Solutions (extracted verbatim-style from his reference letter; user will ask his permission after drafting on site)

No fake data. Band kept at exactly 2 stats (no "products shipped" stat).

## Design

### Component: `components/sections/proof.tsx`

Section with mono eyebrow `PROOF OF SHIPPING` + Fraunces H2 ("Built. Shipped. Used."), matching the site's paperfolio aesthetic (0px radius, 2px borders, hard shadows, mono eyebrows, Fraunces numerals).

1. **Stats band** — two stats in a bordered row (2px black borders, mono uppercase labels, large Fraunces numerals):
   - `3k+` — USERS ON CLAWHUB · OPENCLAW
   - `3` — RUNNER-UP FINISHES · HACKATHONS
2. **Pull-quote** — centered, Fraunces italic with quotation marks, attribution:
   - "Waleed contributed to the frontend and backend of our flagship AI products — including AI-powered calling and automation solutions. He consistently demonstrated technical competence, ownership of his work, and the ability to deliver quality results within deadlines."
   - — Soban Farooq, CEO — Ashtech Digital Solutions

### App changes (`app/page.tsx`)

- Remove `timelineData` array and `<Timeline>` import/usage.
- Remove "Cases" from `navItems` (page stays short; Contact already in nav).
- Add `<Proof />` section in its place (wrapped in existing BlurFade pattern, optional delay).
- Keep all other sections (hero, projects, ticker, footer) untouched.

### Out of scope

- No testimonial wording changes beyond the approved quote.
- No new dependencies, no animation-heavy components.
- Timeline component file (`components/ui/timeline.tsx`) left in place (per "keep everything as is"), just unused.

## Verification

- `npm run build` passes.
- Mobile check at 375px: band wraps cleanly, quote readable.
- No `#cases` anchor references remain (nav, footer).
