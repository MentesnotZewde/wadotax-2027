# CLAUDE.md — Wado Tax 2027

Guidance for Claude Code when working in this repository.

## Project

- **Name:** Wado Tax 2027
- **Client:** Wado Tax Service Inc.
- **Goal:** A premium, modern, interactive tax services website that pairs studio-quality motion with the professionalism, accessibility and trustworthiness expected of a financial services firm.
- **Existing site:** https://www.wadotax.ca/ — brand identity source. This is a separate project; never modify the production site.
- Design references are described in **Design reference sources** below.

## Environment

- Windows, VS Code
- Node.js v26.13.1, npm 11.20.0 (npm is the only package manager)
- Git, `main` branch

## Tech stack

- Next.js (App Router, Turbopack, `src/` directory, `@/*` alias), React
- **JavaScript only — no TypeScript**
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`; no `tailwind.config.js`), shadcn/ui
- GSAP + ScrollTrigger (animation), Lenis (smooth scroll)
- Lucide React (icons)
- ESLint (flat config, `eslint-config-next`) + Prettier
- React Compiler: disabled for now

**Installed:** next 16.5.1, react / react-dom 19.3.1, tailwindcss + @tailwindcss/turbopack 4.3.3, eslint 9.39.5, eslint-config-next 16.5.1, prettier 3.10.2, gsap 3.15.1, @gsap/react 2.1.2, lenis 1.3.30, lucide-react 1.89.0. shadcn/ui 4.24.1 (style `base-nova`, Base UI primitives, `tsx: false`) adds @base-ui/react, class-variance-authority, cn (shadcn's class merger, used instead of clsx + tailwind-merge) and tw-animate-css.

**shadcn/ui rules:** add components with `npx shadcn@latest add <name>`. After adding one, check that it uses the brand tokens and Lexend, and that `globals.css` keeps the brand mapping (shadcn may rewrite it). Do not add the shadcn sidebar or chart tokens until those components are needed.

**Scripts:** `npm run dev | build | start | lint | format | format:check`.

**Conditional:** Motion, Three.js and React Three Fiber may be added only when a specific design requirement justifies them. Record the justification in the Decision log below.

## Design reference sources

The site combines three separate references. Each is used **only** for its stated purpose.

### 1. Animation and interaction: https://two26.studio/

Inspiration for the loading screen, page transitions, scroll-driven animation, creative interactions and premium motion. Inspiration only: do not copy its proprietary assets, source code or distinctive design elements.

### 2. Typography: https://odit.et/

Verified from Odit's production CSS on 2026-12-08 (self-hosted `@font-face`, Tailwind v4 tokens).

| Role                                | Font                                  | Notes                                                                                    |
| ----------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| Headings, body, navigation, buttons | **Lexend** (variable, `wght` 100–900) | Odit's only sans family: `--font-sans: Lexend, ui-sans-serif, sans-serif, system-ui`     |
| Monospace                           | JetBrains Mono                        | Declared by Odit but unused on its homepage. **Not used on this site (owner decision).** |

Odit's observed usage (for reference, not a spec to copy exactly):

- **Weights:** 100 (`font-thin`) for large display statements; 400 (`font-normal`) for headings and body. No bold weights appear in the homepage markup.
- **Letter spacing:** headings use `-0.025em` (tracking-tight). Other tokens are defined: `0.025em`, `0.05em`, `0.1em`.
- **Line heights:** body `1.625` (leading-relaxed); h3 `1.375` (leading-snug); display and stat numbers `1` (leading-none); base `1.5`.
- **Sizes:** body about 0.95–1.0625rem; h2 1.25rem → 1.5rem (sm); display 1.875rem → 3rem (sm) → 3.75rem (lg).

**Licensing:** Lexend is **SIL Open Font License 1.1**, distributed via Google Fonts. Free for commercial web use, embedding and self-hosting. The reserved font name "RevReading Lexend" may not be used for modified versions.

**Final typography decisions (approved):**

- **Lexend is the sole website font.** No other family, including JetBrains Mono and Geist.
- **Weights:** 100–200 (`font-thin`, `font-extralight`) for large display typography only; 400 (`font-normal`) for regular text; 500 (`font-medium`) for buttons where appropriate.
- Use Lexend everywhere: navigation, headings, body, buttons and animated typography.
- Loaded once in `src/app/layout.js` via `next/font/google`: variable font (all weights in one file), `display: swap`, latin subset, CSS variable `--font-lexend`. Next.js generates a metric-adjusted Arial fallback, with `ui-sans-serif, system-ui, sans-serif` after it.
- `--font-sans` in `globals.css` points to `--font-lexend`, so Lexend is Tailwind's default font. There is no `--font-mono` override.
- Never substitute another font without informing the project owner.

### 3. Brand identity: https://www.wadotax.ca/

Verified from the live site's markup and CSS on 2026-12-08. The navy and page-background colours were also pixel-sampled from the logo file (`/images/logo_new.png`).

**Final brand palette (approved).** Defined in `src/app/globals.css`.

| Brand variable          | HEX       | Role                                                                        |
| ----------------------- | --------- | --------------------------------------------------------------------------- |
| `--brand-navy`          | `#0C1B38` | Primary brand colour. The site's `#0C1B36` is consolidated into this value. |
| `--brand-yellow`        | `#FFCC00` | Primary accent and CTA colour                                               |
| `--brand-yellow-light`  | `#FFD41D` | Hover for outline / subtle yellow CTAs                                      |
| `--brand-gold`          | `#C4A630` | Hover for solid yellow CTAs                                                 |
| `--brand-white`         | `#FFFFFF` | Main background; text on navy                                               |
| `--brand-surface-light` | `#F4F6FB` | Secondary background                                                        |
| `--brand-surface-muted` | `#E9ECF5` | Alternate section background                                                |

