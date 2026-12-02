import { SERIES_POR_ID } from '../data/series.js'

const SIGLAS_SERIE = {
  '6-ano': '6EF',
  '7-ano': '7EF',
  '8-ano': '8EF',
  '9-ano': '9EF',
  '1-em': '1EM',
  '2-em': '2EM',
  '3-em': '3EM',
}

const SIGLAS_TRILHA_SHORT = {
  '6-ano': '6º ano EF II (BNCC)',
  '7-ano': '7º ano EF II (BNCC)',
  '8-ano': '8º ano EF II (BNCC)',
  '9-ano': '9º ano EF II (BNCC)',
  '1-em': '1º ano EM (BNCC)',
  '2-em': '2º ano EM (BNCC)',
  '3-em': '3º ano EM / ENEM',
}

const ROMAN_VALUES = {
  i: 1,
  v: 5,
  x: 10,
}

const PLANOS_POR_EIXO = {
  'leitura-fonte': [
    {
      titulo: 'Passo 1 · 15 min — Protocolo de 3 perguntas na fonte',
      descricao:
        'Antes de olhar as alternativas, sublinhe no texto-base: quem assina o documento, em qual ano/contexto foi escrito e com qual objetivo político ou social.',
    },
    {
      titulo: 'Passo 2 · 15 min — Contraste entre documento e época',
      descricao:
        'Releia os resumos das questões marcadas com ★ abaixo e identifique qual palavra do texto-base invalidava os distratores por anacronismo ou leitura parcial.',
    },
    {
      titulo: 'Passo 3 · 15 min — Prática guiada com fontes oficiais',
      descricao:
        'Resolva 3 questões inéditas da sua série focadas em leitura documental, escrevendo em 1 linha o limite histórico do texto antes de marcar a letra final.',
    },
  ],
  'cronologia-processos': [
    {
      titulo: 'Passo 1 · 15 min — Cadeia de causalidade em 3 blocos',
      descricao:
        'Use a Linha do Tempo deste caderno e anote, para cada processo errado, o antecedente estrutural, o ponto de virada e uma permanência que continuou depois.',
    },
    {
      titulo: 'Passo 2 · 15 min — Treino anti-anacronismo',
      descricao:
        'Compare períodos vizinhos (por exemplo, Império vs. Primeira República ou Revolução Francesa vs. Industrial) listando o que ainda não existia em cada época.',
    },
    {
      titulo: 'Passo 3 · 15 min — Recuperação ativa sem consulta',
      descricao:
        'Feche o caderno, ordene os eventos da semana em uma folha em branco por século/década e só depois confira o gabarito comentado.',
    },
  ],
  'conceitos-politicos': [
    {
      titulo: 'Passo 1 · 15 min — Dicionário comparativo de conceitos',
      descricao:
        'Monte uma tabela de 2 colunas diferenciando termos próximos que costumam gerar confusão (ex.: cidadania censitária × sufrágio universal; Estado de direito × exceção).',
    },
    {
      titulo: 'Passo 2 · 15 min — Aplicação em documento jurídico',
      descricao:
        'Leia trechos curtos de leis ou constituições da sua série perguntando: quem está incluído como cidadão neste artigo e quem fica de fora na prática?',
    },
    {
      titulo: 'Passo 3 · 15 min — Verificação com 3 questões-teste',
      descricao:
        'Refaça as questões com ★ e depois enfrente 3 questões de provas oficiais justificando por escrito por que cada distrator distorce o conceito.',
    },
  ],
  'repertorio-redacao': [
    {
      titulo: 'Passo 1 · 15 min — Ficha conceito + fato histórico',
      descricao:
        'Escolha 2 conceitos ou marcos legais deste caderno e resuma em até 3 linhas quem formulou a ideia e qual problema histórico ela explica sem clichês.',
    },
    {
      titulo: 'Passo 2 · 15 min — Ponte histórica para o Brasil atual',
      descricao:
        'Complete o desafio metacognitivo a lápis ligando um processo histórico estudado a um desafio contemporâneo de trabalho, memória ou desigualdade no Brasil.',
    },
    {
      titulo: 'Passo 3 · 15 min — Parágrafo argumentativo de 6 linhas',
      descricao:
        'Escreva um parágrafo curto mobilizando o conceito com precisão histórica e envie seu diagnóstico no WhatsApp para calibrarmos o próximo passo.',
    },
  ],
}

