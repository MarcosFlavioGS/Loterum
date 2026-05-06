/**
 * Pure business-logic functions for lottery number generation and validation.
 * No framework dependencies — safe to run on server or client.
 */

import type { Game, Ticket } from './types';

/**
 * Generates `count` unique random integers in [min, max] using a
 * partial Fisher-Yates shuffle on a virtual pool. O(count) time and space.
 *
 * @returns Numbers sorted ascending.
 */
export function generateNumbers(min: number, max: number, count: number): number[] {
  if (count > max - min + 1) {
    throw new RangeError(`Cannot pick ${count} numbers from a pool of ${max - min + 1}`);
  }

  const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min);

  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return pool.slice(0, count).sort((a, b) => a - b);
}

/**
 * Binomial coefficient C(n, k) — number of ways to choose k items from n.
 * Used to calculate how many implicit bets a desdobramento generates.
 */
export function combinations(n: number, k: number): number {
  if (k > n || k < 0) return 0;
  if (k === 0 || k === n) return 1;
  // Use the smaller k to minimise iterations
  const kk = Math.min(k, n - k);
  let result = 1;
  for (let i = 0; i < kk; i++) {
    result = (result * (n - i)) / (i + 1);
  }
  return Math.round(result);
}

/**
 * Returns how many individual bets a ticket with `pickedCount` numbers represents
 * for a game whose standard bet is `game.pickMin` numbers.
 *
 * Example: Mega-Sena with 7 numbers → C(7,6) = 7 bets.
 */
export function calculateBetCount(game: Game, pickedCount: number): number {
  return combinations(pickedCount, game.pickMin);
}

/**
 * Returns the total price in BRL cents for a ticket with `pickedCount` numbers.
 * Scales linearly with the number of implicit bets.
 */
export function calculatePrice(game: Game, pickedCount: number): number {
  return game.pricePerBetCents * calculateBetCount(game, pickedCount);
}

/**
 * Validates that a set of numbers conforms to a game's rules.
 * Accepts any pick count in [pickMin, pickMax].
 */
export function validateNumbers(game: Game, numbers: number[]): boolean {
  if (numbers.length < game.pickMin || numbers.length > game.pickMax) return false;

  const unique = new Set(numbers);
  if (unique.size !== numbers.length) return false;

  return numbers.every((n) => n >= game.poolMin && n <= game.poolMax);
}

/**
 * Validates an entire ticket (all draws) against a game.
 * All draws must have the same length (consistent pick count).
 */
export function validateTicket(game: Game, ticket: Ticket): boolean {
  if (ticket.gameId !== game.id) return false;
  if (ticket.draws.length !== game.drawCount) return false;

  const firstLen = ticket.draws[0]?.length;
  if (firstLen === undefined) return false;
  if (!ticket.draws.every((d) => d.length === firstLen)) return false;

  return ticket.draws.every((draw) => validateNumbers(game, draw));
}
