/**
 * Trilha opcional para o 9º ano: 4 questões (1 por eixo) no estilo de seleções
 * para Institutos Federais (IFCE e demais IFs da Rede Federal).
 */
export const QUESTOES_TRILHA_IF = [
  {
    id: 'if-q1',
    eixo: 'leitura-fonte',
    origemTag: 'Padrão IF · IFCE e Rede Federal',
    tema: 'Abolição no Ceará e Leitura Iconográfica',
    periodo: 'Ceará, séc. XIX (1881–1884)',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/dragao-do-mar.jpg',
      alt: 'Ilustração histórica de Ângelo Agostini retratando Francisco José do Nascimento, o Dragão do Mar, à frente de jangadeiros abolicionistas.',
      legenda:
        'AGOSTINI, Ângelo. Retrato de Francisco José do Nascimento (o Dragão do Mar), século XIX. Domínio público.',
      descricaoAcessivel:
        'Litografia em preto e branco destacando o líder jangadeiro cearense em trajes simples de trabalhador marítimo, cercado por moldura comemorativa abolicionista do século XIX.',
    },
    habilidadeBncc:
      'EF08HI19 — Formular questionamentos sobre o legado da escravidão nas Américas, com base na seleção e consulta de fontes.',
    enunciado:
      'As seleções para Institutos Federais (como o IFCE) costumam cruzar história regional e nacional por meio de fontes de época. A homenagem ilustrada por Ângelo Agostini refere-se à greve dos jangadeiros de 1881 em Fortaleza, que teve como papel histórico:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'bloquear o embarque de pessoas escravizadas no porto do Ceará para o tráfico interprovincial rumo ao Sudeste.',
        comentario:
          'Correta. Sob liderança de Chico da Matilde (Dragão do Mar), os jangadeiros fecharam o porto ao embarque negreiro, impulsionando o processo que culminou na abolição cearense em 25 de março de 1884.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'organizar a exportação de escravizados cearenses para trabalhar nas minas de ouro da Inglaterra.',
        comentario:
          'Incorreta. A greve teve sentido exatamente oposto: impedir o embarque e o comércio de pessoas escravizadas.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'apoiar o decreto de D. Pedro II que proibiu todas as associações abolicionistas em Acarape.',
        comentario:
          'Incorreta. Acarape (atual Redenção) destacou-se justamente pelo pioneirismo emancipacionista em 1883.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'substituir imediatamente todas as jangadas por navios nucleares no porto do Mucuripe.',
        comentario:
          'Incorreta. Navios nucleares são tecnologia muito posterior ao século XIX.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Em provas de IFs, o recorte regional (como Ceará 1881–1884) conecta mobilização popular de trabalhadores livres e libertos à crise nacional do escravismo.',
  },
  {
    id: 'if-q2',
    eixo: 'cronologia-processos',
    origemTag: 'Padrão IF · Rede Federal',
    tema: 'Abolição no Ceará e Fim da Escravidão no Brasil',
    periodo: 'Brasil e Ceará, 1881–1888',
    tipoTextoBase: 'Síntese didática',
    linhaDoTempo: [
      {
        marco: '1881 — Greve dos Jangadeiros (Fortaleza)',
        descricao:
          'Paralisação do embarque de escravizados no porto cearense.',
      },
      {
        marco: '1883 — Emancipação em Acarape (atual Redenção)',
        descricao:
          'Município cearense antecipa o fim do cativeiro em âmbito local.',
      },
      {
        marco: '25 de março de 1884 — Abolição no Ceará',
        descricao:
          'Primeira província brasileira a extinguir formalmente a escravidão em seu território.',
      },
      {
        marco: '13 de maio de 1888 — Lei Áurea',
        descricao:
          'Extinção legal da escravidão em todo o Império do Brasil, sem reforma agrária nem indenização aos libertos.',
      },
    ],
    habilidadeBncc:
      'EF09HI01 — Descrever e contextualizar os principais aspectos sociais, culturais, econômicos e políticos da emergência da República no Brasil.',
    enunciado:
      'A análise da cronologia acima permite concluir que a abolição da escravidão no Brasil em 1888:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'ocorreu repentinamente em maio de 1888 sem qualquer antecedente provincial ou pressão popular.',
        comentario:
          'Incorreta. A Lei Áurea coroou anos de mobilização abolicionista, fugas, alforrias e emancipações provinciais (como Ceará e Amazonas em 1884).',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'B',
        texto:
          'foi impulsionada primeiro na Corte do Rio de Janeiro para depois chegar ao Ceará na década de 1890.',
        comentario:
          'Incorreta. O Ceará aboliu a escravidão em 1884, quatro anos antes da Lei Áurea.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'resultou de um processo acumulativo de pressões sociais, crises regionais do sistema escravista e emancipações antecipadas.',
        comentario:
          'Correta. A cronologia evidencia a força das mobilizações locais, combinadas ao desgaste econômico e político do cativeiro.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'assegurou de imediato acesso gratuito à terra e escolas técnicas federais a todos os ex-escravizados.',
        comentario:
          'Incorreta. Não houve política de inclusão fundiária aos libertos, e as escolas de aprendizes artífices (origem dos IFs) só foram criadas em 1909.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Provas técnicas valorizam compreender processos acumulativos no tempo, evitando atribuir uma transformação histórica inteira a um único decreto isolado.',
  },
  {
    id: 'if-q3',
    eixo: 'conceitos-politicos',
    origemTag: 'Padrão IF · Rede Federal',
    tema: 'Industrialização, Trabalho e Ensino Profissional',
    periodo: 'Brasil, séc. XX (1909–1943)',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Transformações do trabalho urbano no Brasil Republicano',
      colunas: ['Contexto histórico', 'Medida estatal / Processo'],
      linhas: [
        [
          '1909 — Governo Nilo Peçanha',
          'Criação das 19 Escolas de Aprendizes Artífices (origem histórica da Rede Federal de Educação Profissional)',
        ],
        [
          'Décadas de 1930–1940',
          'Aceleração da industrialização urbana, criação da CLT (1943) e valorização da qualificação técnica',
        ],
      ],
      fonte:
        'Síntese histórica sobre educação profissional e industrialização brasileira (BNCC EF09HI06).',
    },
    habilidadeBncc:
      'EF09HI06 — Identificar e discutir o papel do trabalhismo como força política, social e cultural no Brasil.',
    enunciado:
      'Observando as mudanças do mundo do trabalho registradas na tabela, compreende-se que a expansão do ensino técnico e das leis trabalhistas na primeira metade do século XX acompanhou:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a transição progressiva de uma economia exclusivamente agrária para o crescimento urbano-industrial e a demanda por qualificação.',
        comentario:
          'Correta. O avanço das fábricas e cidades exigiu formação técnica de operários e regulação estatal das relações de trabalho.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'o fechamento de todas as cidades brasileiras para retornar ao trabalho escravizado no campo.',
        comentario:
          'Incorreta. A escravidão havia terminado em 1888 e o período analisado é de urbanização crescente.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'a proibição constitucional da educação pública gratuita em todos os estados.',
        comentario:
          'Incorreta. As Escolas de Aprendizes Artífices abriram ensino profissional público, ainda que inicialmente focado em grupos vulneráveis.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'a eliminação completa de qualquer desigualdade salarial entre regiões brasileiras em 1909.',
        comentario:
          'Incorreta. A industrialização concentrou-se inicialmente no Sudeste e manteve fortes disparidades regionais.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Conhecer a própria história do ensino técnico brasileiro (desde 1909 até os Institutos Federais atuais) ajuda a interpretar questões de trabalho e cidadania nos exames dos IFs.',
  },
  {
    id: 'if-q4',
    eixo: 'repertorio-redacao',
    origemTag: 'Padrão IF · IFCE e Rede Federal',
    tema: 'Cidadania e Inclusão Social',
    periodo: 'Brasil Contemporâneo',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Na prova de seleção dos Institutos Federais, textos de Ciências Humanas frequentemente associam ciência, tecnologia e função social da escola pública: não basta produzir inovação técnica se o acesso ao conhecimento permanecer restrito a poucos grupos sociais.',
    referencia:
      'Síntese didática sobre democratização da educação e cidadania (BNCC · EF09HI23).',
    habilidadeBncc:
      'EF09HI23 — Identificar direitos civis, políticos e sociais expressos na Constituição de 1988 e relacioná-los à noção de cidadania.',
    enunciado:
      'Articulando essa reflexão aos direitos sociais previstos na Constituição de 1988, uma proposta coerente de democratização tecnológica e educacional exige:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'restringir bibliotecas, laboratórios e internet apenas a estudantes que pagam mensalidades privadas.',
        comentario:
          'Incorreta. Essa medida ampliaria a exclusão educacional, contrariando o direito social à educação.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'substituir o ensino de História e Humanas por treinamento exclusivamente mecânico sem pensamento crítico.',
        comentario:
          'Incorreta. A formação integral articula ciência, tecnologia e leitura crítica da sociedade.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'eliminar políticas de acessibilidade para estudantes com deficiência ou neurodivergência.',
        comentario:
          'Incorreta. A inclusão escolar é princípio constitucional e garante equidade na aprendizagem.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'combinar investimento em infraestrutura escolar, acessibilidade e políticas de permanência estudantil.',
        comentario:
          'Correta. Garantir acesso e permanência transforma tecnologia e ensino público em instrumentos efetivos de cidadania.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Em exames de IFs, tecnologia e educação pública aparecem juntas como ferramentas de inclusão social e redução de desigualdades.',
  },
]
