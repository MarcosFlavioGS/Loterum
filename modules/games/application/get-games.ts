/**
 * Use case: retrieve game catalogue data for presentation layers.
 */

import type { Game } from '../domain/types';
import { getAllGames, getGameById } from '../infrastructure/game-registry';

/** Returns all available games ordered as defined in the registry. */
export function listGames(): Game[] {
  return getAllGames();
}

/**
 * Returns a single game by slug, or `undefined` when not found.
 * Used by dynamic route pages to resolve `[game]` params.
 */
export function findGame(slug: string): Game | undefined {
  return getGameById(slug);
}
