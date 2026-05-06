# Results Module

Historical draw results fetched from the Caixa Econômica Federal API.

## API

Caixa exposes an unofficial but stable API used by their own website:

```
GET https://servicebus2.caixa.gov.br/portaldeloterias/api/{caixaId}/        → latest draw
GET https://servicebus2.caixa.gov.br/portaldeloterias/api/{caixaId}/{n}     → draw #n
```

| Our slug | Caixa ID |
|---|---|
| `mega-sena` | `megasena` |
| `lotofacil` | `lotofacil` |
| `quina` | `quina` |
| `dupla-sena` | `duplasena` |
| `lotomania` | `lotomania` |

**CORS**: Caixa blocks browser requests. All calls must go through the server.

## Module structure

```
modules/results/
  domain/
    types.ts              DrawResult, CaixaRawResult interfaces
  application/
    get-latest-result.ts  Use case — wraps the adapter
  infrastructure/
    caixa-adapter.ts      Fetches + normalises Caixa API responses (server-only)
    caixa-game-ids.ts     Slug → Caixa ID mapping + base URL
  index.ts                Public barrel
```

## Data flow

```
Caixa API (external)
     │  fetch() with next.revalidate
     ▼
caixa-adapter.ts  →  adaptCaixaResult()  →  DrawResult
     │
     ▼
getLatestResult()   (application use case)
     │
     ├──▶  app/[game]/page.tsx     (Server Component, ISR, renders LastDrawResult)
     │
     └──▶  app/api/results/[game]/route.ts  (Route Handler, for future client-side use)
```

## Caching strategy

- **Server Components** (`app/[game]/page.tsx`): `export const revalidate = 3600` makes the
  page ISR — pre-built at deploy time, regenerated in the background every hour.
- **Route Handler** (`/api/results/[game]`): upstream `fetch` carries
  `next: { revalidate: 3600 }`. Cache-Control header set to `s-maxage=3600, stale-while-revalidate=86400`.
- **Fresh fetch**: append `?fresh=1` to the Route Handler URL to bypass the cache.

## Error handling

`fetchLatestResult` returns `null` on any failure (network error, non-200, invalid JSON).
`LastDrawResult` renders a graceful "indisponível" message when it receives `null`.
The game page always renders fully even when the API is down.

## Adding a historical results view

To show more than just the latest draw:

1. Add `fetchResult(slug, contestNumber)` to `caixa-adapter.ts`.
2. Add `getResult(slug, n)` use case to `application/`.
3. Export from `index.ts`.
4. Create `app/[game]/resultado/[concurso]/page.tsx` using `generateStaticParams`
   or dynamic rendering.
