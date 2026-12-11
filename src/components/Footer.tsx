'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full bg-[#06080c] border-t border-white/[0.08] text-zinc-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Coluna 1: Marca */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm border border-slate-600/60 bg-zinc-900 overflow-hidden flex items-center justify-center shrink-0">
                <img
                 src="/Pereira-Anthony-Co.-Technologies/monograma.png"
                  alt="Monograma Pereira Anthony Co."
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
                Pereira Anthony Co.
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Engenharia de software, websites institucionais e experiências digitais sob medida para empresas em evolução.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-200 mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/projetos" className="hover:text-white transition-colors">Projetos</Link></li>
              <li><Link href="/sobre" className="hover:text-white transition-colors">Sobre</Link></li>
              <li><Link href="/processo" className="hover:text-white transition-colors">Processo</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Serviços */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-200 mb-4">
              Soluções
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/servicos#websites" className="hover:text-white transition-colors">Websites & Landing Pages</Link></li>
              <li><Link href="/servicos#software" className="hover:text-white transition-colors">Sistemas Web</Link></li>
              <li><Link href="/servicos#uiux" className="hover:text-white transition-colors">UI/UX Design</Link></li>
              <li><Link href="/servicos#automacao" className="hover:text-white transition-colors">Automação de Processos</Link></li>
              <li><Link href="/digital-care" className="hover:text-white transition-colors">Digital Care</Link></li>
            </ul>
          </div>

          {/* Coluna 4: Contato & Redes */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-200 mb-4">
              Contato
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:contato.anthonypereira@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  contato.anthonypereira@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/pereiraanthony.co"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram (@pereiraanthony.co) ↗
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/contato"
                  className="text-zinc-200 underline underline-offset-4 hover:text-white transition-colors"
                >
                  Iniciar um projeto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Base do Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {year} Pereira Anthony Co. | Technologies. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacidade" className="hover:text-zinc-300 transition-colors">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
