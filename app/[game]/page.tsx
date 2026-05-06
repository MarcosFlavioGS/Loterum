import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findGame, listGames } from '@/modules/games';
import { getLatestResult } from '@/modules/results';
import { gameMetadata } from '@/modules/seo/metadata';
import { GameGenerator } from '@/components/games/GameGenerator';
import { LastDrawResult } from '@/components/results/LastDrawResult';
import { AdSlot } from '@/components/ads/AdSlot';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ game: string }>;
}

/**
 * Revalidate every hour so the last draw result stays fresh.
 * Pages are still pre-built at deploy time (ISR, not fully dynamic).
 */
export const revalidate = 3600;

/** Pre-generates static routes for all known games at build time */
export function generateStaticParams() {
  return listGames().map((g) => ({ game: g.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { game: slug } = await params;
  const game = findGame(slug);
  if (!game) return {};
  return gameMetadata(game);
}

export default async function GamePage({ params }: PageProps) {
  const { game: slug } = await params;
  const game = findGame(slug);

  if (!game) notFound();

  // Fetch last draw result in parallel — page still renders if this fails
  const latestResult = await getLatestResult(game.id);

  const basePriceFormatted = `a partir de R$ ${(game.pricePerBetCents / 100).toFixed(2).replace('.', ',')}`;
  const pickRangeText =
    game.pickMin === game.pickMax
      ? `${game.pickMin} de ${game.poolMin}–${game.poolMax}`
      : `${game.pickMin} a ${game.pickMax} de ${game.poolMin}–${game.poolMax}`;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-10">
      {/* Back link */}
      <Link
        href="/"
        className="text-sm text-zinc-400 hover:text-zinc-700 transition-colors self-start"
        aria-label="Voltar para todos os jogos"
      >
        ← Todos os jogos
      </Link>

      {/* Game header */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
            style={{ backgroundColor: `${game.color}18` }}
            aria-hidden="true"
          >
            {game.icon}
          </span>
          <div>
            <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight">{game.name}</h1>
            <p className="text-sm font-medium" style={{ color: game.color }}>
              {game.tagline}
            </p>
          </div>
        </div>
        <p className="text-zinc-500 leading-relaxed">{game.description}</p>
      </header>

      {/* Game details */}
      <section
        className="rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-4"
        style={{ backgroundColor: `${game.color}0e` }}
        aria-label="Detalhes do jogo"
      >
        {[
          { label: 'Números por aposta', value: pickRangeText },
          { label: 'Preço', value: basePriceFormatted },
          { label: 'Sorteios', value: game.drawDays.join(' · ') },
          { label: 'Chances de ganhar', value: `1 em ${game.oddsText.replace('1 em ', '')}` },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1">
            <span className="text-xs text-zinc-400 uppercase tracking-widest font-medium">
              {label}
            </span>
            <span className="text-sm font-semibold text-zinc-800">{value}</span>
          </div>
        ))}
      </section>

      {/* Last draw result */}
      <LastDrawResult result={latestResult} game={game} />

      {/* Generator */}
      <section className="bg-white rounded-2xl border border-zinc-100 p-6 shadow-sm flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold text-zinc-900">Gerar números</h2>
          <p className="text-sm text-zinc-400 mt-0.5">{game.jackpotText}</p>
        </div>
        <GameGenerator game={game} />
      </section>

      {/* Ad slot */}
      <AdSlot placement="game-footer" />

      {/* Disclaimer */}
      <p className="text-xs text-zinc-300 text-center leading-relaxed">
        Números gerados de forma aleatória para sugestão. Este site não tem vínculo com a
        Caixa Econômica Federal. Jogue com responsabilidade.
      </p>
    </div>
  );
}
