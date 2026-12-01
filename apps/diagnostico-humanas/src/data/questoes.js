import { QUESTOES_6_ANO } from './questoes/fundamental6.js'
import { QUESTOES_7_ANO } from './questoes/fundamental7.js'
import { QUESTOES_8_ANO } from './questoes/fundamental8.js'
import { QUESTOES_9_ANO } from './questoes/fundamental9.js'
import { QUESTOES_1_EM } from './questoes/medio1.js'
import { QUESTOES_2_EM } from './questoes/medio2.js'
import { QUESTOES_3_EM_ENEM } from './questoes/medio3Enem.js'
import { QUESTOES_TRILHA_IF } from './questoes/trilhaIF.js'
import { QUESTOES_TRILHA_UECE } from './questoes/trilhaUece.js'
import { SERIES_POR_ID } from './series.js'

const BANCOS_POR_SERIE = {
  '6-ano': QUESTOES_6_ANO,
  '7-ano': QUESTOES_7_ANO,
  '8-ano': QUESTOES_8_ANO,
  '9-ano': QUESTOES_9_ANO,
  '1-em': QUESTOES_1_EM,
  '2-em': QUESTOES_2_EM,
  '3-em': QUESTOES_3_EM_ENEM,
}

const EIXOS_ORDEM = [
  'leitura-fonte',
  'cronologia-processos',
  'conceitos-politicos',
  'repertorio-redacao',
]

/**
 * Combina 1 questão de cada eixo da série base + 1 questão de cada eixo
 * da trilha complementar (IF ou UECE), mantendo exatamente 8 questões (2 por eixo).
 */
function mergeWithComplementaryTrack(baseQuestions, trackQuestions) {
  const combined = []
  for (const eixoId of EIXOS_ORDEM) {
    const baseItem = baseQuestions.find((q) => q.eixo === eixoId)
    const trackItem = trackQuestions.find((q) => q.eixo === eixoId)
    if (baseItem) combined.push(baseItem)
    if (trackItem) combined.push(trackItem)
  }
  return combined
}

/**
 * Monta o caderno de 8 questões para a série e trilhas selecionadas.
 */
export function buildQuestionSet({
  serieId = '3-em',
  incluirIF = false,
  incluirUECE = false,
} = {}) {
  const base = BANCOS_POR_SERIE[serieId] ?? QUESTOES_3_EM_ENEM
  const serieMeta = SERIES_POR_ID[serieId]

  let selected = base
  if (serieMeta?.permiteIF && incluirIF) {
    selected = mergeWithComplementaryTrack(base, QUESTOES_TRILHA_IF)
  } else if (serieMeta?.permiteUECE && incluirUECE) {
    selected = mergeWithComplementaryTrack(base, QUESTOES_TRILHA_UECE)
  }

  return selected.map((questao, index) => ({
    ...questao,
    numero: index + 1,
  }))
}

/**
 * Gera resumo legível da trilha selecionada para exibição na interface e WhatsApp.
 */
export function getTrackSummary({
  serieId = '3-em',
  incluirIF = false,
  incluirUECE = false,
} = {}) {
  const serie = SERIES_POR_ID[serieId] ?? SERIES_POR_ID['3-em']
  const extras = []
  if (serie.permiteIF && incluirIF) {
    extras.push('Questões de IF (IFCE e Rede Federal)')
  }
  if (serie.permiteUECE && incluirUECE) {
    extras.push('Padrão UECE')
  }
  return extras.length > 0
    ? `${serie.rotuloCompleto} + ${extras.join(' + ')}`
    : serie.rotuloCompleto
}

/**
 * Exportação padrão (3º ano EM / ENEM) mantendo compatibilidade direta.
 */
export const QUESTOES = buildQuestionSet({ serieId: '3-em' })
