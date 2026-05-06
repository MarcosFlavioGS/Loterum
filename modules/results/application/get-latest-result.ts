/**
 * Use case: retrieve the latest draw result for a game.
 * Delegates to the Caixa adapter; callers receive a normalised DrawResult or null.
 */

import type { DrawResult } from '../domain/types';
import { fetchLatestResult } from '../infrastructure/caixa-adapter';

/**
 * Returns the latest draw result for the given game slug, or `null` when
 * the Caixa API is unavailable or the game is not supported.
 *
 * Results are cached by Next.js fetch revalidation (default: 1 hour).
 */
export async function getLatestResult(gameSlug: string): Promise<DrawResult | null> {
  return fetchLatestResult(gameSlug);
}