**Excluded from the core palette:** teal `#1DB6A7` (owner decision), `#BFCADF` (only a gradient stop on the old site), `#25D366` (WhatsApp), `#D52B1E` (flag icon), `#F59E0B`, and the default Tailwind/shadcn neutrals.

**Semantic tokens** (Tailwind utilities via `@theme inline`; components must use these, never raw HEX):

| Tailwind colour                                          | Value                                                                             |
| -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `background` / `background-secondary` / `background-alt` | white / `#F4F6FB` / `#E9ECF5`                                                     |
| `foreground`                                             | navy                                                                              |
| `muted-foreground`                                       | navy mixed 70% with white (≈ `#555F74`, ~6.3:1 on white). Derived, not a new hue. |
| `primary` / `primary-foreground` / `primary-hover`       | navy / white / navy mixed 88% with white (derived)                                |
| `accent` / `accent-foreground`                           | yellow / navy                                                                     |
| `accent-hover` / `accent-subtle-hover`                   | gold `#C4A630` / `#FFD41D`                                                        |

**Logo:** preserve the original company logo and wordmark exactly. Do not redraw, recreate or restyle them. The only file found so far is `logo_new.png` (1200×600 raster: the logo mark and the "WADOTAX SERVICES" wordmark combined with a people illustration). **A vector (SVG) logo, and a version without the illustration, must come from the client.** Store official assets in `public/brand/`.

**Brand rules:**

- Preserve the existing palette, logo and business identity. Introduce no new brand colours without approval.
- **Contrast:** yellow buttons always use navy text (`bg-accent text-accent-foreground`). Never put white text on yellow, and use yellow on white only for decoration.
- No dark mode is defined. Do not add one without approval.

## Design principles

- Premium, minimalist and modern, with professional financial-services credibility
- Typography-driven layouts with generous whitespace
- Creative but professional animation; cinematic page transitions
- Consistent brand identity across every page
- Excellent responsiveness on mobile, tablet and desktop
- Accessible colour contrast (WCAG AA minimum) and reduced-motion support

## Project structure

```
src/
  app/                routes, root layout (font loading), globals.css (design tokens)
  components/ui/      shadcn/ui primitives (button.jsx)
  components/layout/  header, footer, section layouts
  animations/         GSAP / ScrollTrigger / Lenis modules
  hooks/              shared React hooks (e.g. reduced-motion)
  lib/                utilities
public/brand/         official logo and brand assets from the client
```

Empty folders contain a `.gitkeep`. Delete it once the folder has real files.

## Engineering standards

