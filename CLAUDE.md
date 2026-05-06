# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
bun dev        # Start dev server (http://localhost:3000)
bun build      # Production build
bun start      # Start production server
bun lint       # Run ESLint
```

## Stack

- **Next.js 16.2.5** — App Router only (no Pages Router). Read `node_modules/next/dist/docs/` before writing any code; APIs differ significantly from older versions. `params` is a `Promise` and must be `await`ed.
- **React 19** — Server Components by default. Use `"use client"` only for components that require `useState`, `useEffect`, or browser APIs.
- **TypeScript** — strict mode.
- **Tailwind CSS v4** — CSS-first config via `app/globals.css` using `@theme inline {}`. No `tailwind.config.*` file.
- **Bun** — use `bun` for all package management and script execution (not npm/yarn/pnpm).

## Key environment variables

```env
NEXT_PUBLIC_SITE_URL=https://loterum.com.br   # canonical URL for SEO/metadata
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXX           # enables Google AdSense (optional)
```

## Architecture

See `doc/architecture.md` for the full diagram. Short version:

```
modules/
  games/    Game catalogue, generation, balance rules
  results/  Historical results from Caixa API (server-only adapter)
  ads/      AdSense slot config
  seo/      Metadata helpers

modules/<context>/
  domain/         Pure business types and rules — no framework imports
  application/    Use cases
  infrastructure/ Data registries, adapters
  index.ts        Public barrel — the ONLY path you import from outside the module

components/
  games/          Game-specific React components
  ads/            AdSlot placeholder/AdSense component
  layout/         Header, Footer

app/
  layout.tsx               Root layout
  page.tsx                 Home (SSG, server component)
  [game]/page.tsx          Per-game page (ISR revalidate=3600, params is a Promise)
  api/results/[game]/      Route Handler — proxies Caixa API, solves CORS

components/
  results/LastDrawResult   Server Component — renders last draw from Caixa
```

**Dependency rule**: Presentation → Application → Domain. Infrastructure → Domain.
Never import from `modules/*/domain/` or `modules/*/application/` directly — always use the module's `index.ts` barrel.

## Key patterns

- **Adding a game**: Add one entry to `modules/games/infrastructure/game-registry.ts`. The route, metadata, and card are automatically generated.
- **Game colors**: Stored in `Game.color` (hex). Applied via inline `style={{ backgroundColor: game.color }}` — do not use Tailwind arbitrary values for game colors.
- **Ball animation**: CSS class `ball-pop` + `animationDelay` inline style. Keyframe defined in `app/globals.css`.
- **Ads**: `<AdSlot placement="...">` renders a dev placeholder when `NEXT_PUBLIC_ADSENSE_ID` is unset. See `doc/ads.md`.
- **SEO**: Every page exports `generateMetadata` using helpers from `modules/seo/metadata.ts`. Set `NEXT_PUBLIC_SITE_URL` in env.

## Docs

| File | Topic |
|---|---|
| `doc/architecture.md` | Full architecture, rendering strategy, data flow |
| `doc/games.md` | Game data reference, domain model, official colors |
| `doc/results.md` | Caixa API integration, caching, error handling |
| `doc/seo.md` | SEO features, sitemap, robots.txt recipes |
| `doc/ads.md` | Step-by-step AdSense activation |

**Update the relevant doc file whenever you change module structure, add a game, or change SEO/ads configuration.**
