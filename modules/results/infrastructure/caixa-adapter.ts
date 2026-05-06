/**
 * Server-side adapter for the Caixa Econômica Federal lottery results API.
 *
 * ⚠️  SERVER ONLY — never import from a Client Component.
 *     The Caixa API blocks browser requests (no CORS headers).
 *
 * Unofficial API — Caixa provides no SLA. Results are cached via Next.js
 * fetch revalidation; the app degrades gracefully when the API is unavailable.
 */

import type { CaixaRawResult, DrawResult } from '../domain/types';
import { CAIXA_API_BASE, CAIXA_GAME_IDS } from './caixa-game-ids';

/** Converts "DD/MM/YYYY" → "YYYY-MM-DD" */
function parseDate(brDate: string): string {
  const [day, month, year] = brDate.split('/');
  return `${year}-${month}-${day}`;
}

/** Converts a Caixa raw response into our normalised DrawResult. */
export function adaptCaixaResult(raw: CaixaRawResult): DrawResult {
  const firstDraw = raw.listaDezenas.map(Number).sort((a, b) => a - b);
  const draws: number[][] = [firstDraw];

  if (raw.listaDezenasSegundoSorteio?.length) {
    draws.push(raw.listaDezenasSegundoSorteio.map(Number).sort((a, b) => a - b));
  }

  return {
    contestNumber: raw.numero,
    drawnAt: parseDate(raw.dataApuracao),
    draws,
    accumulated: raw.acumulado,
    nextEstimatedPrizeReais: Math.round(raw.valorEstimadoProximoConcurso),
  };
}

/**
 * Fetches the latest draw result for a game directly from the Caixa API.
 * Uses Next.js `next.revalidate` so the response is cached and refreshed
 * server-side on the configured interval.
 *
 * @param gameSlug - Our game id (e.g. "mega-sena").
 * @param revalidateSeconds - How long to cache the result. Default: 1 hour.
 * @returns The normalised result, or `null` on any failure.
 */
export async function fetchLatestResult(
  gameSlug: string,
  revalidateSeconds = 3600,
): Promise<DrawResult | null> {
  const caixaId = CAIXA_GAME_IDS[gameSlug];
  if (!caixaId) return null;

  const url = `${CAIXA_API_BASE}/${caixaId}/`;

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: revalidateSeconds },
    });

    if (!response.ok) return null;

    const raw: CaixaRawResult = await response.json();
    return adaptCaixaResult(raw);
  } catch {
    return null;
  }
}
