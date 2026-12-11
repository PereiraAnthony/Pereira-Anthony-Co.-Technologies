import Link from 'next/link';

export const metadata = {
  title: 'FAQ',
  description: 'Perguntas frequentes sobre desenvolvimento, prazos, código-fonte e manutenção.',
};

const faqs = [
  {
    q: 'Que tipos de projetos vocês desenvolvem?',
    a: 'Desenvolvemos websites institucionais, landing pages de alta conversão, sistemas web sob medida, dashboards administrativos, interfaces (UI/UX) e automações de fluxos digitais.',
  },
  {
    q: 'Trabalham com empresas pequenas?',
    a: 'Sim. Atendemos desde pequenas empresas e profissionais estruturando sua primeira presença digital profissional até negócios em expansão que precisam de sistemas internos.',
  },
  {
    q: 'Como funciona o orçamento?',
    a: 'Após entender sua necessidade na etapa de contato, definimos o escopo técnico e enviamos uma proposta detalhada com valor fechado, etapas de entrega e condições de pagamento.',
  },
  {
    q: 'Quanto tempo demora um projeto?',
    a: 'Landing pages e websites institucionais costumam levar entre 2 e 4 semanas. Sistemas web personalizados variam conforme a complexidade das funcionalidades mapeadas.',
  },
  {
    q: 'É possível contratar manutenção?',
    a: 'Sim, por meio do nosso programa Digital Care, oferecemos planos mensais de atualizações técnicas, backups, correções e melhorias contínuas.',
  },
  {
    q: 'O cliente recebe o código-fonte?',
    a: 'Sim. Após a conclusão e quitação do projeto, todo o código-fonte desenvolvido sob medida pertence ao cliente e é entregue com documentação básica.',
  },
  {
    q: 'Como funciona a hospedagem?',
    a: 'Configuramos o projeto em plataformas modernas de nuvem (como Vercel, Netlify ou VPS) diretamente em contas sob propriedade e controle da sua empresa.',
  },
  {
    q: 'Vocês trabalham remotamente?',
    a: 'Sim, operamos de forma 100% remota com reuniões online de alinhamento e acompanhamento transparente de cada etapa.',
  },
  {
    q: 'Posso solicitar melhorias posteriormente?',
    a: 'Com certeza. Os projetos são construídos com arquitetura modular justamente para permitir novas páginas, integrações ou funcionalidades no futuro.',
  },
];

export default function FaqPage() {
  return (
    <div className="pb-24">
      <section className="relative pt-32 pb-12 border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-[440px] h-[440px] bg-sky-500/[0.07] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-sky-400/20 bg-sky-950/20 text-xs tracking-widest uppercase text-sky-300/90 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            Dúvidas Frequentes
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            FAQ
          </h1>
          <p className="mt-4 text-zinc-400">
            Respostas diretas sobre nossa forma de trabalho, propriedade intelectual e entregas.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pt-12">
        <div className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
          {faqs.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex items-center justify-between cursor-pointer list-none text-base sm:text-lg font-medium text-zinc-100 group-hover:text-sky-300 transition-colors">
                <span>{item.q}</span>
                <span className="text-sky-400 group-open:rotate-45 transition-transform text-xl ml-4">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed pr-8">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-14 p-8 premium-card rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-300">Ainda tem alguma dúvida específica sobre seu projeto?</p>
          <Link
            href="/contato"
            className="px-6 py-2.5 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 text-xs font-semibold uppercase tracking-wider hover:to-white transition-all rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.12)]"
          >
            Falar conosco
          </Link>
        </div>
      </div>
    </div>
  );
}
