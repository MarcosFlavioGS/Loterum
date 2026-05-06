/**
 * Public API for the games module.
 * Import only from this file — internal paths are implementation details.
 */

export type { Game, Ticket, GenerationStrategy } from './domain/types';
export type { BalanceConstraints } from './domain/balance-rules';
export {
  generateNumbers,
  combinations,
  calculateBetCount,
  calculatePrice,
  validateNumbers,
  validateTicket,
} from './domain/game-rules';
export { getBalanceConstraints, meetsBalanceConstraints } from './domain/balance-rules';
export { generateTicket } from './application/generate-ticket';
export { listGames, findGame } from './application/get-games';
