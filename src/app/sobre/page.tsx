import Link from 'next/link';

export const metadata = {
  title: 'Sobre — Anthony Felipe Pereira da Silva & Pereira Anthony Co.',
  description:
    'Conheça a Pereira Anthony Co. | Technologies e seu fundador Anthony Felipe Pereira da Silva. Estúdio focado em engenharia web, design de interfaces e soluções digitais sob medida.',
};

export default function SobrePage() {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-5xl mx-auto px-6 pb-20 border-b border-white/[0.06]">
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
          Sobre o Estúdio
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
          Pereira Anthony Co. is a technology-focused studio dedicated to building digital experiences, websites and software solutions through thoughtful design and engineering.
        </h1>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20 space-y-16">
        {/* História & Identidade */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
              Identidade & Abordagem
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-zinc-300 leading-relaxed">
            <p>
              A <strong className="text-white font-medium">Pereira Anthony Co. | Technologies</strong> nasceu com o objetivo de unir rigor técnico em desenvolvimento web, estratégia digital e design de interface minimalista em soluções sob medida para empresas em crescimento.
            </p>
            <p className="text-zinc-400">
              Operamos com estrutura enxuta, comunicação direta e compromisso absoluto com transparência: sem promessas infladas, sem burocracia desnecessária e com foco total na qualidade do código e da entrega final.
            </p>
          </div>
        </div>

        {/* Liderança & Responsável Técnico */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10 border-t border-white/[0.06]">
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-sky-400/80">
              Liderança & Engenharia
            </h2>
          </div>
          <div className="md:col-span-8 p-8 premium-card rounded-sm space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Anthony Felipe Pereira da Silva</h3>
              <p className="text-xs uppercase tracking-widest text-sky-400 mt-1">
                Fundador & Desenvolvedor Web • Cuiabá, MT
              </p>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Responsável pela arquitetura técnica, design de interfaces e estratégia digital dos projetos da Pereira Anthony Co. Atua no desenvolvimento de websites institucionais, sistemas web, automação de fluxos e estruturação de presença digital orientada a performance.
            </p>
            <div className="pt-3 flex flex-wrap gap-6 text-xs font-medium text-zinc-400">
              <a
                href="https://www.instagram.com/pereiranthony.co"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram Profissional (@pereiranthony.co) ↗
              </a>
              <a
                href="https://www.instagram.com/zfelipeanthony"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram Pessoal (@zfelipeanthony) ↗
              </a>
            </div>
          </div>
        </div>

        {/* Propósito, Visão e Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-7 premium-card rounded-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
              Propósito
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Capacitar empresas por meio de tecnologia bem projetada, clara e funcional, elevando a forma como operam e se apresentam no ambiente digital.
            </p>
          </div>

          <div className="p-7 premium-card rounded-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
              Visão
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Ser reconhecida pela excelência técnica, sobriedade estética e confiabilidade na construção de ativos digitais duradouros.
            </p>
          </div>

          <div className="p-7 premium-card rounded-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
              Valores
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Clareza na comunicação, código limpo, responsabilidade com prazos, estética funcional e evolução contínua.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Vamos conversar sobre o seu projeto</h3>
            <p className="text-sm text-zinc-400 mt-1">Atendimento remoto estruturado para empresas em todo o Brasil.</p>
          </div>
          <Link
            href="/contato"
            className="px-6 py-3 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 text-sm font-medium hover:to-white transition-all rounded-sm"
          >
            Entrar em contato
          </Link>
        </div>
      </section>
    </div>
  );
}