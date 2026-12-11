import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 pt-20">
      <div className="text-center space-y-6 max-w-md">
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
          Erro 404
        </span>
        <h1 className="text-5xl font-semibold text-white">Página não encontrada.</h1>
        <p className="text-sm text-zinc-400">
          O endereço acessado não existe ou foi movido dentro da estrutura da Pereira Anthony Co.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors rounded-sm"
          >
            Voltar para a Home
          </Link>
        </div>
      </div>
    </div>
  );
}