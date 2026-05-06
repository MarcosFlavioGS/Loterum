/**
 * Statistically-grounded constraints for "balanced" number generation.
 *
 * These constraints derive from the mathematical distribution of lottery draws.
 * None of them predict future draws or improve the probability of winning —
 * they only ensure the generated combination is statistically representative
 * of real draw distributions, avoiding outlier patterns that essentially
 * never occur in practice.
 *
 * Three independent constraints are applied:
 *
 *  1. SUM RANGE
 *     The sum of drawn numbers follows an approximately normal distribution
 *     (hypergeometric, but converges quickly). Filtering to ±1.28σ accepts
 *     ~80% of the theoretical range, excluding extreme outliers.
 *
 *  2. ODD / EVEN BALANCE
 *     For a pool with roughly equal odd/even counts, the odd-number count
 *     follows a hypergeometric distribution centered at ~50%.
 *     Filtering to 30–70% of the pick count excludes the all-odd / all-even
 *     tails that are very rare in real draws.
 *
 *  3. RANGE SPREAD  (only when picking < 30% of the pool)
 *     Divides the pool into three equal thirds and requires at least one
 *     number from each. Prevents heavily clustered combinations.
 *     Skipped for dense picks (e.g. Lotomania's 50/100) because spread is
 *     nearly guaranteed by volume alone.
 */

import type { Game } from './types';

export interface BalanceConstraints {
  /** Minimum acceptable sum of all picked numbers */
  sumMin: number;
  /** Maximum acceptable sum of all picked numbers */
  sumMax: number;
  /** Minimum number of odd values required */
  minOdd: number;
  /** Maximum number of odd values allowed */
  maxOdd: number;
  /** Whether range-spread checking is active */
  checkSpread: boolean;
  /** Copied from game for spread boundary calculation */
  poolMin: number;
  poolMax: number;
}

/**
 * Derives balance constraints for a specific pick count.
 * Must receive the actual `pickedCount` (not game.pickMin) so that
 * constraints scale correctly when the player uses desdobramento.
 */
export function getBalanceConstraints(game: Game, pickedCount: number): BalanceConstraints {
  const poolSize = game.poolMax - game.poolMin + 1;
  const expectedSum = (pickedCount * (game.poolMin + game.poolMax)) / 2;

  // Variance of the sum under hypergeometric sampling (without replacement)
  const variance =
    pickedCount *
    ((poolSize * poolSize - 1) / 12) *
    ((poolSize - pickedCount) / (poolSize - 1));
  const stdDev = Math.sqrt(Math.max(variance, 0));

  return {
    sumMin: Math.round(expectedSum - 1.28 * stdDev),
    sumMax: Math.round(expectedSum + 1.28 * stdDev),
    minOdd: Math.ceil(pickedCount * 0.3),
    maxOdd: Math.floor(pickedCount * 0.7),
    // Range spread only meaningful when picking a small fraction of the pool
    checkSpread: pickedCount / poolSize < 0.3,
    poolMin: game.poolMin,
    poolMax: game.poolMax,
  };
}

/**
 * Returns `true` when `numbers` satisfies all active balance constraints.
 */
export function meetsBalanceConstraints(
  numbers: number[],
  constraints: BalanceConstraints,
): boolean {
  const sum = numbers.reduce((a, b) => a + b, 0);
  if (sum < constraints.sumMin || sum > constraints.sumMax) return false;

  const oddCount = numbers.filter((n) => n % 2 !== 0).length;
  if (oddCount < constraints.minOdd || oddCount > constraints.maxOdd) return false;

  if (constraints.checkSpread) {
    const range = constraints.poolMax - constraints.poolMin;
    const t1 = constraints.poolMin + range / 3;
    const t2 = constraints.poolMin + (2 * range) / 3;
    const hasLow  = numbers.some((n) => n <= t1);
    const hasMid  = numbers.some((n) => n > t1 && n <= t2);
    const hasHigh = numbers.some((n) => n > t2);
    if (!hasLow || !hasMid || !hasHigh) return false;
  }

  return true;
}
