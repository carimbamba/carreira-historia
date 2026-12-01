import { EIXOS } from '../data/eixos.js'

const ORIENTACOES_PADRAO_ERRO = {
  Anacronismo:
    'Situe data, autoria e contexto antes de ler as alternativas; evite atribuir valores ou instituições de hoje ao passado.',
  'Leitura parcial da fonte':
    'Sublinhe no texto-base quem fala, a quem se dirige e quais limites o documento traz explicitamente.',
  'Inversão de processo histórico':
    'Revise causa e consequência do processo (quem se beneficiava e qual problema estrutural estava em jogo).',
  'Senso comum / distorção conceitual':
    'Compare o uso cotidiano da palavra com o conceito técnico adotado pelo autor ou pela lei.',
}

/**
 * Formata lista de rótulos em português natural ("A", "A e B", "A, B e C").
 */
function formatPortugueseList(items) {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} e ${items[1]}`
  return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`
}

/**
 * Classifica o desempenho geral do estudante em uma faixa interpretativa.
 */
function resolvePerformanceBand(acertos, totalQuestoes) {
  if (acertos >= totalQuestoes - 1) {
    return {
      titulo: 'Desempenho consistente',
      resumo:
        'Você demonstrou leitura madura de documentos, processos históricos e conceitos políticos. O próximo passo é refinar detalhes interpretativos e ritmo de prova.',
    }
  }
  if (acertos >= 5) {
    return {
      titulo: 'Boa base com pontos de ajuste',
      resumo:
        'Você já domina fundamentos importantes de Ciências Humanas, mas oscila em eixos específicos onde distratores do ENEM costumam cobrar atenção redobrada.',
    }
  }
  if (acertos >= 3) {
    return {
      titulo: 'Base em construção',
      resumo:
        'Seus acertos mostram familiaridade inicial com os temas, porém há lacunas conceituais ou de leitura de fonte que reduzem sua regularidade na prova.',
    }
  }
  return {
    titulo: 'Diagnóstico de ponto de partida',
    resumo:
      'Este resultado indica a necessidade de reorganizar a estratégia de leitura de textos-base e revisar conceitos estruturantes antes de avançar para listas longas de exercícios.',
  }
}

/**
 * Classifica o nível de um eixo individual considerando a proporção de acertos.
 */
function resolveAxisStatus(percentual) {
  if (percentual >= 80) {
    return { nivel: 'forte', rotuloNivel: 'Consolidado' }
  }
  if (percentual >= 50) {
    return { nivel: 'atencao', rotuloNivel: 'Em desenvolvimento' }
  }
  return { nivel: 'critico', rotuloNivel: 'Gargalo prioritário' }
}

/**
 * Identifica ponto forte e gargalo prioritário tratando empates sem contradições.
 */
function resolveStrengthAndBottleneck(desempenhoPorEixo, acertos, totalQuestoes) {
  const percentuais = desempenhoPorEixo.map((item) => item.percentual)
  const maxPct = Math.max(...percentuais)
  const minPct = Math.min(...percentuais)

  if (acertos === totalQuestoes) {
    return {
      pontoForte: {
        titulo: 'Domínio equilibrado nos 4 eixos',
        percentual: 100,
        eixosIds: desempenhoPorEixo.map((item) => item.id),
        detalhe:
          'Você acertou todas as questões de Leitura de Fontes, Cronologia, Conceitos Políticos e Repertório.',
      },
      gargaloPrioritario: {
        titulo: 'Nenhum gargalo crítico detectado',
        percentual: 100,
        eixosIds: [],
        detalhe:
          'Com a base sólida, o foco ideal passa a ser ritmo de leitura em provas longas e precisão na transferência do repertório para a redação.',
        focoDeEstudo:
          'Mantenha simulados cronometrados com revisão ativa dos distratores mais sutis do ENEM.',
      },
    }
  }

  if (acertos === 0) {
    const eixoBase = desempenhoPorEixo[0]
    return {
      pontoForte: {
        titulo: 'Clareza sobre o ponto de partida',
        percentual: 0,
        eixosIds: [],
        detalhe:
          'Identificar cedo onde estão as dificuldades evita meses de estudo disperso e permite atacar primeiro a leitura de fontes.',
      },
      gargaloPrioritario: {
        titulo: `${eixoBase.nome} (porta de entrada)`,
        percentual: 0,
        eixosIds: desempenhoPorEixo.map((item) => item.id),
        detalhe:
          'Todos os 4 eixos precisam de estruturação inicial; recomenda-se começar pela leitura crítica de fontes para destravar os demais.',
        focoDeEstudo: eixoBase.focoDeEstudo,
      },
    }
  }

  if (maxPct === minPct) {
    const eixoBase = desempenhoPorEixo[0]
    return {
      pontoForte: {
        titulo: `Base uniforme (${maxPct}% nos 4 eixos)`,
        percentual: maxPct,
        eixosIds: desempenhoPorEixo.map((item) => item.id),
        detalhe:
          'Você acertou 1 de 2 questões em cada eixo, mostrando repertório equilibrado, mas ainda vulnerável a distratores.',
      },
      gargaloPrioritario: {
        titulo: `Consolidar ${eixoBase.nomeCurto}`,
        percentual: minPct,
        eixosIds: [eixoBase.id],
        detalhe:
          'Como todos os eixos ficaram em 50%, priorizar Leitura e Crítica de Fontes traz ganho imediato para todas as questões interpretativas.',
        focoDeEstudo: eixoBase.focoDeEstudo,
      },
    }
  }

  const fortes = desempenhoPorEixo.filter((item) => item.percentual === maxPct)
  const fracos = desempenhoPorEixo.filter((item) => item.percentual === minPct)
  const primeiroFraco = fracos[0]

  const tituloForte = formatPortugueseList(fortes.map((item) => item.nomeCurto))
  const tituloFraco = formatPortugueseList(fracos.map((item) => item.nomeCurto))

  return {
    pontoForte: {
      titulo: tituloForte,
      percentual: maxPct,
      eixosIds: fortes.map((item) => item.id),
      detalhe:
        fortes.length === 1
          ? `Seu melhor desempenho apareceu em ${fortes[0].nome}, com ${fortes[0].acertos}/${fortes[0].total} acertos (${maxPct}%).`
          : `Você teve seu melhor rendimento em ${tituloForte}, ambos com ${maxPct}% de acertos.`,
    },
    gargaloPrioritario: {
      titulo: tituloFraco,
      percentual: minPct,
      eixosIds: fracos.map((item) => item.id),
      detalhe:
        fracos.length === 1
          ? `Sua maior perda de pontos concentrou-se em ${primeiroFraco.nome} (${primeiroFraco.acertos}/${primeiroFraco.total} acertos · ${minPct}%).`
          : `Os eixos ${tituloFraco} concentraram seu menor rendimento (${minPct}% de acertos) e merecem prioridade imediata.`,
      focoDeEstudo: primeiroFraco.focoDeEstudo,
    },
  }
}

