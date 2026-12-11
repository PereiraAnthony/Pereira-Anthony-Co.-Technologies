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
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pb-20 border-b border-zinc-900">
        <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Serviço Recorrente
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight text-white">
          Digital Care
        </h1>
        <p className="mt-6 text-xl text-zinc-300 max-w-2xl">
          Your digital presence. Always evolving.
        </p>
        <p className="mt-4 text-base text-zinc-400 max-w-2xl leading-relaxed">
          Softwares e websites não são estáticos. O Digital Care garante que sua operação digital continue rápida, segura e alinhada às mudanças do seu negócio após o lançamento.
        </p>
      </section>

      {/* O que está incluído */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b border-zinc-900">
        <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-12">
          O que está incluído no acompanhamento
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {includedItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-7 border border-zinc-800 bg-zinc-900/20">
                <Icon size={22} className="text-zinc-200 mb-5" strokeWidth={1.5} />
                <h3 className="text-base font-medium text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modalidades */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b border-zinc-900">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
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
              className={`p-8 border flex flex-col justify-between ${
                plan.highlighted
                  ? 'border-zinc-500 bg-zinc-900/40'
                  : 'border-zinc-800 bg-zinc-950'
              }`}
            >
              <div>
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                <p className="text-xs text-zinc-400 mt-1 mb-6">{plan.target}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check size={16} className="text-zinc-200 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contato"
                className={`block text-center py-3 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                  plan.highlighted
                    ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                    : 'border border-zinc-700 text-zinc-200 hover:border-zinc-400'
                }`}
              >
                Solicitar proposta
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona & Para quem é */}
      <section className="max-w-7xl mx-auto px-6 pt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Como funciona na prática</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Você recebe um canal direto para registrar solicitações de ajuste, relatórios periódicos de manutenção e acompanhamento transparente das horas utilizadas no mês — sem surpresas na fatura.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Para quem é indicado</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Empresas que acabaram de lançar um projeto conosco ou que já possuem um website/sistema moderno e precisam de um parceiro técnico confiável para mantê-lo evoluindo.
          </p>
        </div>
      </section>
    </div>
  );
}