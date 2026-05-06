import type { Metadata } from 'next';
import { listGames } from '@/modules/games';
import { homeMetadata, websiteJsonLd } from '@/modules/seo/metadata';
import { GameCard } from '@/components/games/GameCard';
import { AdSlot } from '@/components/ads/AdSlot';

export function generateMetadata(): Metadata {
  return homeMetadata();
}

export default function HomePage() {
  const games = listGames();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-12">
        {/* Hero */}
        <section className="text-center flex flex-col items-center gap-4 pb-4">
          <div className="text-5xl" aria-hidden="true">
            🍀
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight">
            Seus números<br className="sm:hidden" /> da sorte
          </h1>
          <p className="text-lg text-zinc-500 max-w-md leading-relaxed">
            Gere combinações aleatórias para as principais loterias da Caixa —
            rápido, gratuito e sem cadastro.
          </p>
        </section>

        {/* Ad banner slot */}
        <AdSlot placement="home-banner" className="w-full" />

        {/* Games grid */}
        <section aria-label="Jogos disponíveis">
          <h2 className="sr-only">Escolha o seu jogo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
