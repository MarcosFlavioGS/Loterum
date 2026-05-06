/**
 * Site-wide header with branding and navigation.
 */

import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group" aria-label="Loterum — Início">
          <span className="text-xl" role="img" aria-hidden="true">
            🍀
          </span>
          <span className="font-bold text-zinc-900 text-base tracking-tight group-hover:text-green-700 transition-colors">
            Loterum
          </span>
        </Link>

        <nav aria-label="Navegação principal">
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors font-medium"
          >
            Todos os jogos
          </Link>
        </nav>
      </div>
    </header>
  );
}
