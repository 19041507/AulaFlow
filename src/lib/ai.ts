export type AiRecommendations = {
  complementaryContents: string[];
  relatedTopics: string[];
  recommendedTags: string[];
  supportResources: string[];
};

type RecommendationProfile = AiRecommendations & {
  area: string;
  keywords: string[];
  methodology: string[];
};

type TopicRule = Partial<AiRecommendations> & {
  label: string;
  keywords: string[];
};

const profiles: RecommendationProfile[] = [
  {
    area: "Redes",
    keywords: ["redes", "rede", "ip", "roteamento", "ospf", "tcp", "udp", "dns", "sub-rede", "subrede", "switch", "router", "cisco", "gateway", "vlan", "dhcp"],
    complementaryContents: [
      "Fundamentos de endereçamento IP, máscara de rede e gateway",
      "Diferenças entre roteamento estático e roteamento dinâmico",
      "Leitura e interpretação de tabelas de roteamento",
      "Comparação entre protocolos RIP, OSPF e BGP",
      "Estudo de caso com topologia de rede segmentada",
    ],
    relatedTopics: ["Modelo OSI", "TCP/IP", "Subnetting", "VLANs", "Segurança em redes"],
    recommendedTags: ["redes", "roteamento", "infraestrutura"],
    supportResources: ["Diagrama de topologia", "Simulação no Cisco Packet Tracer", "Checklist de configuração", "Lista prática de subnetting"],
    methodology: ["Demonstração guiada em topologia simples", "Atividade prática com análise de pacotes", "Miniestudo de caso com falha de conectividade"],
  },
  {
    area: "Programação",
    keywords: ["programacao", "programação", "algoritmo", "javascript", "typescript", "python", "java", "funcao", "função", "variavel", "array", "loop", "react", "next", "api", "frontend", "backend"],
    complementaryContents: [
      "Revisão de lógica de programação e decomposição de problemas",
      "Estruturas condicionais, repetições e funções aplicadas",
      "Exemplos de entrada, processamento e saída",
      "Boas práticas de organização e nomeação de código",
      "Leitura de erros e depuração orientada",
    ],
    relatedTopics: ["Algoritmos", "Estruturas de dados", "Funções", "Debugging", "Boas práticas"],
    recommendedTags: ["programacao", "logica", "codigo"],
    supportResources: ["Exercícios práticos", "Fluxograma do problema", "Repositório com exemplos", "Desafio de implementação guiado"],
    methodology: ["Code along com explicação passo a passo", "Desafio incremental em três níveis", "Correção coletiva usando casos de teste"],
  },
  {
    area: "Banco de Dados",
    keywords: ["banco", "dados", "sql", "postgres", "postgresql", "mysql", "sqlite", "modelagem", "tabela", "relacionamento", "prisma", "query", "select", "join", "normalizacao"],
    complementaryContents: [
      "Modelagem conceitual, lógica e física de dados",
      "Relacionamentos, cardinalidade e integridade referencial",
      "Consultas SQL com filtros, ordenação, agrupamento e junções",
      "Normalização e identificação de redundâncias",
      "Exemplo prático com PostgreSQL e Prisma ORM",
    ],
    relatedTopics: ["SQL", "DER", "Chaves primárias", "Relacionamentos", "Normalização"],
    recommendedTags: ["banco-de-dados", "sql", "modelagem"],
    supportResources: ["Diagrama entidade-relacionamento", "Scripts SQL", "Base de dados de exemplo", "Roteiro de consultas"],
    methodology: ["Construção de DER a partir de cenário real", "Laboratório com consultas progressivas", "Revisão de erros comuns de modelagem"],
  },
  {
    area: "Matemática",
    keywords: ["matematica", "matemática", "equacao", "equação", "funcao", "função", "geometria", "estatistica", "estatística", "probabilidade", "fracao", "fração", "porcentagem"],
    complementaryContents: [
      "Revisão dos pré-requisitos necessários para o tema",
      "Resolução passo a passo com justificativa de cada etapa",
      "Aplicações do conteúdo em situações reais",
      "Exercícios progressivos por nível de dificuldade",
      "Estratégias para interpretação de enunciados",
    ],
    relatedTopics: ["Raciocínio lógico", "Resolução de problemas", "Aplicações práticas", "Interpretação", "Cálculo"],
    recommendedTags: ["matematica", "exercicios", "raciocinio"],
    supportResources: ["Lista graduada de exercícios", "Quadro de fórmulas", "Gráficos ilustrativos", "Atividade em dupla"],
    methodology: ["Exemplo resolvido antes da prática individual", "Correção comentada de erros recorrentes", "Problema contextualizado para fechamento"],
  },
  {
    area: "Engenharia de Software",
    keywords: ["engenharia", "software", "requisitos", "uml", "caso de uso", "scrum", "agil", "ágil", "kanban", "arquitetura", "projeto", "manutencao", "manutenção"],
    complementaryContents: [
      "Levantamento e documentação de requisitos funcionais e não funcionais",
      "Comparação entre processos tradicionais e métodos ágeis",
      "Modelagem UML aplicada ao problema do sistema",
      "Critérios de aceitação e regras de negócio",
      "Versionamento, organização de projeto e manutenção evolutiva",
    ],
    relatedTopics: ["Requisitos", "UML", "Scrum", "Kanban", "Arquitetura de software"],
    recommendedTags: ["engenharia-de-software", "requisitos", "uml"],
    supportResources: ["Diagrama de casos de uso", "Backlog de exemplo", "Template de requisitos", "Mapa de processo"],
    methodology: ["Análise de cenário real", "Oficina curta de requisitos", "Revisão em grupo de critérios de aceitação"],
  },
  {
    area: "Sistemas Operacionais",
    keywords: ["sistema operacional", "sistemas operacionais", "processo", "thread", "memoria", "memória", "linux", "kernel", "arquivo", "escalonamento", "cpu"],
    complementaryContents: [
      "Conceitos de processos, threads e estados de execução",
      "Gerenciamento de memória e sistemas de arquivos",
      "Escalonamento de CPU com exemplos visuais",
      "Permissões e comandos básicos no Linux",
      "Comparação entre sistemas operacionais em cenários reais",
    ],
    relatedTopics: ["Processos", "Threads", "Memória", "Kernel", "Sistemas de arquivos"],
    recommendedTags: ["sistemas-operacionais", "linux", "processos"],
    supportResources: ["Demonstração em terminal", "Tabela comparativa", "Exercícios de comandos", "Simulador de escalonamento"],
    methodology: ["Demonstração com terminal", "Simulação de fila de processos", "Atividade prática de permissões"],
  },
  {
    area: "Segurança da Informação",
    keywords: ["seguranca", "segurança", "criptografia", "firewall", "vulnerabilidade", "ataque", "lgpd", "senha", "hash", "autenticacao", "autenticação", "phishing"],
    complementaryContents: [
      "Princípios de confidencialidade, integridade e disponibilidade",
      "Boas práticas de autenticação, senhas e controle de acesso",
      "Conceitos de criptografia, hash e proteção de dados",
      "Vulnerabilidades comuns em aplicações web",
      "Noções de LGPD e responsabilidade no tratamento de dados",
    ],
    relatedTopics: ["Criptografia", "Autenticação", "Firewall", "LGPD", "Vulnerabilidades"],
    recommendedTags: ["seguranca", "criptografia", "lgpd"],
    supportResources: ["Checklist de segurança", "Estudo de caso", "Mapa de ameaças", "Demonstração controlada"],
    methodology: ["Análise de incidente fictício", "Checklist aplicado a um sistema real", "Discussão orientada sobre riscos"],
  },
  {
    area: "Inteligência Artificial",
    keywords: ["inteligencia artificial", "inteligência artificial", "ia", "machine learning", "aprendizado", "modelo", "prompt", "llm", "neural", "generativa"],
    complementaryContents: [
      "Diferença entre IA, Machine Learning, Deep Learning e IA generativa",
      "Exemplos práticos de uso de modelos de linguagem",
      "Limitações, vieses e cuidados éticos em aplicações de IA",
      "Criação de prompts claros e avaliação de respostas",
      "Aplicações de IA no contexto educacional",
    ],
    relatedTopics: ["Machine Learning", "LLMs", "Prompt engineering", "Ética em IA", "Automação"],
    recommendedTags: ["ia", "machine-learning", "prompts"],
    supportResources: ["Demonstração prática", "Quadro comparativo", "Estudo de caso", "Atividade de criação de prompts"],
    methodology: ["Comparação de respostas geradas", "Criação de prompt em duplas", "Discussão sobre limites e qualidade da resposta"],
  },
];

