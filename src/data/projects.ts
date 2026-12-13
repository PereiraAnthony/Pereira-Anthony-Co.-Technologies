export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Software' | 'Websites' | 'E-commerce' | 'Interfaces' | 'Conceitos';
  shortDescription: string;
  demoUrl: string; // <-- ADICIONE O LINK DA DEMONSTRAÇÃO AQUI FUTURAMENTE (ex: "https://demo.pereiraanthony.com/digital-care")
  isConcept: boolean;
  technologies: string[];
  context: string;
  objective: string;
  concept: string;
  designDecisions: string;
  features: string[];
}

export const projectsData: Project[] = [
  {
    slug: 'digital-care',
    title: 'Digital Care',
    subtitle: 'Digital maintenance & care platform',
    category: 'Software',
    shortDescription: 'Plataforma conceitual para monitoramento, gestão de manutenção contínua e histórico de solicitações digitais.',
    demoUrl: 'https://pereiraanthony.github.io/Pereira-Digital-Care/', // <-- COLE O LINK AQUI QUANDO ESTIVER PRONTO
    isConcept: true,
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Dashboard UI'],
    context: 'Empresas frequentemente perdem visibilidade sobre o status técnico, atualizações e saúde de seus ativos digitais após o lançamento.',
    objective: 'Demonstrar uma interface centralizada onde clientes acompanham a manutenção contínua e abrem chamados técnicos com transparência.',
    concept: 'Um portal minimalista de operação contínua, focado em clareza de status, histórico rastreável e controle de planos.',
    designDecisions: 'Uso de paleta escura com indicadores semânticos discretos para status operacional, priorizando leitura rápida sem poluição visual.',
    features: [
      'Dashboard de serviços ativos',
      'Monitoramento de status de websites',
      'Registro de atualizações e manutenções realizadas',
      'Histórico completo de solicitações',
      'Abertura rápida de suporte técnico',
      'Gestão transparente de planos e escopo',
    ],
  },
  {
    slug: 'business-dashboard',
    title: 'Business Intelligence Dashboard',
    subtitle: 'Operational analytics & client management interface',
    category: 'Interfaces',
    shortDescription: 'A conceptual analytics interface designed to centralize business information and simplify decision-making.',
    demoUrl: '', // <-- COLE O LINK AQUI QUANDO ESTIVER PRONTO
    isConcept: true,
    technologies: ['React', 'TypeScript', 'Data Visualization', 'Responsive Grid'],
    context: 'Gestores de pequenas e médias empresas lidam com dados fragmentados em múltiplas planilhas e ferramentas desconexas.',
    objective: 'Mostrar a capacidade da Pereira Anthony Co. de construir sistemas administrativos intuitivos, rápidos e orientados a dados.',
    concept: 'Painel executivo modular que transforma métricas operacionais e cadastros de clientes em visualizações acionáveis.',
    designDecisions: 'Hierarquia tipográfica rigorosa, tabelas filtráveis de alta densidade e cartões de KPI com bordas sutis em grafite.',
    features: [
      'Indicadores-chave de desempenho (KPIs)',
      'Gráficos comparativos de receita e operação',
      'Módulo de gestão de clientes',
      'Exportação e visualização de relatórios',
      'Tabelas dinâmicas com filtros avançados',
      'Layout 100% responsivo para desktop e tablet',
    ],
  },
  {
    slug: 'ecommerce-experience',
    title: 'E-commerce Experience',
    subtitle: 'Modern digital storefront & checkout architecture',
    category: 'E-commerce',
    shortDescription: 'Experiência comercial de alta performance com catálogo fluido, busca instantânea e fluxo de checkout otimizado.',
    demoUrl: '', // <-- COLE O LINK AQUI QUANDO ESTIVER PRONTO
    isConcept: true,
    technologies: ['Next.js', 'State Management', 'UX Architecture', 'Tailwind CSS'],
    context: 'Lojas virtuais genéricas sofrem com lentidão e fricção na jornada de compra, especialmente em dispositivos móveis.',
    objective: 'Demonstrar o desenvolvimento de interfaces comerciais rápidas, elegantes e focadas em conversão.',
    concept: 'Vitrine digital editorial que equilibra apresentação visual de produtos com velocidade de navegação e carrinho interativo.',
    designDecisions: 'Navegação limpa sem distrações, gaveta de carrinho lateral instantânea e checkout em etapas claras.',
    features: [
      'Página inicial editorial de loja',
      'Catálogo organizado por categorias',
      'Busca e filtragem em tempo real',
      'Página de produto detalhada',
      'Carrinho de compras demonstrativo interativo',
      'Fluxo de checkout visual completo',
    ],
  },
];
