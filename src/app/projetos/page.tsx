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
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-6 pb-12 border-b border-zinc-900">
        <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Portfólio
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight text-white">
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
              className={`px-4 py-2 text-xs font-medium rounded-sm border transition-colors ${
                activeFilter === filter
                  ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                  : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-zinc-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Grid de Projetos */}
      <section className="max-w-7xl mx-auto px-6 pt-14">
        {filteredProjects.length === 0 ? (
          <div className="p-12 border border-zinc-800 text-center text-zinc-400">
            Nenhum projeto listado diretamente nesta categoria no momento. Explore os projetos conceituais em <button onClick={() => setActiveFilter('Todos')} className="text-white underline">Todos</button>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.slug}
                className="border border-zinc-800 bg-zinc-900/20 flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="h-52 bg-zinc-900 border-b border-zinc-800 p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-zinc-950 border border-zinc-800 text-zinc-300">
                        {project.category}
                      </span>
                      {project.isConcept && (
                        <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                          Demonstração Conceitual
                        </span>
                      )}
                    </div>
                    <div className="border border-zinc-800 bg-zinc-950 p-4">
                      <p className="text-xs font-mono text-zinc-400">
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
                          className="text-[11px] px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400"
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
                    className="px-4 py-2 text-xs font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors rounded-sm"
                  >
                    Ver estudo de caso
                  </Link>
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-xs font-medium border border-zinc-700 text-zinc-200 hover:border-zinc-400 transition-colors rounded-sm inline-flex items-center gap-1"
                    >
                      Abrir site <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="px-4 py-2 text-xs font-medium border border-zinc-800 text-zinc-500 rounded-sm">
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