import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projectsData } from '@/data/projects';

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back to Projects */}
        <Link
          href="/projetos"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Cabeçalho do Projeto */}
        <div className="border-b border-zinc-900 pb-12 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 text-xs uppercase tracking-widest bg-zinc-900 border border-zinc-800 text-zinc-300">
              {project.category}
            </span>
            {project.isConcept && (
              <span className="px-3 py-1 text-xs uppercase tracking-widest bg-zinc-950 border border-zinc-800 text-zinc-400">
                Concept Project / Demonstração
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            {project.title}
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl">{project.shortDescription}</p>

          {/* Botões principais exigidos */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors rounded-sm inline-flex items-center gap-2"
              >
                Live Preview <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="px-6 py-3 border border-zinc-800 bg-zinc-900/40 text-zinc-500 text-sm rounded-sm">
                Live Preview — Em desenvolvimento
              </span>
            )}

            <a
              href="#case-study"
              className="px-6 py-3 border border-zinc-700 text-zinc-200 font-medium text-sm hover:border-zinc-400 transition-colors rounded-sm"
            >
              Case Study
            </a>
          </div>
        </div>

        {/* Tela / Mockup ilustrativo */}
        <div className="my-12 border border-zinc-800 bg-zinc-900/40 p-6 sm:p-10">
          <div className="border border-zinc-800 bg-zinc-950 p-6 sm:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="text-xs font-mono text-zinc-500">
                {project.demoUrl || `demo.pereiraanthony.com/${project.slug}`}
              </span>
            </div>
            <div className="py-8 text-center space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Ambiente Demonstrativo
              </p>
              <h2 className="text-2xl font-medium text-zinc-200">{project.subtitle}</h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Projeto conceitual desenvolvido pela Pereira Anthony Co. para demonstração de arquitetura visual, fluxos de navegação e engenharia de interface.
              </p>
            </div>
          </div>
        </div>

        {/* Detalhamento do Estudo de Caso */}
        <div id="case-study" className="space-y-12 pt-6 scroll-mt-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-7 border border-zinc-800/80 bg-zinc-900/10 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                01. Contexto & Problema
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">{project.context}</p>
            </div>

            <div className="p-7 border border-zinc-800/80 bg-zinc-900/10 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                02. Objetivo
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">{project.objective}</p>
            </div>

            <div className="p-7 border border-zinc-800/80 bg-zinc-900/10 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                03. Conceito
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">{project.concept}</p>
            </div>

            <div className="p-7 border border-zinc-800/80 bg-zinc-900/10 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                04. Decisões de Design
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">{project.designDecisions}</p>
            </div>
          </div>

          {/* Funcionalidades & Tecnologias */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
            <div className="md:col-span-8 p-8 border border-zinc-800 bg-zinc-950">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-6">
                Funcionalidades Demonstrativas
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 size={16} className="text-zinc-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 p-8 border border-zinc-800 bg-zinc-950 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">
                  Tecnologias
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-zinc-900">
                <p className="text-xs text-zinc-500 mb-3">
                  Deseja uma solução semelhante para sua empresa?
                </p>
                <Link
                  href="/contato"
                  className="block text-center px-4 py-2.5 bg-zinc-100 text-zinc-950 text-xs font-semibold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  Solicitar orçamento
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}