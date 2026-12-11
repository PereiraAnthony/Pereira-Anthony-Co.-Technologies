import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata = {
  title: 'Serviços',
  description: 'Websites, sistemas web, UI/UX design, automação e Digital Care.',
};

const serviceCategories = [
  {
    id: 'websites',
    title: 'Websites & Landing Pages',
    tagline: 'Sites institucionais, páginas comerciais e portfólios de alta performance.',
    whatIs: 'Desenvolvimento de plataformas web modernas, responsivas e otimizadas para mecanismos de busca (SEO), projetadas para apresentar sua marca com autoridade.',
    forWhom: 'Empresas, escritórios, consultorias e negócios que precisam fortalecer sua presença institucional ou lançar ofertas comerciais.',
    problemsSolved: 'Sites lentos, desatualizados, difíceis de navegar no celular ou que não transmitem credibilidade profissional.',
    deliverables: ['Design responsivo (Mobile, Tablet e Desktop)', 'Otimização de velocidade e SEO técnico', 'Configuração de domínio, SSL e hospedagem', 'Código-fonte limpo e documentado'],
    howToHire: 'Após uma reunião breve de alinhamento, definimos o mapa de páginas e enviamos uma proposta fechada com prazo e etapas.',
  },
  {
    id: 'software',
    title: 'Software Development',
    tagline: 'Sistemas web personalizados, dashboards e ferramentas administrativas.',
    whatIs: 'Engenharia de aplicações web sob medida para centralizar dados, gerenciar operações internas ou criar produtos digitais próprios.',
    forWhom: 'Empresas que superaram o limite das planilhas manuais e precisam de fluxos digitais próprios e seguros.',
    problemsSolved: 'Retrabalho operacional, dados espalhados em múltiplas ferramentas e falta de visibilidade sobre indicadores.',
    deliverables: ['Arquitetura de banco de dados e API', 'Painéis administrativos e controle de acesso', 'Relatórios e dashboards interativos', 'Testes funcionais e implantação'],
    howToHire: 'Iniciamos com uma etapa de Discovery para mapear regras de negócio e entregamos o escopo modularizado.',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    tagline: 'Planejamento de interfaces, prototipação e experiência do usuário.',
    whatIs: 'Estruturação visual e funcional de produtos digitais antes ou durante o desenvolvimento, garantindo clareza e facilidade de uso.',
    forWhom: 'Startups, empresas de software e negócios que desejam validar interfaces ou modernizar sistemas existentes.',
    problemsSolved: 'Interfaces confusas, alta taxa de abandono de usuários e inconsistência visual entre telas.',
    deliverables: ['Arquitetura de informação e fluxos de usuário', 'Wireframes e protótipos navegáveis', 'Design System (tipografia, cores e componentes)', 'Guia de especificação para desenvolvimento'],
    howToHire: 'Contratado de forma independente ou integrado ao desenvolvimento completo do sistema.',
  },
  {
    id: 'automacao',
    title: 'Automation',
    tagline: 'Automação de processos digitais e integração de ferramentas.',
    whatIs: 'Conexão inteligente entre formulários, CRMs, planilhas, e-mails e sistemas internos, conforme viabilidade técnica de cada plataforma.',
    forWhom: 'Equipes enxutas que gastam horas copiando dados entre sistemas ou respondendo triagens manuais.',
    problemsSolved: 'Gargalos operacionais, falhas humanas em cadastros repetitivos e lentidão no atendimento inicial.',
    deliverables: ['Mapeamento do fluxo automatizado', 'Integrações via APIs ou webhooks', 'Logs de monitoramento de execução', 'Documentação de uso para a equipe'],
    howToHire: 'Avaliamos as ferramentas que você já utiliza e propomos uma implementação pontual de alto retorno.',
  },
  {
    id: 'digital-care',
    title: 'Digital Care',
    tagline: 'Manutenção, segurança e evolução contínua de websites e sistemas.',
    whatIs: 'Acompanhamento técnico recorrente para garantir que seu site ou sistema permaneça estável, atualizado e em constante aprimoramento.',
    forWhom: 'Clientes que desejam tranquilidade técnica sem precisar contratar uma equipe interna de TI.',
    problemsSolved: 'Abandono técnico pós-lançamento, vulnerabilidades por falta de atualização e demora para realizar pequenos ajustes.',
    deliverables: ['Atualizações de dependências e segurança', 'Backups periódicos programados', 'Correção de bugs e pequenos ajustes', 'Banco de horas para melhorias evolutivas'],
    howToHire: 'Modalidade mensal contratada após a entrega do projeto ou mediante auditoria técnica prévia.',
  },
];

export default function ServicosPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pb-20 border-b border-zinc-900">
        <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Serviços & Capacidades
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight text-white max-w-3xl leading-tight">
          Digital solutions built around your business.
        </h1>
        <p className="mt-6 text-lg text-zinc-400 max-w-2xl leading-relaxed">
          Estruturamos cada entrega de acordo com a maturidade e os objetivos da sua empresa — da presença institucional à engenharia de sistemas sob medida.
        </p>
      </section>

      {/* Lista detalhada de categorias */}
      <section className="max-w-7xl mx-auto px-6 divide-y divide-zinc-900">
        {serviceCategories.map((srv, index) => (
          <div key={srv.id} id={srv.id} className="py-20 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono text-zinc-500">0{index + 1}</span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">{srv.title}</h2>
                <p className="text-zinc-300 font-medium">{srv.tagline}</p>
                <p className="text-sm text-zinc-400 leading-relaxed pt-2">{srv.whatIs}</p>
                <div className="pt-4">
                  <Link
                    href="/contato"
                    className="inline-block px-6 py-3 bg-zinc-100 text-zinc-950 text-xs font-semibold uppercase tracking-wider hover:bg-white transition-colors rounded-sm"
                  >
                    Solicitar orçamento
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 border border-zinc-800/80 bg-zinc-900/20">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Para quem é indicado
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{srv.forWhom}</p>
                </div>

                <div className="p-6 border border-zinc-800/80 bg-zinc-900/20">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Problemas que resolve
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{srv.problemsSolved}</p>
                </div>

                <div className="p-6 border border-zinc-800/80 bg-zinc-900/20">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-3">
                    Entregáveis principais
                  </h3>
                  <ul className="space-y-2">
                    {srv.deliverables.map((item) => (
                      <li key={item} className="text-sm text-zinc-400 flex items-start gap-2">
                        <Check size={16} className="text-zinc-200 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 border border-zinc-800/80 bg-zinc-900/20">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Como contratar
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{srv.howToHire}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}