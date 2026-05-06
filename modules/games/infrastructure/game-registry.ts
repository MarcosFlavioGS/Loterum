/**
 * Registry of all supported lottery games.
 * Add or remove games here to affect the entire application.
 *
 * Data sourced from Caixa Econômica Federal official rules.
 * Pick limits (pickMin/pickMax) reflect official desdobramento rules.
 */

import type { Game } from '../domain/types';

const GAMES: Game[] = [
  {
    id: 'mega-sena',
    name: 'Mega-Sena',
    description:
      'O maior prêmio das loterias da Caixa. Escolha de 6 a 15 números de 1 a 60 e concorra a prêmios milionários.',
    tagline: 'A mais famosa do Brasil',
    color: '#009b3a',
    onColor: '#ffffff',
    poolMin: 1,
    poolMax: 60,
    pickMin: 6,
    pickMax: 15,
    drawCount: 1,
    pricePerBetCents: 550,
    drawDays: ['Qua', 'Sáb'],
    jackpotText: 'Prêmio mínimo: R$ 3 milhões',
    oddsText: '1 em 50.063.860',
    icon: '🍀',
  },
  {
    id: 'lotofacil',
    name: 'Lotofácil',
    description:
      'A mais fácil de ganhar das loterias da Caixa. Escolha de 15 a 20 números de 1 a 25.',
    tagline: 'Mais fácil de ganhar',
    color: '#930089',
    onColor: '#ffffff',
    poolMin: 1,
    poolMax: 25,
    pickMin: 15,
    pickMax: 20,
    drawCount: 1,
    pricePerBetCents: 300,
    drawDays: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    jackpotText: 'Prêmio mínimo: R$ 1,7 milhão',
    oddsText: '1 em 3.268.760',
    icon: '⭐',
  },
  {
    id: 'quina',
    name: 'Quina',
    description:
      'Escolha de 5 a 15 números de 1 a 80 e dispute prêmios com 5 faixas de premiação.',
    tagline: '5 chances de ganhar',
    color: '#260085',
    onColor: '#ffffff',
    poolMin: 1,
    poolMax: 80,
    pickMin: 5,
    pickMax: 15,
    drawCount: 1,
    pricePerBetCents: 220,
    drawDays: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    jackpotText: 'Prêmio mínimo: R$ 500 mil',
    oddsText: '1 em 24.040.016',
    icon: '💎',
  },
  {
    id: 'dupla-sena',
    name: 'Dupla Sena',
    description:
      'Escolha de 6 a 15 números de 1 a 50 e concorra a dois sorteios por aposta — duplique suas chances!',
    tagline: 'Dois sorteios por aposta',
    color: '#e8000d',
    onColor: '#ffffff',
    poolMin: 1,
    poolMax: 50,
    pickMin: 6,
    pickMax: 15,
    drawCount: 2,
    pricePerBetCents: 250,
    drawDays: ['Ter', 'Qui', 'Sáb'],
    jackpotText: 'Prêmio mínimo: R$ 750 mil',
    oddsText: '1 em 15.890.700',
    icon: '🎯',
  },
  {
    id: 'lotomania',
    name: 'Lotomania',
    description:
      'Marque 50 números de 0 a 99. Quanto menos números sorteados você acertar, também há premiação!',
    tagline: 'Marque 50 números',
    color: '#f47920',
    onColor: '#ffffff',
    poolMin: 0,
    poolMax: 99,
    pickMin: 50,
    pickMax: 50,
    drawCount: 1,
    pricePerBetCents: 300,
    drawDays: ['Seg', 'Qua', 'Sex'],
    jackpotText: 'Prêmio mínimo: R$ 800 mil',
    oddsText: '1 em 11.372.635',
    icon: '🎲',
  },
];

/** Returns all available games. */
export function getAllGames(): Game[] {
  return GAMES;
}

/** Returns a game by its id/slug, or `undefined` if not found. */
export function getGameById(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}
