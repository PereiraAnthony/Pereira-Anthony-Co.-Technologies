import Link from 'next/link';

export const metadata = {
  title: 'Processo',
  description: 'Como estruturamos e desenvolvemos projetos digitais do início ao lançamento.',
};

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Entendimento profundo das necessidades do negócio, objetivos comerciais, público-alvo, requisitos técnicos e definição clara do escopo.',
  },
  {
    num: '02',
    title: 'Planning & Design',
    desc: 'Definição da arquitetura da informação, estrutura de navegação, prototipação de telas e estabelecimento da direção visual.',
  },
  {
    num: '03',
    title: 'Development',
    desc: 'Implementação do código front-end e back-end, integrações necessárias e desenvolvimento das funcionalidades com boas práticas de engenharia.',
  },
  {
    num: '04',
    title: 'Testing',
    desc: 'Testes funcionais rigorosos, verificação de responsividade em diferentes tamanhos de tela, acessibilidade básica e ajustes de performance.',
  },
  {
    num: '05',
    title: 'Launch',
    desc: 'Configuração de domínio, certificado SSL, publicação em ambiente de produção, validação final e entrega oficial do projeto.',
  },
  {
    num: '06',
    title: 'Digital Care',
    desc: 'Possibilidade de acompanhamento contínuo para manutenção preventiva, atualizações de segurança e evolução de novas funcionalidades.',
  },
];

export default function ProcessoPage() {
  return (
    <div className="pb-24">
      <section className="relative pt-32 pb-16 border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[460px] h-[460px] bg-sky-500/[0.07] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-sky-400/20 bg-sky-950/20 text-xs tracking-widest uppercase text-sky-300/90 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            Metodologia
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Processo de Desenvolvimento
          </h1>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl">
            Um fluxo previsível e transparente para garantir que cada etapa seja validada com clareza antes de avançar.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pt-16 space-y-6">
        {steps.map((item) => (
          <div
            key={item.num}
            className="p-8 premium-card rounded-sm flex flex-col sm:flex-row gap-6 sm:items-start"
          >
            <span className="text-2xl font-mono font-semibold text-sky-400 shrink-0">
              {item.num}
            </span>
            <div>
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}

        <div className="pt-10 text-center">
          <Link
            href="/contato"
            className="inline-block px-8 py-3.5 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 font-medium text-sm hover:to-white transition-all rounded-sm shadow-[0_0_25px_rgba(255,255,255,0.15)]"
          >
            Iniciar etapa de Discovery
          </Link>
        </div>
      </section>
    </div>
  );
}