/**
 * Calcula o diagnóstico completo do estudante a partir das questões e respostas.
 * @param {Array} questoes
 * @param {Record<string, string>} answers Mapa { [questaoId]: 'A' | 'B' | 'C' | 'D' }
 */
export function computeDiagnostic(questoes, answers) {
  const totalQuestoes = questoes.length

  const detalhesQuestoes = questoes.map((questao) => {
    const respostaAluno = answers[questao.id] ?? null
    const acertou = respostaAluno === questao.gabarito
    const alternativaEscolhida = questao.alternativas.find(
      (alt) => alt.letra === respostaAluno,
    )
    const padraoErroIdentificado = acertou
      ? null
      : (alternativaEscolhida?.padraoErro ?? null)

    return {
      ...questao,
      respostaAluno,
      acertou,
      padraoErroIdentificado,
    }
  })

  const contagemPadroes = {}
  for (const item of detalhesQuestoes) {
    if (!item.acertou && item.padraoErroIdentificado) {
      contagemPadroes[item.padraoErroIdentificado] =
        (contagemPadroes[item.padraoErroIdentificado] ?? 0) + 1
    }
  }

  const padroesDeErro = Object.entries(contagemPadroes)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
    .map(([tipo, contagem]) => ({
      tipo,
      contagem,
      orientacao:
        ORIENTACOES_PADRAO_ERRO[tipo] ??
        'Revise o enunciado e o texto-base antes de escolher a alternativa.',
    }))

  const padraoErroPrincipal = padroesDeErro[0] ?? null

  const acertos = detalhesQuestoes.filter((item) => item.acertou).length
  const percentualGeral =
    totalQuestoes > 0 ? Math.round((acertos / totalQuestoes) * 100) : 0

  const desempenhoPorEixo = EIXOS.map((eixo) => {
    const itensDoEixo = detalhesQuestoes.filter((q) => q.eixo === eixo.id)
    const acertosEixo = itensDoEixo.filter((q) => q.acertou).length
    const totalEixo = itensDoEixo.length
    const percentual =
      totalEixo > 0 ? Math.round((acertosEixo / totalEixo) * 100) : 0
    const { nivel, rotuloNivel } = resolveAxisStatus(percentual)

    return {
      id: eixo.id,
      nome: eixo.nome,
      nomeCurto: eixo.nomeCurto,
      descricao: eixo.descricao,
      focoDeEstudo: eixo.focoDeEstudo,
      acertos: acertosEixo,
      total: totalEixo,
      percentual,
      nivel,
      rotuloNivel,
    }
  })

  const faixaDesempenho = resolvePerformanceBand(acertos, totalQuestoes)
  const { pontoForte, gargaloPrioritario } = resolveStrengthAndBottleneck(
    desempenhoPorEixo,
    acertos,
    totalQuestoes,
  )

  return {
    totalQuestoes,
    acertos,
    percentualGeral,
    faixaDesempenho,
    desempenhoPorEixo,
    pontoForte,
    gargaloPrioritario,
    padroesDeErro,
    padraoErroPrincipal,
    detalhesQuestoes,
  }
}
