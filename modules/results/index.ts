/**
 * Public API for the results module.
 * Import only from this file — internal paths are implementation details.
 */

export type { DrawResult, CaixaRawResult } from './domain/types';
export { getLatestResult } from './application/get-latest-result';
export { CAIXA_GAME_IDS, CAIXA_API_BASE } from './infrastructure/caixa-game-ids';
