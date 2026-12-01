/**
 * Séries escolares suportadas pelo Diagnóstico de Ciências Humanas,
 * com alinhamento aos códigos oficiais da BNCC e trilhas opcionais (IF / UECE).
 */
export const SERIES = [
  {
    id: '6-ano',
    rotulo: '6º ano',
    rotuloCompleto: '6º ano (Ensino Fundamental II)',
    nivel: 'fundamental',
    bnccLabel: 'BNCC · EF06HI',
    resumo:
      'Noções de tempo histórico, fontes materiais e orais, Antiguidade e cidadania clássica.',
    permiteIF: false,
    permiteUECE: false,
  },
  {
    id: '7-ano',
    rotulo: '7º ano',
    rotuloCompleto: '7º ano (Ensino Fundamental II)',
    nivel: 'fundamental',
    bnccLabel: 'BNCC · EF07HI',
    resumo:
      'Humanismo, Renascimento, expansão marítima, América e dinâmicas do Brasil Colonial.',
    permiteIF: false,
    permiteUECE: false,
  },
  {
    id: '8-ano',
    rotulo: '8º ano',
    rotuloCompleto: '8º ano (Ensino Fundamental II)',
    nivel: 'fundamental',
    bnccLabel: 'BNCC · EF08HI',
    resumo:
      'Iluminismo, Revolução Francesa, Revolução Industrial, Independência e Brasil Império.',
    permiteIF: false,
    permiteUECE: false,
  },
  {
    id: '9-ano',
    rotulo: '9º ano',
    rotuloCompleto: '9º ano (Ensino Fundamental II)',
    nivel: 'fundamental',
    bnccLabel: 'BNCC · EF09HI',
    resumo:
      'República no Brasil, trabalhismo, século XX, ditadura civil-militar e Constituição de 1988.',
    permiteIF: true,
    permiteUECE: false,
  },
  {
    id: '1-em',
    rotulo: '1º ano EM',
    rotuloCompleto: '1º ano (Ensino Médio)',
    nivel: 'medio',
    bnccLabel: 'BNCC · EM13CHS',
    resumo:
      'Crítica de fontes e narrativas, Antiguidade, mundo moderno, formas de trabalho e alteridade.',
    permiteIF: false,
    permiteUECE: true,
  },
  {
    id: '2-em',
    rotulo: '2º ano EM',
    rotuloCompleto: '2º ano (Ensino Médio)',
    nivel: 'medio',
    bnccLabel: 'BNCC · EM13CHS',
    resumo:
      'Revoluções liberais, capitalismo industrial, cidadania no século XIX e Brasil Imperial.',
    permiteIF: false,
    permiteUECE: true,
  },
  {
    id: '3-em',
    rotulo: '3º ano / ENEM',
    rotuloCompleto: '3º ano / Pré-Vestibular (ENEM)',
    nivel: 'medio',
    bnccLabel: 'BNCC · EM13CHS + Matriz ENEM',
    resumo:
      'Diagnóstico integrado de História e Ciências Humanas no padrão ENEM.',
    permiteIF: false,
    permiteUECE: true,
  },
]

export const SERIES_POR_ID = Object.fromEntries(
  SERIES.map((serie) => [serie.id, serie]),
)