const PLANO_CONSOLIDADO = [
  {
    titulo: 'Passo 1 · 15 min — Transferência entre processos',
    descricao:
      'Como os 4 eixos estão consolidados (100%), conecte dois temas desta trilha apontando uma permanência estrutural e uma ruptura institucional entre os períodos.',
  },
  {
    titulo: 'Passo 2 · 15 min — Aumento controlado de complexidade',
    descricao:
      'Avance para questões interdisciplinares ou de segunda fase/vestibular (UECE/IF/ENEM) cronometrando cerca de 2 minutos por questão para manter precisão sob tempo real.',
  },
  {
    titulo: 'Passo 3 · 15 min — Uso ativo na argumentação',
    descricao:
      'Transforme 2 sínteses deste caderno em repertório autoral para redação e responda às duas perguntas a lápis antes de conferir na devolutiva.',
  },
]

function padTwo(value) {
  return String(value).padStart(2, '0')
}

function formatDateBr(date) {
  return `${padTwo(date.getDate())}/${padTwo(date.getMonth() + 1)}/${date.getFullYear()}`
}

function parseRomanNumeral(rawRoman) {
  if (!rawRoman) return null
  const text = rawRoman.toLowerCase().trim()
  if (!/^[ivx]+$/.test(text)) return null

  let total = 0
  let previous = 0
  for (let i = text.length - 1; i >= 0; i -= 1) {
    const current = ROMAN_VALUES[text[i]] ?? 0
    if (current < previous) {
      total -= current
    } else {
      total += current
      previous = current
    }
  }
  return total > 0 ? total : null
}

/**
 * Converte a string livre de período histórico em chave numérica ordenável.
 */
export function parsePeriodSortKey(periodo) {
  if (!periodo || typeof periodo !== 'string') return 9999
  const text = periodo.trim().toLowerCase()

  if (text.includes('pré-história')) return -10000
  if (text.includes('noções de tempo')) return -5000
  if (text.includes('antiguidade e memória')) return -1200
  if (text.includes('antiguidade clássica')) return -500
  if (text.includes('da antiguidade')) return -400
  if (text.includes('antiguidade')) return -1500
  if (text.includes('grécia antiga') && !text.includes('séc')) return -450
  if (text.includes('pós-ditadura')) return 1985
  if (text.includes('patrimônio material')) return 2000

  const bceCenturyMatch = text.match(/sécs?\.?\s*([ivx]+)(?:[–-][ivx]+)?\s*a\.c\./i)
  if (bceCenturyMatch) {
    const century = parseRomanNumeral(bceCenturyMatch[1])
    if (century) return -(century * 100 - 50)
  }

  const explicitYearMatch = text.match(/\b(1\d{3}|20\d{2})\b/)
  if (explicitYearMatch) {
    return Number(explicitYearMatch[1])
  }

  const ceCenturyMatch = text.match(/(?:sécs?\.?|séculos?)\s*([ivx]+)/i)
  if (ceCenturyMatch) {
    const century = parseRomanNumeral(ceCenturyMatch[1])
    if (century) return (century - 1) * 100 + 50
  }

  if (text.includes('brasil e américas')) return 1600
  if (text.includes('império') && (text.includes('contemporâneo') || text.includes('contemporaneo'))) return 1860
  if (text.includes('contemporan') || text.includes('contemporân')) return 1990

  return 9999
}

/**
 * Gera código verificável, data do teste e validade estática (+48h, sem timer).
 */
export function buildDiagnosticMeta({
  serieId = '3-em',
  incluirIF = false,
  incluirUECE = false,
  percentualGeral = 0,
  completedAt = null,
} = {}) {
  const baseDate =
    completedAt instanceof Date && !Number.isNaN(completedAt.getTime())
      ? completedAt
      : new Date()

  const validUntilDate = new Date(baseDate.getTime())
  validUntilDate.setDate(validUntilDate.getDate() + 2)

  const serieMeta = SERIES_POR_ID[serieId]
  let trackTag = SIGLAS_SERIE[serieId] ?? '3EM'
  if (serieMeta?.permiteIF && incluirIF) {
    trackTag = '9IF'
  } else if (serieMeta?.permiteUECE && incluirUECE) {
    const prefix = trackTag.slice(0, 1)
    trackTag = `${prefix}UECE`
  }

  const shortTrack = [
    SIGLAS_TRILHA_SHORT[serieId] ?? serieMeta?.rotulo ?? '3º ano EM / ENEM',
    serieMeta?.permiteIF && incluirIF ? '+ IF' : null,
    serieMeta?.permiteUECE && incluirUECE ? '+ UECE' : null,
  ]
    .filter(Boolean)
    .join(' ')

  const ddmm = `${padTwo(baseDate.getDate())}${padTwo(baseDate.getMonth() + 1)}`
  const pctTag = padTwo(Math.round(percentualGeral))

  return {
    code: `DIAG-${trackTag}-${pctTag}-${ddmm}`,
    shortTrack,
    dateLabel: formatDateBr(baseDate),
    validUntilLabel: formatDateBr(validUntilDate),
  }
}

/**
 * Ordena cronologicamente as 8 questões da trilha para visualização de temporalidade (BNCC).
 */
