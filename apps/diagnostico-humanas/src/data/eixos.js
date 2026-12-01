/**
 * Metadados dos 4 eixos cognitivos avaliados no Diagnóstico de Ciências Humanas.
 */
export const EIXOS = [
  {
    id: 'leitura-fonte',
    nome: 'Leitura e Crítica de Fontes',
    nomeCurto: 'Leitura de Fontes',
    descricao:
      'Interpretar documentos históricos considerando autoria, contexto de produção, intencionalidade e limites do discurso.',
    focoDeEstudo:
      'Antes de ir às alternativas, identifique quem produziu o texto, em qual contexto histórico e com qual finalidade política ou social.',
  },
  {
    id: 'cronologia-processos',
    nome: 'Cronologia e Processos Históricos',
    nomeCurto: 'Cronologia e Processos',
    descricao:
      'Relacionar acontecimentos no tempo, identificando permanências, rupturas e nexos de causalidade estruturais.',
    focoDeEstudo:
      'Organize o estudo por cadeias de causalidade (antecedentes, conflitos e desdobramentos) em vez de memorizar datas isoladas.',
  },
  {
    id: 'conceitos-politicos',
    nome: 'Conceitos Políticos e Cidadania',
    nomeCurto: 'Conceitos Políticos',
    descricao:
      'Diferenciar formas de soberania, regimes políticos, direitos civis e mecanismos institucionais de inclusão ou exclusão.',
    focoDeEstudo:
      'Monte comparações diretas entre conceitos (como soberania nacional, voto censitário, Estado de direito e autoritarismo) aplicados a casos históricos.',
  },
  {
    id: 'repertorio-redacao',
    nome: 'Repertório Sociocultural e Redação',
    nomeCurto: 'Repertório e Redação',
    descricao:
      'Mobilizar conceitos das Ciências Humanas e marcos legais com precisão para sustentar interpretações e argumentos.',
    focoDeEstudo:
      'Treine conectar cada conceito clássico ou dispositivo constitucional a um problema estrutural brasileiro, evitando distorções do sentido original.',
  },
]

export const EIXOS_POR_ID = Object.fromEntries(
  EIXOS.map((eixo) => [eixo.id, eixo]),
)
