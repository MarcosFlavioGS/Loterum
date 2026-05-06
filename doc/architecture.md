# Architecture

## Overview

Loterum is a Next.js 16 App Router application structured around vertical feature modules with
Clean Architecture layering inside each module.

```
loterum/
├── app/                  Next.js App Router — routing, layouts, pages
├── components/           Shared React components (presentation layer)
├── modules/              Business logic, organised by bounded context
│   ├── games/            Lottery games domain
│   ├── ads/              Advertising configuration
│   └── seo/              Metadata & structured-data helpers
└── doc/                  Architecture decision records and guides
```

---

## Modules

```
modules/
  games/    Lottery game catalogue, number generation, balance rules
  results/  Historical draw results from the Caixa API
  ads/      Google AdSense slot configuration
  seo/      Metadata and JSON-LD helpers
```

## Module structure (pattern)

Each module follows a three-layer Clean Architecture:

```
modules/<context>/
├── domain/           Pure business types and rules — no framework imports
│   ├── types.ts
│   └── <rules>.ts
├── application/      Use cases — orchestrates domain logic
│   └── <use-case>.ts
├── infrastructure/   Data sources, registries, external adapters
│   └── <registry>.ts
└── index.ts          Public barrel — the only import path consumers use
```

### Dependency rule

```
Presentation → Application → Domain
Infrastructure → Domain     (infrastructure implements domain contracts)
```

Modules never import from each other's internal paths. Always import from
`@/modules/<context>` (the barrel file).

---

## Rendering strategy

| Layer | Rendering |
|---|---|
| `app/layout.tsx` | Server Component — static shell |
| `app/page.tsx` | Server Component — renders GameCards with SSG |
| `app/[game]/page.tsx` | Server Component — `generateStaticParams` makes it SSG |
| `components/games/GameCard.tsx` | Server Component — passes `game` prop to children |
| `components/games/GameGenerator.tsx` | **Client Component** — `useState` for ticket |
| `components/ads/AdSlot.tsx` | **Client Component** — browser AdSense API |

All lottery number generation happens **in the browser** inside `GameGenerator`. The server
never generates numbers; it only provides the game configuration.

---

## Data flow

```
game-registry.ts (data)
        │
        ▼
  get-games.ts (use case)  ──▶  app/page.tsx (SSG, server)
        │                              │
        ▼                              ▼
  GameCard (server)            GameCard (server)
        │
        ▼
  GameGenerator (client)
        │
        ▼
  generateTicket()  ──▶  generateNumbers() (Fisher-Yates)
        │
        ▼
  TicketDisplay + NumberBall (client, animated)
```

---

## Adding a new game

1. Add an entry to `modules/games/infrastructure/game-registry.ts`.
2. That's it — the game automatically appears on the home page and gets a static route
   because `generateStaticParams` iterates `listGames()`.

See `doc/games.md` for the full game data reference.

---

## Adding a new bounded context / module

1. Create `modules/<context>/domain/types.ts` and business rules.
2. Create `modules/<context>/application/` use cases.
3. Create `modules/<context>/infrastructure/` adapters.
4. Export the public API from `modules/<context>/index.ts`.
5. Never import internal module paths from outside the module.
