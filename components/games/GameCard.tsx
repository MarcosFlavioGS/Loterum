/**
 * Summary card for a lottery game shown on the home page.
 * Includes an inline generator so users can generate numbers without navigating away.
 * Server Component wrapper — the interactive generator is a Client Component child.
 */

import Link from 'next/link';
import type { Game } from '@/modules/games';
import { GameGenerator } from './GameGenerator';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <article
      className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200"
      aria-label={game.name}
    >
      {/* Color bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: game.color }} />

      <div className="p-6 flex flex-col gap-5 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl" role="img" aria-label={game.name}>
                {game.icon}
              </span>
              <h2 className="text-lg font-bold text-zinc-900">{game.name}</h2>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">{game.description}</p>
          </div>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-3 text-xs">
          <span
            className="px-2.5 py-1 rounded-full font-medium"
            style={{ backgroundColor: `${game.color}18`, color: game.color }}
          >
            {game.tagline}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 font-medium">
            {game.drawDays.join(' · ')}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 font-medium">
            R$ {(game.pricePerBetCents / 100).toFixed(2).replace('.', ',')}
          </span>
        </div>

        {/* Generator */}
        <GameGenerator game={game} />

        {/* Link to dedicated page */}
        <Link
          href={`/${game.id}`}
          className="mt-auto text-xs font-medium underline-offset-2 hover:underline"
          style={{ color: game.color }}
        >
          Ver página completa →
        </Link>
      </div>
    </article>
  );
}