const humanitiesProfiles: RecommendationProfile[] = [
  {
    area: "Português",
    keywords: ["portugues", "português", "redacao", "redação", "gramatica", "gramática", "interpretacao", "interpretação", "texto", "literatura"],
    complementaryContents: ["Leitura e interpretação de textos", "Coesão e coerência textual", "Produção textual com critérios claros", "Análise de exemplos e reescrita orientada", "Revisão gramatical aplicada ao texto"],
    relatedTopics: ["Interpretação", "Gramática", "Redação", "Literatura", "Coesão textual"],
    recommendedTags: ["portugues", "redacao", "interpretacao"],
    supportResources: ["Texto-base", "Rubrica de correção", "Atividade de reescrita", "Mapa de ideias"],
    methodology: ["Leitura guiada", "Reescrita com feedback", "Correção por rubrica"],
  },
  {
    area: "História",
    keywords: ["historia", "história", "idade media", "idade média", "brasil", "revolucao", "revolução", "guerra", "colonial", "republica", "república"],
    complementaryContents: ["Contextualização histórica do período", "Linha do tempo com eventos principais", "Causas e consequências", "Comparação de diferentes perspectivas", "Análise de fontes históricas"],
    relatedTopics: ["Linha do tempo", "Fontes históricas", "Cidadania", "Contexto social", "Causas e consequências"],
    recommendedTags: ["historia", "linha-do-tempo", "contexto"],
    supportResources: ["Mapa histórico", "Linha do tempo", "Trechos de documentos", "Debate orientado"],
    methodology: ["Discussão guiada", "Análise de fonte", "Síntese em linha do tempo"],
  },
  {
    area: "Geografia",
    keywords: ["geografia", "clima", "relevo", "mapa", "cartografia", "populacao", "população", "urbanizacao", "urbanização", "territorio", "território"],
    complementaryContents: ["Leitura e interpretação de mapas", "Relação entre espaço geográfico e sociedade", "Análise de dados populacionais ou ambientais", "Estudo de caso com território brasileiro", "Conexão entre conteúdo e problemas atuais"],
    relatedTopics: ["Cartografia", "Clima", "Relevo", "Urbanização", "Território"],
    recommendedTags: ["geografia", "mapas", "territorio"],
    supportResources: ["Mapa temático", "Gráficos de dados", "Estudo de caso", "Atividade de localização"],
    methodology: ["Leitura de mapa orientada", "Análise de gráfico", "Debate sobre problema atual"],
  },
  {
    area: "Biologia",
    keywords: ["biologia", "celula", "célula", "genetica", "genética", "ecologia", "evolucao", "evolução", "corpo humano", "sistema"],
    complementaryContents: ["Conceitos essenciais do tema biológico", "Relação entre estrutura e função", "Exemplos do cotidiano e saúde", "Atividade investigativa com observação", "Discussão sobre impactos ambientais ou sociais"],
    relatedTopics: ["Células", "Genética", "Ecologia", "Evolução", "Saúde"],
    recommendedTags: ["biologia", "ciencias", "vida"],
    supportResources: ["Imagem esquemática", "Experimento simples", "Vídeo curto", "Questionário diagnóstico"],
    methodology: ["Observação orientada", "Investigação com hipótese", "Registro de evidências"],
  },
  {
    area: "Química",
    keywords: ["quimica", "química", "atomo", "átomo", "molecula", "molécula", "reacao", "reação", "tabela periodica", "tabela periódica", "ligacao", "ligação"],
    complementaryContents: ["Estrutura atômica e formação de moléculas", "Representação de reações químicas", "Aplicações no cotidiano", "Cuidados de segurança em práticas", "Interpretação da tabela periódica"],
    relatedTopics: ["Átomos", "Moléculas", "Reações químicas", "Tabela periódica", "Ligações químicas"],
    recommendedTags: ["quimica", "reacoes", "laboratorio"],
    supportResources: ["Tabela periódica", "Experimento demonstrativo", "Modelo molecular", "Lista de exercícios"],
    methodology: ["Demonstração segura", "Modelagem com materiais simples", "Exercícios de balanceamento"],
  },
  {
    area: "Física",
    keywords: ["fisica", "física", "forca", "força", "movimento", "energia", "velocidade", "aceleracao", "aceleração", "eletricidade", "onda"],
    complementaryContents: ["Grandezas físicas e unidades de medida", "Resolução de problemas com passo a passo", "Experimentos simples para observar fenômenos", "Aplicações tecnológicas", "Interpretação de gráficos e equações"],
    relatedTopics: ["Mecânica", "Energia", "Eletricidade", "Ondas", "Grandezas físicas"],
    recommendedTags: ["fisica", "experimentos", "energia"],
    supportResources: ["Simulador online", "Experimento de baixo custo", "Gráficos de movimento", "Lista de problemas"],
    methodology: ["Experimento demonstrativo", "Gráfico antes da fórmula", "Problema aplicado ao cotidiano"],
  },
];

