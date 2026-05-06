/**
 * Displays the most recent official draw result for a game.
 * Pure Server Component — no interactivity needed.
 * Receives pre-fetched data as props; handles the null (API unavailable) case.
 */

import type { DrawResult } from '@/modules/results';
import type { Game } from '@/modules/games';
import { NumberBall } from '@/components/games/NumberBall';

interface LastDrawResultProps {
  result: DrawResult | null;
  game: Game;
}

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

function formatPrize(reais: number): string {
  if (reais >= 1_000_000) {
    return `R$ ${(reais / 1_000_000).toFixed(1).replace('.', ',')} milhão`;
  }
  if (reais >= 1_000) {
    return `R$ ${(reais / 1_000).toFixed(0)} mil`;
  }
  return `R$ ${reais.toFixed(2).replace('.', ',')}`;
}

export function LastDrawResult({ result, game }: LastDrawResultProps) {
  return (
    <section
      className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm flex flex-col gap-4"
      aria-label={`Último resultado ${game.name}`}
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 className="text-lg font-bold text-zinc-900">Último resultado</h2>
        {result && (
          <span className="text-xs text-zinc-400 tabular-nums">
            Concurso {result.contestNumber} · {formatDate(result.drawnAt)}
          </span>
        )}
      </div>

      {!result ? (
        <p className="text-sm text-zinc-400 italic">
          Resultado temporariamente indisponível. Tente novamente mais tarde.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {result.draws.map((draw, drawIndex) => (
            <div key={drawIndex}>
              {result.draws.length > 1 && (
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
                  {drawIndex === 0 ? '1º Sorteio' : '2º Sorteio'}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {draw.map((num) => (
                  <NumberBall
                    key={num}
                    number={num}
                    color={game.color}
                    size={draw.length >= 20 ? 'sm' : draw.length >= 10 ? 'md' : 'lg'}
                  />
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap gap-4 pt-2 border-t border-zinc-100 text-xs text-zinc-500">
            {result.accumulated && (
              <span
                className="font-semibold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${game.color}18`, color: game.color }}
              >
                Acumulou!
              </span>
            )}
            {result.nextEstimatedPrizeReais > 0 && (
              <span>
                Próximo prêmio estimado:{' '}
                <span className="font-semibold text-zinc-700">
                  {formatPrize(result.nextEstimatedPrizeReais)}
                </span>
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
