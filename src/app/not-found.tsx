import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-sky-500/[0.07] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative p-10 premium-card rounded-sm text-center space-y-6 max-w-md">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
          Erro 404
        </span>
        <h1 className="text-5xl font-semibold text-white">Página não encontrada.</h1>
        <p className="text-sm text-zinc-400">
          O endereço acessado não existe ou foi movido dentro da estrutura da Pereira Anthony Co.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 text-sm font-medium hover:to-white transition-all rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.12)]"
          >
            Voltar para a Home
          </Link>
        </div>
      </div>
    </div>
  );
}
