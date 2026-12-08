# Wado Tax 2027

Website for Wado Tax Service Inc., built with Next.js (App Router, JavaScript), Tailwind CSS v4 and Lexend.

Project standards, brand tokens and design decisions are in [CLAUDE.md](CLAUDE.md).

## Scripts

```bash
npm run dev     # development server (Turbopack)
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Structure

```
src/
  app/              routes, root layout, global styles and design tokens
  components/ui/    reusable UI primitives
  components/layout/ page-level layout pieces (header, footer, sections)
  animations/       GSAP / scroll animation modules
  hooks/            shared React hooks
  lib/              utilities
public/brand/       official logo and brand assets (supplied by the client)
```
