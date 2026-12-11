import Link from 'next/link';
import { Check, Shield, RefreshCw, Wrench, HardDrive } from 'lucide-react';

export const metadata = {
  title: 'Digital Care',
  description: 'Manutenção, segurança e evolução contínua para websites e sistemas.',
};

const includedItems = [
  { icon: RefreshCw, title: 'Atualizações Técnicas', desc: 'Atualização periódica de bibliotecas, dependências e compatibilidade de navegadores.' },
  { icon: Wrench, title: 'Correção de Bugs', desc: 'Diagnóstico e resolução de falhas técnicas ou comportamentos inesperados.' },
  { icon: HardDrive, title: 'Backups Programados', desc: 'Cópias de segurança regulares do código e configurações críticas.' },
  { icon: Shield, title: 'Otimizações & Ajustes', desc: 'Pequenas alterações de conteúdo, ajustes de performance e melhorias contínuas.' },
];

const plans = [
  {
    name: 'Essential Care',
    target: 'Para websites institucionais e landing pages',
    features: [
      'Atualizações técnicas mensais',
      'Backup periódico de segurança',
      'Correção de falhas técnicas',
      'Até 2h/mês para pequenas alterações',
      'Suporte via e-mail em horário comercial',
    ],
  },
  {
    name: 'Growth & Systems Care',
    target: 'Para sistemas web, plataformas e operações ativas',
    highlighted: true,
    features: [
      'Atualizações preventivas quinzenais',
      'Rotina automatizada de backups',
      'Prioridade na correção de bugs',
      'Até 6h/mês para evolução de funcionalidades',
      'Relatório mensal de atividades técnicas',
    ],
  },
];

export default function DigitalCarePage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative pt-32 pb-20 border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[480px] h-[480px] bg-sky-500/[0.07] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-sky-400/20 bg-sky-950/20 text-xs tracking-widest uppercase text-sky-300/90 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            Serviço Recorrente
          </div>
          <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Digital Care
          </h1>
          <p className="mt-6 text-xl text-sky-300/90 max-w-2xl">
            Your digital presence. Always evolving.
          </p>
          <p className="mt-4 text-base text-zinc-400 max-w-2xl leading-relaxed">
            Softwares e websites não são estáticos. O Digital Care garante que sua operação digital continue rápida, segura e alinhada às mudanças do seu negócio após o lançamento.
          </p>
        </div>
      </section>

      {/* O que está incluído */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
          Cobertura Técnica
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-white mb-12">
          O que está incluído no acompanhamento
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {includedItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-7 premium-card rounded-sm group">
                <div className="w-10 h-10 rounded-sm border border-sky-400/20 bg-sky-950/30 flex items-center justify-center text-sky-300 group-hover:text-white group-hover:border-sky-400/50 transition-colors mb-5">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-medium text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modalidades */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b border-white/[0.06]">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
            Planos Mensais
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-white">
            Modalidades de acompanhamento
          </h2>
          <p className="mt-3 text-zinc-400 text-sm">
            Planos flexíveis sem fidelidade abusiva, dimensionados conforme o porte técnico do seu projeto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 premium-card rounded-sm flex flex-col justify-between ${
                plan.highlighted ? 'border-sky-400/35' : ''
              }`}
            >
              <div>
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                <p className="text-xs text-sky-400/80 mt-1 mb-6">{plan.target}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check size={16} className="text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contato"
                className={`block text-center py-3 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-white to-zinc-200 text-zinc-950 hover:to-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                    : 'border border-white/15 bg-white/[0.03] text-zinc-200 hover:border-sky-400/40 hover:text-white'
                }`}
              >
                Solicitar proposta
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona & Para quem é */}
      <section className="max-w-7xl mx-auto px-6 pt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 premium-card rounded-sm space-y-4">
          <h3 className="text-xl font-semibold text-white">Como funciona na prática</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Você recebe um canal direto para registrar solicitações de ajuste, relatórios periódicos de manutenção e acompanhamento transparente das horas utilizadas no mês — sem surpresas na fatura.
          </p>
        </div>
        <div className="p-8 premium-card rounded-sm space-y-4">
          <h3 className="text-xl font-semibold text-white">Para quem é indicado</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Empresas que acabaram de lançar um projeto conosco ou que já possuem um website/sistema moderno e precisam de um parceiro técnico confiável para mantê-lo evoluindo.
          </p>
        </div>
      </section>
    </div>
  );
}
