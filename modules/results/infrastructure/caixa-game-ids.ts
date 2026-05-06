/**
 * Maps our game slugs to the identifiers used by the Caixa API.
 * Update here if Caixa changes their URL scheme.
 */

export const CAIXA_GAME_IDS: Record<string, string> = {
  'mega-sena': 'megasena',
  'lotofacil': 'lotofacil',
  'quina': 'quina',
  'dupla-sena': 'duplasena',
  'lotomania': 'lotomania',
};

/** Base URL for the Caixa lottery results API. */
export const CAIXA_API_BASE = 'https://servicebus2.caixa.gov.br/portaldeloterias/api';
