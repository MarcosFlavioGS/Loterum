/**
 * Core domain types for the lottery games module.
 * These types are framework-agnostic and represent the business model.
 */

/** Configuration for a single lottery game */
export interface Game {
  /** Unique identifier, used as route slug (e.g. "mega-sena") */
  id: string;
  /** Display name (e.g. "Mega-Sena") */
  name: string;
  /** One-sentence description used in SEO and cards */
  description: string;
  /** Short tagline shown on the card badge */
  tagline: string;
  /** Primary hex color for the game (backgrounds, borders, balls) */
  color: string;
  /** Hex color used for text/icons on top of `color` */
  onColor: string;
  /** Lowest number in the draw pool (inclusive) */
  poolMin: number;
  /** Highest number in the draw pool (inclusive) */
  poolMax: number;
  /**
   * Minimum numbers the player must select per draw (standard bet).
   * This is also the base unit for price calculation.
   */
  pickMin: number;
  /**
   * Maximum numbers the player may select per draw.
   * Equal to `pickMin` for games with a fixed pick count (e.g. Lotomania).
   * Selecting more than `pickMin` creates multiple implicit bets (desdobramento).
   */
  pickMax: number;
  /**
   * Number of independent draws generated per ticket.
   * Most games: 1. Dupla Sena: 2.
   */
  drawCount: number;
  /** Price for the minimum bet (pickMin numbers) in BRL cents (e.g. 550 = R$ 5,50) */
  pricePerBetCents: number;
  /** Days when draws occur, shown as abbreviated day names */
  drawDays: string[];
  /** Human-readable description of the minimum jackpot */
  jackpotText: string;
  /** Odds text shown to the user (e.g. "1 em 50.063.860") */
  oddsText: string;
  /** Emoji icon representing the game */
  icon: string;
}

/**
 * Strategy used when generating ticket numbers.
 * - `'random'`   — pure uniform random, no constraints applied.
 * - `'balanced'` — random draws that are filtered to match the statistical
 *                  distribution of real draws (sum range, odd/even ratio, range spread).
 *                  Does NOT predict future draws; see `doc/games.md` for details.
 */
export type GenerationStrategy = 'random' | 'balanced';

/** A generated lottery ticket */
export interface Ticket {
  /** Matches Game.id */
  gameId: string;
  /**
   * One inner array per draw.
   * Numbers within each draw are sorted ascending.
   * Length equals the pick count chosen at generation time, which may be
   * anywhere in [Game.pickMin, Game.pickMax].
   * Outer array length always equals Game.drawCount.
   */
  draws: number[][];
  /** Unix timestamp (ms) when the ticket was generated */
  generatedAt: number;
}