const allProfiles = [...profiles, ...humanitiesProfiles];

const topicRules: TopicRule[] = [
  {
    label: "OSPF",
    keywords: ["ospf"],
    complementaryContents: ["Estados de vizinhança OSPF e formação de adjacências", "Cálculo de custo OSPF e escolha de melhor rota", "Conceito de áreas OSPF e área backbone"],
    relatedTopics: ["LSA", "Área 0", "Custo de rota", "Convergência"],
    recommendedTags: ["ospf", "roteamento", "redes"],
    supportResources: ["Laboratório com dois roteadores OSPF", "Diagrama de área backbone", "Tabela de comandos de verificação"],
  },
  {
    label: "Subnetting",
    keywords: ["subnetting", "sub-rede", "subrede", "mascara", "máscara", "cidr"],
    complementaryContents: ["Cálculo de hosts por sub-rede", "Conversão entre máscara decimal e notação CIDR", "Planejamento de endereçamento para setores diferentes"],
    relatedTopics: ["CIDR", "Gateway", "Broadcast", "Máscara de rede"],
    recommendedTags: ["subnetting", "ip", "redes"],
    supportResources: ["Tabela CIDR", "Exercícios de divisão de redes", "Mapa de endereçamento"],
  },
  {
    label: "SQL",
    keywords: ["sql", "select", "join", "where", "group by", "postgresql", "mysql"],
    complementaryContents: ["Consultas SELECT com WHERE e ORDER BY", "Junções entre tabelas com INNER JOIN e LEFT JOIN", "Agrupamentos com GROUP BY e funções agregadas"],
    relatedTopics: ["JOIN", "Filtros", "Agregações", "Índices"],
    recommendedTags: ["sql", "consultas", "banco-de-dados"],
    supportResources: ["Script de criação das tabelas", "Base com dados fictícios", "Lista de desafios SQL"],
  },
  {
    label: "Prisma",
    keywords: ["prisma", "orm", "schema.prisma", "migrate"],
    complementaryContents: ["Criação de models no schema.prisma", "Uso de migrations e Prisma Client", "Diferença entre db push e migrate deploy"],
    relatedTopics: ["ORM", "Migrations", "Relacionamentos", "Client"],
    recommendedTags: ["prisma", "orm", "postgresql"],
    supportResources: ["Modelo de schema comentado", "Exemplos de queries", "Checklist de migration"],
  },
  {
    label: "Next.js",
    keywords: ["next", "next.js", "app router", "route handler", "vercel"],
    complementaryContents: ["Estrutura do App Router", "Criação de Route Handlers para API interna", "Cuidados com variáveis de ambiente no deploy"],
    relatedTopics: ["Server Components", "API Routes", "Vercel", "SSR"],
    recommendedTags: ["nextjs", "typescript", "vercel"],
    supportResources: ["Mapa de pastas do projeto", "Exemplo de Route Handler", "Checklist de deploy"],
  },
  {
    label: "UML",
    keywords: ["uml", "caso de uso", "classe", "diagrama"],
    complementaryContents: ["Diagrama de casos de uso para mapear funcionalidades", "Diagrama de classes para representar entidades", "Relação entre requisitos e modelagem UML"],
    relatedTopics: ["Casos de uso", "Diagrama de classes", "Requisitos", "Atores"],
    recommendedTags: ["uml", "modelagem", "requisitos"],
    supportResources: ["Template de caso de uso", "Exemplo de diagrama", "Checklist de atores e fluxos"],
  },
  {
    label: "Scrum",
    keywords: ["scrum", "sprint", "backlog", "daily"],
    complementaryContents: ["Papéis do Scrum e suas responsabilidades", "Construção de backlog com histórias de usuário", "Cerimônias Scrum e entregas incrementais"],
    relatedTopics: ["Sprint", "Product Backlog", "Daily", "Review"],
    recommendedTags: ["scrum", "agil", "backlog"],
    supportResources: ["Exemplo de backlog", "Quadro Kanban", "Modelo de história de usuário"],
  },
];

