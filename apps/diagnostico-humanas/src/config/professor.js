/**
 * Configurações centrais do professor para exibição no aplicativo
 * e geração automática do link de WhatsApp no painel de resultado.
 *
 * Edite apenas os valores deste objeto para personalizar com seus dados reais.
 */
export const professorConfig = {
  // Nome exibido na tela inicial, no painel de resultado e na assinatura da mensagem
  nome: 'Prof. Pedro Vinicius',

  // Iniciais exibidas no monograma do cartão de apresentação (2 letras)
  iniciais: 'PV',

  // Título profissional exibido logo abaixo do nome
  titulo: 'Professor de História e Ciências Humanas',

  // Subtítulo curto de atuação
  especialidade:
    'ENEM, UECE, IFCE, Ensino Médio, Fundamental II e Educação Inclusiva',

  // Mini biografia apresentada na tela inicial
  miniBio:
    'Professor de História licenciado pela UECE, pós-graduado em História do Brasil e História da Arte e formado em Desenvolvimento FullStack (IEL-Ceará). Finalista da ONHB e pesquisador apresentado em congresso internacional (APEBNL, Países Baixos), combina leitura crítica de fontes, metodologias ativas e análise de dados para elevar o desempenho em Ciências Humanas e Redação.',

  // Substitua pelo seu número com DDI + DDD, somente números (ex.: 5585987654321)
  whatsappNumero: '5585991581057',

  // Formato legível exibido como referência discreta na interface (opcional)
  whatsappExibicao: '(85) 99158-1057',

  // Textos da oferta de conversão exibida ao final do diagnóstico
  ofertaDevolutiva: {
    titulo: 'Agende sua devolutiva gratuita de 15 minutos',
    descricao:
      'Envie seu diagnóstico pelo WhatsApp para receber uma análise comentada do seu gargalo prioritário e um plano objetivo de estudo para as próximas semanas.',
    textoBotao: 'Enviar resultado e agendar devolutiva',
  },
}
