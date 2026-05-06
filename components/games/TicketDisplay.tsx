/**
 * Renders a generated lottery ticket.
 * Shows each draw separately for multi-draw games (e.g. Dupla Sena).
 */

import type { Game, Ticket } from '@/modules/games';
import { NumberBall } from './NumberBall';

interface TicketDisplayProps {
  ticket: Ticket;
  game: Game;
}

export function TicketDisplay({ ticket, game }: TicketDisplayProps) {

  return (
    <div className="flex flex-col gap-4">
      {ticket.draws.map((draw, drawIndex) => (
        <div key={drawIndex}>
          {game.drawCount > 1 && (
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
              {drawIndex === 0 ? '1º Sorteio' : '2º Sorteio'}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {draw.map((num, i) => (
              <NumberBall
                key={`${drawIndex}-${num}`}
                number={num}
                color={game.color}
                delay={drawIndex * draw.length * 50 + i * 50}
                size={draw.length >= 20 ? 'sm' : draw.length >= 10 ? 'md' : 'lg'}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
