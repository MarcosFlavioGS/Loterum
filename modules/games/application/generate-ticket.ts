/**
 * Use case: generate a lottery ticket for a given game.
 * Supports two generation strategies — see `GenerationStrategy` in domain/types.
 */

import type { Game, Ticket, GenerationStrategy } from '../domain/types';
import { generateNumbers } from '../domain/game-rules';
import { getBalanceConstraints, meetsBalanceConstraints } from '../domain/balance-rules';

/** Maximum re-roll attempts before returning the best candidate found so far. */
const MAX_BALANCE_ATTEMPTS = 50;

/**
 * Generates a new ticket for `game`.
 *
 * @param pickedCount - Numbers to select per draw. Defaults to `game.pickMin`.
 *   Must be within [game.pickMin, game.pickMax].
 * @param strategy    - `'random'` (default) or `'balanced'`.
 *   Balanced mode re-rolls until the combination meets statistical constraints
 *   (sum range, odd/even ratio, range spread). See `domain/balance-rules.ts`.
 */
export function generateTicket(
  game: Game,
  pickedCount?: number,
  strategy: GenerationStrategy = 'random',
): Ticket {
  const count = pickedCount ?? game.pickMin;

  if (count < game.pickMin || count > game.pickMax) {
    throw new RangeError(
      `${game.name}: pick count ${count} is outside allowed range [${game.pickMin}, ${game.pickMax}]`,
    );
  }

  const constraints =
    strategy === 'balanced' ? getBalanceConstraints(game, count) : null;

  function generateDraw(): number[] {
    let numbers = generateNumbers(game.poolMin, game.poolMax, count);
    if (!constraints) return numbers;

    for (let attempt = 1; attempt < MAX_BALANCE_ATTEMPTS; attempt++) {
      if (meetsBalanceConstraints(numbers, constraints)) return numbers;
      numbers = generateNumbers(game.poolMin, game.poolMax, count);
    }

    // Safety valve: return last generated if no valid combo found within the limit.
    // In practice, < 5 attempts suffice for all supported games.
    return numbers;
  }

  const draws = Array.from({ length: game.drawCount }, generateDraw);

  return { gameId: game.id, draws, generatedAt: Date.now() };
}
