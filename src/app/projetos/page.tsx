'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/projects';

const filters = ['Todos', 'Websites', 'Software', 'E-commerce', 'Interfaces', 'Conceitos'];

export default function ProjetosPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'Todos') return true;
    if (activeFilter === 'Conceitos') return project.isConcept;
    return project.category === activeFilter;
  });

  return (
    <div className="pb-24">
      <section className="relative pt-32 pb-12 border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-[460px] h-[460px] bg-sky-500/[0.07] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-sky-400/20 bg-sky-950/20 text-xs tracking-widest uppercase text-sky-300/90 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            Portfólio
          </div>
          <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Projetos & Estudos de Caso
          </h1>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl">
            Arquiteturas demonstrativas e estudos técnicos desenvolvidos para ilustrar padrões de engenharia, interface e experiência digital da Pereira Anthony Co.
          </p>

          {/* Barra de Filtros */}
          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-medium rounded-sm border transition-all ${
                  activeFilter === filter
                    ? 'bg-gradient-to-b from-white to-zinc-200 text-zinc-950 border-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                    : 'bg-white/[0.02] text-zinc-400 border-white/[0.08] hover:border-sky-400/40 hover:text-zinc-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Projetos */}
      <section className="max-w-7xl mx-auto px-6 pt-14">
        {filteredProjects.length === 0 ? (
          <div className="p-12 premium-card rounded-sm text-center text-zinc-400">
            Nenhum projeto listado diretamente nesta categoria no momento. Explore os projetos conceituais em{' '}
            <button onClick={() => setActiveFilter('Todos')} className="text-sky-400 underline">
              Todos
            </button>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.slug}
                className="premium-card rounded-sm flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="h-52 bg-gradient-to-br from-slate-900 via-[#0b0e14] to-zinc-950 border-b border-white/[0.06] p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-sky-950/40 border border-sky-400/20 text-sky-300">
                        {project.category}
                      </span>
                      {project.isConcept && (
                        <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                          Demonstração Conceitual
                        </span>
                      )}
                    </div>
                    <div className="border border-white/[0.08] bg-[#07090d]/90 p-4 translate-y-2 group-hover:translate-y-0 transition-transform shadow-xl">
                      <div className="flex gap-1.5 mb-3">
                        <span className="w-2 h-2 rounded-full bg-slate-600" />
                        <span className="w-2 h-2 rounded-full bg-slate-700" />
                        <span className="w-2 h-2 rounded-full bg-slate-800" />
                      </div>
                      <p className="text-xs font-mono text-sky-300/80">
                        PRJ-0{idx + 1} // {project.title.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-7 space-y-4">
                    <h2 className="text-xl font-semibold text-white">{project.title}</h2>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2 py-0.5 bg-white/[0.03] border border-white/[0.08] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Botões */}
                <div className="px-7 pb-7 pt-2 flex flex-wrap gap-3">
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="px-4 py-2 text-xs font-medium bg-gradient-to-b from-white to-zinc-200 text-zinc-950 hover:to-white transition-all rounded-sm"
                  >
                    Ver estudo de caso
                  </Link>
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-xs font-medium border border-white/15 text-zinc-200 hover:border-sky-400/40 transition-colors rounded-sm inline-flex items-center gap-1"
                    >
                      Abrir site <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="px-4 py-2 text-xs font-medium border border-white/[0.06] text-zinc-500 rounded-sm">
                      Em desenvolvimento
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
