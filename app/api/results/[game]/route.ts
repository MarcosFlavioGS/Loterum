/**
 * GET /api/results/[game]
 *
 * Server-side proxy to the Caixa Econômica Federal lottery API.
 * Solves the CORS restriction: Caixa blocks browser requests, so all
 * fetches go through this Route Handler and are cached server-side.
 *
 * Cache: responses are revalidated every hour via Next.js fetch caching.
 * Consumers can force a fresh fetch by appending ?fresh=1 (skips the cache).
 */

import type { NextRequest } from 'next/server';
import { fetchLatestResult } from '@/modules/results/infrastructure/caixa-adapter';
import { CAIXA_GAME_IDS } from '@/modules/results/infrastructure/caixa-game-ids';

export async function GET(
  req: NextRequest,
  ctx: RouteContext<'/api/results/[game]'>,
): Promise<Response> {
  const { game: slug } = await ctx.params;

  if (!(slug in CAIXA_GAME_IDS)) {
    return Response.json({ error: 'Game not found' }, { status: 404 });
  }

  const fresh = req.nextUrl.searchParams.get('fresh') === '1';
  const result = await fetchLatestResult(slug, fresh ? 0 : 3600);

  if (!result) {
    return Response.json(
      { error: 'Results temporarily unavailable' },
      { status: 503 },
    );
  }

  return Response.json(result, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
