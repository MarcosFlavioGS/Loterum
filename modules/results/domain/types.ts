/**
 * Domain types for the lottery results module.
 * Framework-agnostic — safe on server and client.
 */

/** A single historical draw result, normalised from the Caixa API response. */
export interface DrawResult {
  /** Official contest (concurso) number */
  contestNumber: number;
  /** ISO date string (YYYY-MM-DD) of when the draw occurred */
  drawnAt: string;
  /**
   * Drawn numbers per sub-draw, sorted ascending.
   * Length matches Game.drawCount (1 for most games, 2 for Dupla Sena).
   */
  draws: number[][];
  /** Whether the jackpot was accumulated (não houve ganhador) */
  accumulated: boolean;
  /** Estimated prize for the next contest, in BRL (not cents) */
  nextEstimatedPrizeReais: number;
}

/** Raw shape of the Caixa Econômica Federal API response (minimal subset). */
export interface CaixaRawResult {
  numero: number;
  /** Brazilian date string: "DD/MM/YYYY" */
  dataApuracao: string;
  /** Primary draw numbers as zero-padded strings, e.g. ["05", "12", ...] */
  listaDezenas: string[];
  /** Second draw numbers for Dupla Sena; null for all other games */
  listaDezenasSegundoSorteio: string[] | null;
  acumulado: boolean;
  /** Estimated next jackpot in BRL (float) */
  valorEstimadoProximoConcurso: number;
}
