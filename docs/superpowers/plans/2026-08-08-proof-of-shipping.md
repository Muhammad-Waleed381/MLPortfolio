# Proof of Shipping Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the redundant case-study Timeline section on the portfolio homepage with a "Proof of Shipping" section (2-stat band + testimonial pull-quote).

**Architecture:** One new section component (`components/sections/proof.tsx`) following the existing section pattern (like `skill-ticker.tsx`), composed into `app/page.tsx` in place of the `<Timeline>` block; `timelineData` and "Cases" nav item removed.

**Tech Stack:** Next.js 16.1.6 (App Router, Turbopack), React 19, TypeScript 5.7.3, Tailwind 3.4.17, `motion` v12, `@tabler/icons-react`. Fonts: Fraunces (`font-display`), IBM Plex Mono (`font-mono`). No new dependencies.

## Global Constraints

- Paperfolio aesthetic: 0px radius, 2px black borders, hard shadows (`shadow-[8px_8px_0_rgba(0,0,0,0.15)]` style), mono uppercase eyebrows with `tracking-[0.2em]`/`[0.3em]`, large Fraunces numerals.
- No fake data. Exact copy below is approved and must not be reworded:
  - Stats: `3k+` — `USERS ON CLAWHUB · OPENCLAW`; `3` — `RUNNER-UP FINISHES · HACKATHONS`. Exactly 2 stats — do NOT add a third.
  - Quote: "Waleed contributed to the frontend and backend of our flagship AI products — including AI-powered calling and automation solutions. He consistently demonstrated technical competence, ownership of his work, and the ability to deliver quality results within deadlines." — Soban Farooq, CEO — Ashtech Digital Solutions
- No new dependencies, no animation-heavy components (no SparklesCore/particles in this section).
- `components/ui/timeline.tsx` stays in the repo, unused (per "keep everything as is").
- Section header copy: mono eyebrow `PROOF OF SHIPPING` + Fraunces H2 `Built. Shipped. Used.`

---
### Task 1: Create `components/sections/proof.tsx`

**Files:**
- Create: `components/sections/proof.tsx`

**Interfaces:**
- Consumes: nothing (standalone, no props)
- Produces: `export function Proof()` — used by Task 2 in `app/page.tsx`

- [ ] **Step 1: Write the component**

```tsx
const stats = [
  { value: "3k+", label: "USERS ON CLAWHUB · OPENCLAW" },
  { value: "3", label: "RUNNER-UP FINISHES · HACKATHONS" },
];

const quote = {
  text: "Waleed contributed to the frontend and backend of our flagship AI products — including AI-powered calling and automation solutions. He consistently demonstrated technical competence, ownership of his work, and the ability to deliver quality results within deadlines.",
  attribution: "Soban Farooq, CEO — Ashtech Digital Solutions",
};

export function Proof() {
  return (
    <section className="border-2 border-black bg-white shadow-[8px_8px_0_rgba(0,0,0,0.15)]">
      <div className="px-6 py-14 md:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-black/60">
          Proof of Shipping
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-black">
          Built. Shipped. Used.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-px border-2 border-black bg-black sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white px-6 py-10">
              <p className="font-display text-6xl font-semibold text-black">
                {stat.value}
              </p>
              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-black/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <figure className="mx-auto mt-14 max-w-2xl text-center">
          <blockquote className="font-display text-2xl italic leading-snug text-black">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black/60">
            — {quote.attribution}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: build passes, no errors or warnings about `proof.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/proof.tsx
git commit -m "feat: add proof of shipping section"
```

### Task 2: Wire into `app/page.tsx`, remove Timeline and Cases nav

**Files:**
- Modify: `app/page.tsx` (imports lines 1-8; `timelineData` lines 49-121; navItems line 21; Timeline usage lines 152-156)

**Interfaces:**
- Consumes: `Proof` from Task 1 (`components/sections/proof.tsx`)

- [ ] **Step 1: Update imports and navItems**

Remove from the import block in `app/page.tsx`:

```tsx
import { Timeline } from "@/components/ui/timeline"
```

Add:

```tsx
import { Proof } from "@/components/sections/proof"
```

In `navItems`, remove the `{ name: "Cases", link: "#cases" }` line so it reads:

```tsx
const navItems = [
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];
```

- [ ] **Step 2: Delete `timelineData` and replace Timeline usage**

Delete the entire `timelineData` const (lines 49-121).

Replace this block:

```tsx
        <BlurFade inView delay={0.3}>
          <section id="cases" className="pb-20">
            <Timeline data={timelineData} />
          </section>
        </BlurFade>
```

with:

```tsx
        <BlurFade inView delay={0.3}>
          <section className="pb-20">
            <Proof />
          </section>
        </BlurFade>
```

- [ ] **Step 3: Verify no stale references**

Run: `grep -rn "cases\|timeline\|Timeline" app/page.tsx`
Expected: no matches (grep exits non-zero / prints nothing).

- [ ] **Step 4: Verify build + check page**

Run: `npm run build`
Expected: build passes.

Then load `http://localhost:3000` (dev server already running) — section appears between the skill ticker and footer, showing the stats band and pull-quote; nav shows only Projects/Contact.

- [ ] **Step 5: Verify mobile**

In a browser at 375px width: stats band stacks to one column (grid goes `grid-cols-1` below `sm`), no horizontal overflow, quote is readable.

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx
git commit -m "feat: replace case timeline with proof of shipping section"
```
