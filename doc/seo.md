# SEO Guide

## What's implemented

| Feature | Where |
|---|---|
| Static `<title>` and `<meta description>` | `modules/seo/metadata.ts` |
| OpenGraph tags | `modules/seo/metadata.ts` |
| Twitter card tags | `modules/seo/metadata.ts` |
| `<link rel="canonical">` | `modules/seo/metadata.ts` |
| `robots: index, follow` | `modules/seo/metadata.ts` |
| JSON-LD `WebSite` schema | `app/page.tsx` |
| `lang="pt-BR"` on `<html>` | `app/layout.tsx` |
| Static route generation | `app/[game]/page.tsx → generateStaticParams` |

## Environment variable

Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://loterum.com.br`).
If unset, metadata will fall back to `https://loterum.com.br`.

```env
NEXT_PUBLIC_SITE_URL=https://loterum.com.br
```

## Adding structured data to game pages

Game pages currently show basic metadata. To add JSON-LD for individual games:

```tsx
// app/[game]/page.tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: game.name,
      description: game.description,
      url: `${siteUrl}/${game.id}`,
    }),
  }}
/>
```

## Sitemap

Add `app/sitemap.ts` to generate a dynamic sitemap:

```ts
import type { MetadataRoute } from 'next';
import { listGames } from '@/modules/games';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://loterum.com.br';
  const games = listGames().map((g) => ({
    url: `${base}/${g.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    ...games,
  ];
}
```

## robots.txt

Add `app/robots.ts`:

```ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
```
