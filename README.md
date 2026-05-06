# Loterum 🍀

Gerador de números da sorte para as principais loterias da Caixa Econômica Federal.
Rápido, gratuito e sem cadastro.

## Jogos suportados

| Jogo | Números | Pool | Sorteios |
|---|---|---|---|
| Mega-Sena | 6 | 1–60 | Qua / Sáb |
| Lotofácil | 15 | 1–25 | Seg–Sáb |
| Quina | 5 | 1–80 | Seg–Sáb |
| Dupla Sena | 6 | 1–50 | Ter / Qui / Sáb (2 sorteios) |
| Lotomania | 50 | 0–99 | Seg / Qua / Sex |

## Início rápido

```bash
bun install
bun dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

```env
# URL canônica do site (usada em metadata e canonical links)
NEXT_PUBLIC_SITE_URL=https://loterum.com.br

# ID do Google AdSense (deixe vazio para desabilitar anúncios)
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXXX
```

## Build para produção

```bash
bun build
bun start
```

## Estrutura do projeto

```
app/              Next.js App Router (páginas e layouts)
components/       Componentes React reutilizáveis
  games/          NumberBall, TicketDisplay, GameCard, GameGenerator
  ads/            AdSlot (Google AdSense)
  layout/         Header, Footer
modules/          Lógica de negócio por contexto
  games/          Domínio, use cases e registry dos jogos
  ads/            Configuração de slots de anúncio
  seo/            Helpers de metadata e JSON-LD
doc/              Documentação técnica detalhada
```

## Documentação técnica

- [`doc/architecture.md`](doc/architecture.md) — Arquitetura, camadas e fluxo de dados
- [`doc/games.md`](doc/games.md) — Referência dos jogos e modelo de domínio
- [`doc/seo.md`](doc/seo.md) — SEO, sitemap, robots.txt
- [`doc/ads.md`](doc/ads.md) — Ativação do Google AdSense

## Adicionando um novo jogo

Adicione uma entrada ao array em `modules/games/infrastructure/game-registry.ts`.
A rota estática, o card na home e o metadata são gerados automaticamente.

## Stack

- [Next.js 16](https://nextjs.org) — App Router, SSG
- [React 19](https://react.dev) — Server & Client Components
- [Tailwind CSS v4](https://tailwindcss.com)
- [TypeScript](https://typescriptlang.org)
- [Bun](https://bun.sh)

---

> Este site não possui vínculo com a Caixa Econômica Federal. Jogue com responsabilidade.
