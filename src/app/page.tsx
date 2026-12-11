import Link from 'next/link';
import {
  ArrowUpRight,
  Globe,
  Code2,
  LayoutTemplate,
  Layers,
  Workflow,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { projectsData } from '@/data/projects';

const services = [
  {
    icon: Globe,
    title: 'Desenvolvimento de websites',
    description: 'Sites institucionais de alta performance com posicionamento sólido e arquitetura escalável.',
    href: '/servicos#websites',
  },
  {
    icon: Code2,
    title: 'Sistemas web e aplicações',
    description: 'Ferramentas administrativas, painéis de gestão e software sob medida para operações digitais.',
    href: '/servicos#software',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing pages',
    description: 'Páginas comerciais focadas em clareza de proposta de valor, velocidade e conversão.',
    href: '/servicos#websites',
  },
  {
    icon: Layers,
    title: 'Interfaces e experiências digitais',
    description: 'Design de produto (UI/UX) orientado à usabilidade, consistência visual e precisão técnica.',
    href: '/servicos#uiux',
  },
  {
    icon: Workflow,
    title: 'Automação de processos',
    description: 'Integração entre ferramentas e fluxos automatizados para reduzir trabalho manual repetitivo.',
    href: '/servicos#automacao',
  },
  {
    icon: ShieldCheck,
    title: 'Manutenção e evolução de sistemas',
    description: 'Acompanhamento técnico contínuo, atualizações de segurança e melhorias evolutivas.',
    href: '/digital-care',
  },
];

const processSteps = [
  { step: '01', title: 'Discovery', desc: 'Diagnóstico de negócio, escopo técnico e objetivos.' },
  { step: '02', title: 'Strategy & Design', desc: 'Arquitetura da informação, protótipos e direção visual.' },
  { step: '03', title: 'Development', desc: 'Engenharia limpa, responsividade e integrações.' },
  { step: '04', title: 'Launch & Evolution', desc: 'Publicação assistida, testes finais e suporte contínuo.' },
];

export default function HomePage() {
  return (
    <div>
      {/* SEÇÃO 2: HERO */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden border-b border-white/[0.06]">
        {/* Fundo com Grid Tecnológico + Glow Radial */}
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-sky-500/[0.07] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-indigo-500/[0.06] rounded-full blur-[110px] pointer-events-none" />

    {/* Elementos geométricos prateados sutis de fundo com imagem do monograma */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-end pr-6">
          <div className="w-[420px] h-[420px] md:w-[560px] md:h-[560px] border border-slate-700/30 bg-gradient-to-br from-slate-800/10 to-transparent rotate-12 flex items-center justify-center">
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-sky-400/15 -rotate-12 flex items-center justify-center backdrop-blur-[2px] overflow-hidden">
              <img
               src="/Pereira-Anthony-Co.-Technologies/monograma.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover opacity-20 mix-blend-lighten select-none"
              />
            </div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-sky-400/20 bg-sky-950/20 text-xs tracking-widest uppercase text-sky-300/90 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              Pereira Anthony Co. | Technologies
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              Engineering Digital Experiences.
            </h1>

            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl leading-relaxed font-normal">
              Desenvolvemos websites, sistemas e experiências digitais sob medida para empresas que desejam evoluir sua presença e operação digital.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projetos"
                className="px-7 py-3.5 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 font-medium text-sm hover:to-white transition-all rounded-sm shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              >
                Conhecer projetos
              </Link>
              <Link
                href="/contato"
                className="px-7 py-3.5 border border-white/15 bg-white/[0.03] text-zinc-200 font-medium text-sm hover:border-sky-400/40 hover:bg-white/[0.06] hover:text-white transition-all rounded-sm"
              >
                Solicitar orçamento
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3: APRESENTAÇÃO INSTITUCIONAL */}
      <section className="py-24 border-b border-white/[0.06] relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
              Posicionamento
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent leading-tight">
              Technology designed to move businesses forward.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-zinc-400 text-base sm:text-lg leading-relaxed">
            <p>
              A <strong className="text-zinc-100 font-medium">Pereira Anthony Co.</strong> é um estúdio de tecnologia dedicado a projetar e construir ativos digitais sólidos. Combinamos engenharia de software, arquitetura de interface e visão estratégica para transformar necessidades operacionais e comerciais em produtos digitais confiáveis.
            </p>
            <p>
              Cada projeto é desenvolvido com rigor técnico, código limpo e foco na longevidade — evitando soluções genéricas e priorizando velocidade, clareza e autonomia para o seu negócio.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: SERVIÇOS */}
      <section className="py-24 border-b border-white/[0.06] bg-gradient-to-b from-slate-900/20 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
                Capacidades
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Soluções digitais completas
              </h2>
            </div>
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-sky-300 transition-colors"
            >
              Ver todos os serviços <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group p-8 premium-card rounded-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-sm border border-sky-400/20 bg-sky-950/30 flex items-center justify-center text-sky-300 group-hover:text-white group-hover:border-sky-400/50 transition-colors mb-6">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-medium text-zinc-100 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center text-xs font-medium text-zinc-400 group-hover:text-sky-300 transition-colors">
                    Explorar serviço <ArrowRight size={14} className="ml-1.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: PROJETOS SELECIONADOS */}
      <section className="py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
                Portfólio & Demonstrações
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Projetos selecionados
              </h2>
            </div>
            <Link
              href="/projetos"
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-sky-300 transition-colors"
            >
              Explorar portfólio completo <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projectsData.map((project, idx) => (
              <div
                key={project.slug}
                className="premium-card rounded-sm flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Mockup / Preview Visual com Gradiente */}
                  <div className="h-52 bg-gradient-to-br from-slate-900 via-[#0b0e14] to-zinc-950 border-b border-white/[0.06] p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-sky-950/40 border border-sky-400/20 text-sky-300">
                        {project.category}
                      </span>
                      {project.isConcept && (
                        <span className="text-[11px] text-zinc-500">Concept Project</span>
                      )}
                    </div>
                    <div className="border border-white/[0.08] bg-[#07090d]/90 p-4 translate-y-2 group-hover:translate-y-0 transition-transform shadow-xl">
                      <div className="flex gap-1.5 mb-3">
                        <span className="w-2 h-2 rounded-full bg-slate-600" />
                        <span className="w-2 h-2 rounded-full bg-slate-700" />
                        <span className="w-2 h-2 rounded-full bg-slate-800" />
                      </div>
                      <p className="text-xs font-mono text-sky-300/80">
                        0{idx + 1} // {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="p-7">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Ações */}
                <div className="px-7 pb-7 pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="px-4 py-2 text-xs font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors rounded-sm"
                  >
                    Ver projeto
                  </Link>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-xs font-medium border border-white/15 text-zinc-200 hover:border-sky-400/40 transition-colors rounded-sm inline-flex items-center gap-1"
                    >
                      Abrir demonstração <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="px-4 py-2 text-xs font-medium border border-white/[0.06] text-zinc-500 rounded-sm cursor-not-allowed">
                      Demo em desenvolvimento
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 6: DIGITAL CARE */}
      <section className="py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-sm border border-sky-400/20 bg-gradient-to-br from-slate-900/90 via-[#0a0d14] to-zinc-950 p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-sky-500/10 rounded-full blur-[90px] pointer-events-none" />
            <div className="relative max-w-2xl space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Acompanhamento Contínuo
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Your digital presence. Always evolving.
              </h2>
              <p className="text-zinc-300/90 leading-relaxed">
                O <strong className="text-white font-medium">Digital Care</strong> é o nosso programa estruturado de manutenção, atualizações técnicas, correções, backups e melhorias evolutivas para manter seu website ou sistema sempre seguro e atualizado após o lançamento.
              </p>
            </div>
            <div className="relative shrink-0">
              <Link
                href="/digital-care"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 font-medium text-sm hover:to-white transition-all rounded-sm shadow-[0_0_25px_rgba(56,189,248,0.18)]"
              >
                Conhecer o Digital Care <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: PROCESSO */}
      <section className="py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/80">
              Método de Trabalho
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Do diagnóstico à evolução contínua
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => (
              <div key={item.step} className="p-7 premium-card rounded-sm">
                <span className="text-xs font-mono text-sky-400">{item.step}</span>
                <h3 className="mt-3 text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 8: CTA FINAL */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08),transparent_70%)] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Let’s build something meaningful.
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Pronto para estruturar o próximo passo digital da sua empresa? Conte-nos sobre seu projeto e receba uma proposta técnica sob medida.
          </p>
          <div className="pt-4">
            <Link
              href="/contato"
              className="inline-block px-8 py-4 bg-gradient-to-b from-white to-zinc-200 text-zinc-950 font-medium text-sm hover:to-white transition-all rounded-sm shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              Iniciar um projeto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