export function buildChronologicalTimeline(detalhesQuestoes = []) {
  return [...detalhesQuestoes]
    .map((item) => ({
      numero: item.numero,
      id: item.id,
      tema: item.tema,
      periodo: item.periodo,
      tipoTextoBase: item.tipoTextoBase,
      acertou: Boolean(item.acertou),
      sortKey: parsePeriodSortKey(item.periodo),
    }))
    .sort((a, b) => a.sortKey - b.sortKey || a.numero - b.numero)
}

/**
 * Estrutura os dados do Mapa Mental em 4 ramos cognitivos e 2 folhas por eixo.
 */
export function buildMindMapData(diagnostic) {
  if (!diagnostic) return []
  return diagnostic.desempenhoPorEixo.map((eixo) => ({
    id: eixo.id,
    nome: eixo.nome,
    nomeCurto: eixo.nomeCurto,
    acertos: eixo.acertos,
    total: eixo.total,
    percentual: eixo.percentual,
    nivel: eixo.nivel,
    questoes: diagnostic.detalhesQuestoes
      .filter((item) => item.eixo === eixo.id)
      .map((item) => ({
        numero: item.numero,
        id: item.id,
        tema: item.tema,
        periodo: item.periodo,
        acertou: Boolean(item.acertou),
        tipoTextoBase: item.tipoTextoBase,
      })),
  }))
}

/**
 * Gera roteiro executável de 3 passos (DUA / Funções Executivas) personalizado pelo gargalo.
 */
export function buildThreeStepStudyPlan(diagnostic, trackSummary = '') {
  if (!diagnostic) return []

  if (diagnostic.acertos === diagnostic.totalQuestoes) {
    return PLANO_CONSOLIDADO
  }

  const eixoAlvo = diagnostic.gargaloPrioritario?.eixosIds?.[0] ?? 'leitura-fonte'
  const baseSteps = PLANOS_POR_EIXO[eixoAlvo] ?? PLANOS_POR_EIXO['leitura-fonte']
  const erroPrincipal = diagnostic.padraoErroPrincipal?.tipo

  return baseSteps.map((step, index) => {
    if (index === 1 && erroPrincipal) {
      return {
        ...step,
        descricao: `${step.descricao} Foco especial em neutralizar o padrão de erro "${erroPrincipal}".`,
      }
    }
    if (index === 2 && trackSummary) {
      return {
        ...step,
        descricao: `${step.descricao} (Aplicado à trilha ${trackSummary}.)`,
      }
    }
    return step
  })
}

/**
 * Gera 2 desafios abertos de prática de recuperação e metacognição para escrita a lápis.
 */
export function buildMetacognitivePrompts(diagnostic) {
  if (!diagnostic) return []

  const erradas = diagnostic.detalhesQuestoes.filter((item) => !item.acertou)
  const primeiraQuestao = erradas[0] ?? diagnostic.detalhesQuestoes[0]
  const segundaQuestao =
    erradas[1] ?? diagnostic.detalhesQuestoes[1] ?? diagnostic.detalhesQuestoes[0]

  const desafio1 =
    erradas.length > 0 && primeiraQuestao
      ? `Sem consultar o resumo acima, explique com suas palavras o conceito central de "${primeiraQuestao.tema}" (${primeiraQuestao.periodo}) e qual detalhe evita cair na armadilha "${primeiraQuestao.padraoErroIdentificado ?? 'de leitura apressada'}".`
      : `Sem consultar os comentários, estabeleça uma ligação histórica (permanência ou ruptura) entre "${primeiraQuestao?.tema ?? 'o primeiro tema'}" e "${segundaQuestao?.tema ?? 'o segundo tema'}".`

  const desafio2 =
    'Escolha um dos temas deste caderno e conecte-o a um problema ou debate atual da sociedade brasileira, citando um agente histórico, conceito ou direito envolvido.'

  return [
    { id: 'desafio-conceito', titulo: '1. Recuperação ativa', pergunta: desafio1 },
    { id: 'desafio-brasil-hoje', titulo: '2. Repertório e cidadania', pergunta: desafio2 },
  ]
}

/**
 * Consolida exatamente os códigos oficiais da BNCC e ENEM presentes nas questões resolvidas.
 */
export function extractBnccSkillsSummary(detalhesQuestoes = [], eixosPorId = {}) {
  return [...detalhesQuestoes]
    .sort((a, b) => a.numero - b.numero)
    .map((item) => ({
      numero: item.numero,
      eixoCurto: eixosPorId[item.eixo]?.nomeCurto ?? item.eixo,
      habilidadeBncc: item.habilidadeBncc ?? null,
      competenciaEnem: item.competenciaEnem ?? null,
      consolidada: Boolean(item.acertou),
    }))
}
