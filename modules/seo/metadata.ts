/**
 * SEO helpers — generates Next.js Metadata objects for pages.
 */

import type { Metadata } from 'next';
import type { Game } from '@/modules/games/domain/types';

const SITE_NAME = 'Loterum';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://loterum.com.br';
const SITE_DESCRIPTION =
  'Gere números da sorte para Mega-Sena, Lotofácil, Quina e outras loterias da Caixa de forma rápida e gratuita.';

/** Metadata for the home page */
export function homeMetadata(): Metadata {
  return {
    title: `${SITE_NAME} — Gerador de Números para Loterias`,
    description: SITE_DESCRIPTION,
    keywords: [
      'gerador de números',
      'loteria',
      'mega-sena',
      'lotofácil',
      'quina',
      'dupla sena',
      'lotomania',
      'números da sorte',
    ],
    openGraph: {
      title: `${SITE_NAME} — Gerador de Números para Loterias`,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: 'pt_BR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${SITE_NAME} — Gerador de Números para Loterias`,
      description: SITE_DESCRIPTION,
    },
    alternates: { canonical: SITE_URL },
    robots: { index: true, follow: true },
  };
}

/** Metadata for an individual game page */
export function gameMetadata(game: Game): Metadata {
  const title = `Gerador ${game.name} — Números da Sorte Grátis | ${SITE_NAME}`;
  const description = game.description;
  const url = `${SITE_URL}/${game.id}`;

  return {
    title,
    description,
    keywords: [game.name.toLowerCase(), 'gerador de números', 'loteria', 'números da sorte'],
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'pt_BR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  };
}

/** Returns a JSON-LD WebSite schema object for the home page */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'pt-BR',
  };
}
