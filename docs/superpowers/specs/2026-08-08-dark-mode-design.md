# Design: Dark Mode for Paperfolio Portfolio

Date: 2026-08-08

## Context

The site is a monochrome "paperfolio" — 120 hardcoded `text-black` / `bg-white` / `border-black` usages across 18 components. The shadcn HSL variables exist in `globals.css` but components bypass them with raw colors. User wants dark mode with no visibility problems in either mode.

## Decisions

- **Activation:** Toggle button (sun/moon) in the FloatingNav + system default. First-time visitors follow OS preference; toggle overrides and persists (localStorage). No hydration flash.
- **Palette:** Inverted paper. Light: ink `#000000`, paper `#ffffff`. Dark: ink `#f5f5f0` (off-white), paper `#0a0a0a` (near-black), line `rgba(255,255,255,0.18)`.
- **Approach:** Semantic tokens via Tailwind config extension + CSS variables flipped under `.dark` class (approach A). Not `dark:` variant sprinkling, not global override layer.

## Architecture

1. **Dependency:** add `next-themes`.
2. **`tailwind.config.ts`:** `darkMode: "class"`; extend `colors` with `ink`, `paper`, `line`, `muted` mapped to CSS variables via direct hex var references: `ink: "var(--ink)"`, `paper: "var(--paper)"`, `line: "var(--line)"`, `muted: "var(--muted)"`.
3. **`app/layout.tsx`:** `<html lang="en" suppressHydrationWarning>` + `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>` wrapping `{children}`; body keeps existing font classes.
4. **`app/globals.css`:** `:root` and `.dark` blocks defining `--ink`, `--paper`, `--line`, `--muted`; body uses tokens; `.glass-card` gets dark-aware background, border, and shadow.

## Component Changes (all 18 files with hardcoded colors)

- `text-black` → `text-ink`; `text-black/60|50|40` → `text-ink/60|50|40` (alpha variants inherit the variable's color).
- `bg-white` → `bg-paper`.
- `border-black` on soft dividers → `border-line`. Strong 2px paper borders (cards, chips, stickers, buttons, ticker, proof section, polaroid) stay 2px and become `border-ink`.
- **Hard shadows:** light mode unchanged. Add dark variant with light tint on bordered sections: `dark:shadow-[8px_8px_0_rgba(255,255,255,0.15)]` (SkillTicker, Proof section, hero polaroid).
- **SparklesCore particleColor:** pass dark-appropriate hex in dark mode (`#0a0a0a` particles on light paper, light particles on dark paper) in hero and bento-projects.
- **Spotlight fill:** flips to soft white glow in dark mode.
- **WobbleCard, hero photo, Soban avatar:** use `bg-paper` so they blend with dark background.
- **Footer:** paper-tinted in both modes.
- **FloatingNav + FloatingDock:** `.glass-card` + `dark:` overrides (`dark:bg-[rgba(10,10,10,0.85)]`, light border/shadow in dark).
- **ThemeToggle:** new component (`components/ui/theme-toggle.tsx` or inline in floating-navbar) — small bordered square, sun/moon icons from `@tabler/icons-react`, flips icon by theme, mounted next to nav links in FloatingNav.

## Default Behavior

First-time visitor: follows OS setting (site light unless OS dark). Toggle overrides + persists. No flash of wrong theme (next-themes `suppressHydrationWarning`).

## Out of Scope

- No color changes to light mode (light stays exactly as today).
- No redesign of components; only theme-awareness swaps.
- No changes to unused components beyond making them theme-safe where trivially touched (they are not rendered).
- No dark mode for the Resume.pdf (file, not rendered).

## Verification

- `npm run build` passes.
- Playwright: desktop + 375px, both modes — no invisible text, chips/cards legible, toggle switches and persists after reload, no horizontal overflow, hard shadows visible in dark mode.
- Check hero, projects, ticker, proof, footer, navbar, dock, polaroid, avatar in both modes.
