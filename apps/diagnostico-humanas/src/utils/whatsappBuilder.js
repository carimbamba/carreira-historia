/**
 * Monta o texto estruturado do diagnóstico para envio pelo WhatsApp ou cópia.
 */
export function buildDiagnosticSummaryText({
  studentName,
  audienceRole = 'estudante',
  trackSummary,
  diagnostic,
  professorName,
  diagnosticCode,
}) {
  const nomeLimpo = typeof studentName === 'string' ? studentName.trim() : ''
  const saudacao = professorName ? `Olá, ${professorName}!` : 'Olá!'

  const linhasEixos = diagnostic.desempenhoPorEixo.map(
    (eixo) =>
      `- ${eixo.nomeCurto}: ${eixo.acertos}/${eixo.total} (${eixo.percentual}%)`,
  )

  const papelTexto =
    audienceRole === 'responsavel'
      ? 'Perfil: Responsável acompanhando estudante'
      : 'Perfil: Estudante'

  const pedidoDevolutiva =
    audienceRole === 'responsavel'
      ? 'Gostaria de agendar a devolutiva gratuita de 15 minutos para alinhar o plano de estudo e acompanhamento.'
      : 'Gostaria de agendar minha devolutiva gratuita de 15 minutos e receber as orientações para o meu gargalo prioritário.'

  const blocos = [
    `${saudacao} Concluí o Diagnóstico de História e Ciências Humanas.`,
    nomeLimpo ? `Nome: ${nomeLimpo}` : null,
    papelTexto,
    diagnosticCode ? `Código do diagnóstico: ${diagnosticCode}` : null,
    trackSummary ? `Série / Trilha: ${trackSummary}` : null,
    `Pontuação geral: ${diagnostic.acertos}/${diagnostic.totalQuestoes} (${diagnostic.percentualGeral}%)`,
    '',
    'Desempenho por eixo:',
    ...linhasEixos,
    '',
    `Ponto forte: ${diagnostic.pontoForte.titulo}`,
    `Gargalo prioritário: ${diagnostic.gargaloPrioritario.titulo}`,
    diagnostic.padraoErroPrincipal
      ? `Padrão de erro mais frequente: ${diagnostic.padraoErroPrincipal.tipo}`
      : null,
    '',
    pedidoDevolutiva,
  ]

  return blocos.filter((linha) => linha !== null).join('\n')
}

/**
 * Gera a URL oficial wa.me com a mensagem codificada para o número configurado.
 */
export function buildWhatsAppUrl({ whatsappNumero, message }) {
  const digits = String(whatsappNumero || '').replace(/\D/g, '')
  const encodedMessage = encodeURIComponent(message || '')
  return `https://wa.me/${digits}?text=${encodedMessage}`
}
