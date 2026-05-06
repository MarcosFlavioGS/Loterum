'use client';

/**
 * Interactive number generator for a single game.
 * Includes:
 *  - Pick-count stepper (desdobramento) for games with a range
 *  - Strategy toggle: Aleatório (pure random) vs. Balanceado (statistically filtered)
 *  - Live bet count and price display
 *
 * Must be a Client Component because it uses useState.
 */

import { useState } from 'react';
import type { Game, Ticket, GenerationStrategy } from '@/modules/games';
import { generateTicket, calculateBetCount, calculatePrice } from '@/modules/games';
import { TicketDisplay } from './TicketDisplay';

interface GameGeneratorProps {
  game: Game;
  className?: string;
}

function formatPrice(cents: number): string {
  return `R$ ${(cents / 100).toFixed(2).replace('.', ',')}`;
}

const STRATEGY_OPTIONS: { value: GenerationStrategy; label: string; hint: string }[] = [
  {
    value: 'random',
    label: 'Aleatório',
    hint: 'Números completamente aleatórios, sem nenhum critério.',
  },
  {
    value: 'balanced',
    label: 'Balanceado',
    hint: 'Filtra combinações que fogem da distribuição estatística real: soma fora da faixa histórica, todos ímpares/pares, ou concentradas em um único trecho da faixa.',
  },
];

export function GameGenerator({ game, className = '' }: GameGeneratorProps) {
  const [pickCount, setPickCount] = useState(game.pickMin);
  const [strategy, setStrategy] = useState<GenerationStrategy>('random');
  const [ticket, setTicket] = useState<Ticket | null>(null);
  // Incrementing this key unmounts/remounts TicketDisplay to re-trigger ball animations
  const [animKey, setAnimKey] = useState(0);

  const hasRange = game.pickMin < game.pickMax;
  const betCount = calculateBetCount(game, pickCount);
  const totalCents = calculatePrice(game, pickCount);

  function decrease() {
    setPickCount((c) => Math.max(game.pickMin, c - 1));
    setTicket(null);
  }

  function increase() {
    setPickCount((c) => Math.min(game.pickMax, c + 1));
    setTicket(null);
  }

  function handleStrategyChange(s: GenerationStrategy) {
    setStrategy(s);
    setTicket(null);
  }

  function handleGenerate() {
    setTicket(generateTicket(game, pickCount, strategy));
    setAnimKey((k) => k + 1);
  }

  const activeHint = STRATEGY_OPTIONS.find((o) => o.value === strategy)!.hint;

  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      {/* Strategy toggle */}
      <div className="flex flex-col gap-2">
        <span className="text-xs text-zinc-400 uppercase tracking-widest font-medium">
          Modo de geração
        </span>
        <div className="flex rounded-xl overflow-hidden border border-zinc-200 self-start">
          {STRATEGY_OPTIONS.map((opt) => {
            const active = strategy === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => handleStrategyChange(opt.value)}
                className="px-4 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer"
                style={
                  active
                    ? { backgroundColor: game.color, color: '#fff' }
                    : { backgroundColor: 'transparent', color: '#71717a' }
                }
                aria-pressed={active}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">{activeHint}</p>
      </div>

      {/* Pick count stepper — hidden for fixed-count games like Lotomania */}
      {hasRange && (
        <div className="flex flex-col gap-2">
          <span className="text-xs text-zinc-400 uppercase tracking-widest font-medium">
            Quantidade de números
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={decrease}
              disabled={pickCount === game.pickMin}
              aria-label="Diminuir quantidade"
              className="w-9 h-9 rounded-full border-2 font-bold text-base leading-none transition-all duration-100 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80 active:scale-95"
              style={{ borderColor: game.color, color: game.color }}
            >
              −
            </button>

            <span className="w-28 text-center font-semibold text-zinc-800 text-sm tabular-nums">
              {pickCount} número{pickCount !== 1 ? 's' : ''}
            </span>

            <button
              onClick={increase}
              disabled={pickCount === game.pickMax}
              aria-label="Aumentar quantidade"
              className="w-9 h-9 rounded-full font-bold text-base leading-none text-white transition-all duration-100 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80 active:scale-95"
              style={{ backgroundColor: game.color }}
            >
              +
            </button>
          </div>

          <p className="text-xs text-zinc-400 h-4">
            {betCount > 1 ? (
              <>
                <span className="font-semibold text-zinc-600">{betCount} apostas</span>
                {' · '}
                <span className="font-semibold" style={{ color: game.color }}>
                  {formatPrice(totalCents)}
                </span>
              </>
            ) : (
              <>
                <span className="font-semibold text-zinc-600">1 aposta</span>
                {' · '}
                <span className="font-semibold" style={{ color: game.color }}>
                  {formatPrice(totalCents)}
                </span>
              </>
            )}
          </p>
        </div>
      )}

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        className="self-start px-8 py-3 rounded-full font-semibold text-white text-sm tracking-wide transition-all duration-150 active:scale-95 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 shadow-md cursor-pointer"
        style={{ backgroundColor: game.color, outlineColor: game.color }}
        aria-label={`Gerar ${pickCount} números para ${game.name}`}
      >
        {ticket ? 'Gerar Novos Números' : 'Gerar Meus Números'}
      </button>

      {/* Generated ticket */}
      {ticket && (
        <div key={animKey}>
          <TicketDisplay ticket={ticket} game={game} />
        </div>
      )}
    </div>
  );
}