const genericRecommendations: AiRecommendations = {
  complementaryContents: [
    "Conceitos fundamentais do tema da aula",
    "Exemplos práticos aplicados ao cotidiano dos estudantes",
    "Atividade de fixação com resolução guiada",
    "Discussão final para verificar a compreensão da turma",
    "Proposta de exercício avaliativo rápido",
  ],
  relatedTopics: ["Introdução ao assunto", "Aplicações práticas", "Revisão dos pré-requisitos", "Estudo de caso", "Avaliação formativa"],
  recommendedTags: ["aula", "planejamento", "conteudo"],
  supportResources: ["Slides de apoio", "Mapa mental", "Lista de exercícios", "Roteiro de atividade prática", "Vídeo introdutório"],
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function uniqueLimit(items: string[], limit: number): string[] {
  return Array.from(new Set(items.map((item) => item.trim()).filter(Boolean))).slice(0, limit);
}

function scoreKeyword(keyword: string, text: string): number {
  const normalizedKeyword = normalizeText(keyword);
  if (!normalizedKeyword) return 0;
  if (text === normalizedKeyword) return 6;
  if (text.includes(` ${normalizedKeyword} `)) return normalizedKeyword.length > 4 ? 4 : 2;
  if (text.includes(normalizedKeyword)) return normalizedKeyword.length > 4 ? 3 : 1;
  return 0;
}

function scoreProfile(profile: RecommendationProfile, titleText: string, fullText: string): number {
  return profile.keywords.reduce((score, keyword) => score + scoreKeyword(keyword, titleText) * 2 + scoreKeyword(keyword, fullText), 0);
}

function getBestProfiles(titleText: string, fullText: string): RecommendationProfile[] {
  return allProfiles
    .map((profile) => ({ profile, score: scoreProfile(profile, titleText, fullText) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((item) => item.profile);
}

function getTopicRules(titleText: string, fullText: string): TopicRule[] {
  return topicRules
    .map((rule) => ({ rule, score: rule.keywords.reduce((total, keyword) => total + scoreKeyword(keyword, titleText) * 3 + scoreKeyword(keyword, fullText), 0) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((item) => item.rule);
}

function inferTheme(title: string, discipline: string): string {
  const cleanTitle = title.trim();
  const cleanDiscipline = discipline.trim();
  if (cleanTitle.length >= 5) return cleanTitle;
  if (cleanDiscipline.length >= 3) return cleanDiscipline;
  return "tema central da aula";
}

function buildContextualSuggestions(theme: string, matchedProfiles: RecommendationProfile[]): string[] {
  const profile = matchedProfiles[0];
  if (!profile) return [];
  return [
    `Diagnóstico inicial sobre conhecimentos prévios relacionados a ${theme}`,
    `Exemplo prático de ${theme} conectado à disciplina de ${profile.area}`,
    ...profile.methodology,
  ];
}

export async function generateRecommendations(input: {
  title: string;
  discipline: string;
  summary: string;
  userArea?: string | null;
  teachingLevel?: string | null;
  aiTone?: string | null;
  recommendationProfile?: string | null;
}): Promise<AiRecommendations> {
  const titleText = normalizeText(input.title);
  const userContext = `${input.userArea ?? ""} ${input.teachingLevel ?? ""} ${input.recommendationProfile ?? ""}`;
  const fullText = normalizeText(`${input.title} ${input.discipline} ${input.summary} ${userContext}`);
  const matchedProfiles = getBestProfiles(titleText, fullText);
  const matchedTopics = getTopicRules(titleText, fullText);
  const theme = inferTheme(input.title, input.discipline);

  if (matchedProfiles.length === 0 && matchedTopics.length === 0) {
    return {
      complementaryContents: uniqueLimit([`Introdução guiada ao tema: ${theme}`, input.teachingLevel ? `Adequação do conteúdo ao nível: ${input.teachingLevel}` : "", ...genericRecommendations.complementaryContents], 5),
      relatedTopics: genericRecommendations.relatedTopics,
      recommendedTags: genericRecommendations.recommendedTags,
      supportResources: genericRecommendations.supportResources,
    };
  }

  const topicContents = matchedTopics.flatMap((topic) => topic.complementaryContents ?? []);
  const topicRelated = matchedTopics.flatMap((topic) => topic.relatedTopics ?? []);
  const topicTags = matchedTopics.flatMap((topic) => topic.recommendedTags ?? []);
  const topicResources = matchedTopics.flatMap((topic) => topic.supportResources ?? []);

  return {
    complementaryContents: uniqueLimit(
      [
        ...topicContents,
        input.teachingLevel ? `Adaptação do tema ${theme} ao nível ${input.teachingLevel}` : "",
        input.recommendationProfile ? `Estratégia alinhada ao perfil: ${input.recommendationProfile}` : "",
        ...buildContextualSuggestions(theme, matchedProfiles),
        ...matchedProfiles.flatMap((profile) => profile.complementaryContents),
        ...genericRecommendations.complementaryContents,
      ],
      6,
    ),
    relatedTopics: uniqueLimit(
      [
        ...topicRelated,
        ...matchedProfiles.flatMap((profile) => profile.relatedTopics),
        ...matchedTopics.map((topic) => topic.label),
        ...genericRecommendations.relatedTopics,
      ],
      6,
    ),
    recommendedTags: uniqueLimit(
      [
        ...topicTags,
        ...matchedProfiles.flatMap((profile) => profile.recommendedTags),
        normalizeText(input.discipline).replace(/\s+/g, "-") || "aula",
        ...genericRecommendations.recommendedTags,
      ],
      3,
    ),
    supportResources: uniqueLimit(
      [
        ...topicResources,
        ...matchedProfiles.flatMap((profile) => profile.supportResources),
        `Roteiro de aula sobre ${theme}`,
        input.aiTone ? `Checklist de apresentação com tom ${input.aiTone}` : "",
        ...genericRecommendations.supportResources,
      ],
      6,
    ),
  };
}
