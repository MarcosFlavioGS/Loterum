/**
 * Site-wide footer with disclaimer and links.
 */

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-zinc-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
        <p>
          &copy; {year}{' '}
          <span className="font-medium text-zinc-600">Loterum</span>
          {' '}— Todos os direitos reservados.
        </p>
        <p className="text-center sm:text-right max-w-sm text-xs leading-relaxed">
          Este site é apenas um gerador de sugestões de números. Não possui vínculo com a Caixa
          Econômica Federal. Jogue com responsabilidade.
        </p>
      </div>
    </footer>
  );
}