- **Components:** reusable and modular. Default to server components; add `"use client"` only where interactivity, browser APIs or animation require it, and keep client boundaries small.
- **Accessibility:** semantic HTML, keyboard navigation, visible focus states, sufficient colour contrast, meaningful alt text.
- **Reduced motion:** every animation must respect `prefers-reduced-motion` with a calm, non-animated or minimal fallback. Lenis and GSAP effects included.
- **Performance:** use `next/image` and `next/font`; lazy-load heavy or below-the-fold modules; animate transform/opacity only; clean up GSAP contexts and ScrollTriggers on unmount.
- **SEO:** use the Metadata API, proper heading hierarchy and descriptive titles/descriptions.
- **Dependencies:** avoid unnecessary packages; justify any addition beyond the stack above.
- **Security:** never commit or expose secrets, API keys or customer information. Use environment variables for configuration and keep `.env*` files out of version control. Follow secure development practices.

## Workflow rules

- Work incrementally and follow the project owner's instructions. Do not implement unrequested features.
- **Requires explicit authorization:** deploying, purchasing services, pushing to GitHub, and committing changes.
- Before reporting a task complete, verify with:
  - `npm run lint`
  - `npm run build`
  - Relevant tests, where they exist
- Report completed work, validation results and any outstanding issues at the end of each task.
- Document important architectural decisions in the Decision log.

## Current milestone

- **Phase 1 (done):** Next.js foundation, Lexend, brand tokens, temporary preview at `/` showing "WADO TAX 2027". The preview is not the final homepage.
- **Phase 2 (done):** ESLint peer conflicts resolved (ESLint 9); shadcn/ui initialized and mapped to the brand tokens; GSAP, @gsap/react, Lenis, Lucide React and Prettier installed and configured; initial local commit. No animations implemented yet.
- **Next:** premium animated loading experience displaying **"WADO TAX 2027"**. Detailed animation requirements will be provided separately. Do not start until they are received.

## Decision log

| Date       | Decision                                                                                                                         | Rationale                                                                                                                                                           |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-08 | Typography: Lexend (OFL 1.1), verified from odit.et                                                                              | Owner instructed to match Odit's font family                                                                                                                        |
| 2026-12-08 | Brand palette taken from live wadotax.ca CSS and logo                                                                            | Owner instructed to preserve the existing brand identity                                                                                                            |
| 2026-12-08 | Navy consolidated to `#0C1B38`; teal excluded; navy text on yellow                                                               | Owner approval; WCAG AA contrast                                                                                                                                    |
| 2026-12-08 | Lexend only (weights 100–200 display, 400 text, 500 buttons); no JetBrains Mono                                                  | Owner approval                                                                                                                                                      |
| 2026-12-08 | Next.js 16.5.1 scaffolded in a temp folder, then copied into the root                                                            | Preserve existing `CLAUDE.md` and `.git`; scaffold's own AGENTS.md / CLAUDE.md generation disabled                                                                  |
| 2026-12-08 | Tailwind v4 CSS-first tokens: raw `--brand-*` vars → semantic vars → `@theme inline`                                             | Recommended v4 pattern; lets shadcn/ui map its tokens onto the same variables later                                                                                 |
| 2026-12-08 | Muted text and primary hover derived from navy with `color-mix`                                                                  | Avoids introducing new hues; owner may replace them with explicit HEX values                                                                                        |
| 2026-12-08 | Dark mode removed from the starter CSS                                                                                           | No dark brand palette has been defined                                                                                                                              |
| 2026-12-08 | ESLint 9.39.5 instead of 10                                                                                                      | eslint-plugin-import, jsx-a11y and react (via eslint-config-next) support ESLint ≤ 9. npm marks 9.x as no longer supported; move to 10 when the plugins add support |
| 2026-12-08 | shadcn tokens mapped to brand: primary = navy, accent = yellow, secondary/muted = `#F4F6FB`; border/input/ring derived from navy | One palette for custom and shadcn components. Note: shadcn uses `accent` for some menu hover states, so those will be yellow                                        |
| 2026-12-08 | shadcn `.dark` palette, sidebar and chart tokens removed; class-based `dark` variant kept                                        | No dark palette approved; the class variant stops `dark:` utilities following the OS setting                                                                        |
| 2026-12-08 | shadcn default `--destructive` red kept                                                                                          | Functional error colour, not a brand colour                                                                                                                         |
