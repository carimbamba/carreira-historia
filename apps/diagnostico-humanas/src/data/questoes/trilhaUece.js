/**
 * Trilha opcional para o Ensino Médio (1º, 2º e 3º anos):
 * 4 questões autorais (1 por eixo) no padrão do vestibular da UECE,
 * com forte articulação entre História do Ceará, historiografia crítica e Brasil.
 */
export const QUESTOES_TRILHA_UECE = [
  {
    id: 'uece-q1',
    eixo: 'leitura-fonte',
    origemTag: 'Padrão UECE · História do Ceará',
    tema: 'Abolição no Ceará e Revisão Historiográfica',
    periodo: 'Ceará, 1880–1884',
    tipoTextoBase: 'Fonte iconográfica + Historiografia',
    midia: {
      src: '/media/dragao-do-mar.jpg',
      alt: 'Litografia histórica de Ângelo Agostini retratando Francisco José do Nascimento, o Dragão do Mar.',
      legenda:
        'AGOSTINI, Ângelo. Retrato de Francisco José do Nascimento (o Dragão do Mar), século XIX. Domínio público.',
      descricaoAcessivel:
        'Ilustração do século XIX destacando o líder jangadeiro de Fortaleza dentro de moldura comemorativa abolicionista.',
    },
    comparacao: {
      titulo: 'Leituras historiográficas sobre o 25 de março de 1884 no Ceará',
      textoA: {
        rotulo: 'Memória tradicional ("Terra da Luz")',
        conteudo:
          'Exalta a abolição cearense exclusivamente como ato heroico e harmônico de elites letradas benevolentes e líderes isolados.',
      },
      textoB: {
        rotulo: 'Historiografia social contemporânea',
        conteudo:
          'Articula a queda demográfica causada pelas secas e pelo tráfico interprovincial à ação decisiva de libertos, jangadeiros, associações negras e fugas cotidianas.',
      },
    },
    habilidadeBncc:
      'EM13CHS101 — Analisar e comparar diferentes fontes e narrativas expressas em diversas linguagens.',
    enunciado:
      'Questões da UECE sobre História do Ceará cobram com frequência o confronto entre memória heroica e análise historiográfica. Considerando o quadro acima, a historiografia contemporânea sobre a abolição cearense de 25 de março de 1884 destaca que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'não havia pessoas escravizadas no Ceará antes de 1880 devido ao clima semiárido.',
        comentario:
          'Incorreta. Houve trabalho escravizado no Ceará (na pecuária, charqueadas, algodão e serviços urbanos); o tráfico interprovincial reduziu o plantel a partir da década de 1870.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'a antecipação cearense combinou fatores econômicos (como secas e tráfico interno para o Sudeste) ao protagonismo de trabalhadores negros, libertos e jangadeiros.',
        comentario:
          'Correta. A revisão historiográfica supera a visão puramente hagiográfica sem apagar a coragem da greve de 1881 e dos clubes de libertos.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'os jangadeiros de Fortaleza entraram em greve para defender a retomada do tráfico negreiro atlântico.',
        comentario:
          'Incorreta. A greve de 1881 fechou o porto justamente contra o embarque de pessoas escravizadas para o Sudeste.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'a província do Ceará proclamou sua independência definitiva do Brasil em 25 de março de 1884.',
        comentario:
          'Incorreta. O 25 de março de 1884 marca a extinção formal da escravidão na província do Ceará, que continuou integrando o Império.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Na prova da UECE, desconfie de alternativas que atribuem a abolição no Ceará apenas à "bondade das elites" ou à inexistência de escravidão na província.',
  },
  {
    id: 'uece-q2',
    eixo: 'cronologia-processos',
    origemTag: 'Padrão UECE · História do Ceará',
    tema: 'Rodolfo Teófilo, Seca e Vacinação em Fortaleza',
    periodo: 'Ceará, 1877–1904',
    tipoTextoBase: 'Fonte iconográfica + Cronologia',
    midia: {
      src: '/media/rodolfo-teofilo.jpg',
      alt: 'Retrato histórico do farmacêutico, escritor e sanitarista Rodolfo Teófilo.',
      legenda:
        'Retrato histórico de Rodolfo Marcos Teófilo (1853–1932). Domínio público.',
      descricaoAcessivel:
        'Fotografia em preto e branco de meio corpo mostrando Rodolfo Teófilo de paletó, gravata e bigode, no início do século XX.',
    },
    linhaDoTempo: [
      {
        marco: '1877–1879 (1878 — "Dia dos Mil Mortos")',
        descricao:
          'Grande Seca empurra retirantes para Fortaleza; superlotação e fome agravam epidemia devastadora de varíola.',
      },
      {
        marco: '1900–1901 — Produção e campanha da vacina',
        descricao:
          'Diante da omissão da oligarquia acciolina, o farmacêutico Rodolfo Teófilo produz linfa antivariólica própria e percorre bairros pobres vacinando de porta em porta.',
      },
      {
        marco: '1904 — Contraste com o Rio de Janeiro',
        descricao:
          'Enquanto no Rio a vacinação obrigatória estatal desencadeou a Revolta da Vacina, em Fortaleza Teófilo atuou por persuasão e educação sanitária independente.',
      },
    ],
    habilidadeBncc:
      'EM13CHS102 — Analisar circunstâncias históricas de matrizes conceituais, comparando narrativas e agentes sociais.',
    enunciado:
      'Comparando o processo histórico cearense conduzido por Rodolfo Teófilo (1900–1904) à Revolta da Vacina no Rio de Janeiro (1904), observa-se uma distinção fundamental quanto à:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'atuação civil e persuasiva de Teófilo junto às periferias de Fortaleza, em conflito com o descaso do governo estadual oligárquico, em contraste com a imposição coercitiva federal no Rio.',
        comentario:
          'Correta. Rodolfo Teófilo enfrentou a oligarquia de Nogueira Accioli produzindo a vacina por conta própria e convencendo os moradores casa a casa.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'adoção da vacinação obrigatória militar no Ceará já em 1878 pelo governo de Nogueira Accioli.',
        comentario:
          'Incorreta. A oligarquia acciolina entrou em atrito com Teófilo e não promoveu campanha ampla em 1878 (quando a cidade sofreu mortalidade altíssima).',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'proibição da farmacologia no Ceará até a inauguração do SUS na década de 1980.',
        comentario:
          'Incorreta. Teófilo atuava como farmacêutico diplomado na virada do século XIX para o XX; o SUS é de 1988.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'ausência de qualquer ligação entre secas sertanejas, migração para a capital e surtos epidêmicos em Fortaleza.',
        comentario:
          'Incorreta. Os surtos graves de varíola em 1878 e 1900 ligaram-se diretamente ao êxodo de flagelados das secas sem assistência sanitária.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'A comparação entre Fortaleza (Rodolfo Teófilo) e Rio de Janeiro (Oswaldo Cruz) é excelente para provas da UECE e repertórios sobre saúde pública e confiança científica.',
  },
  {
    id: 'uece-q3',
    eixo: 'conceitos-politicos',
    origemTag: 'Padrão UECE · Política e Ceará',
    tema: 'Confederação do Equador (1824) e Sedição de Juazeiro (1914)',
    periodo: 'Ceará, 1824 e 1914',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Dois conflitos entre poder central e forças regionais no Ceará',
      colunas: ['Movimento', 'Contexto e poder central enfrentado', 'Lideranças e desfecho no Ceará'],
      linhas: [
        [
          'Confederação do Equador (1824)',
          'Reação à dissolução da Constituinte de 1823 e à Carta autoritária de D. Pedro I (Poder Moderador)',
          'Tristão Gonçalves, Padre Mororó e Pereira Filgueiras proclamam república no Ceará; movimento reprimido pelo Império com fuzilamentos',
        ],
        [
          'Sedição de Juazeiro (1914)',
          'Conflito desencadeado pela Política das Salvações (Hermes da Fonseca) após a eleição de Franco Rabelo contra a antiga oligarquia acciolina',
          'Padre Cícero e Floro Bartolomeu articulam resistência no Cariri e marcham sobre Fortaleza, depondo Franco Rabelo',
        ],
      ],
      fonte:
        'Síntese historiográfica baseada em documentação do Instituto do Ceará / FGV CPDOC.',
    },
    habilidadeBncc:
      'EM13CHS603 — Analisar a formação de diferentes países e suas experiências políticas, regimes de governo e conflitos de poder.',
    enunciado:
      'Ao cotejar a Confederação do Equador (1824) e a Sedição de Juazeiro (1914) no quadro comparativo, identifica-se uma diferença política essencial entre os dois episódios:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'ambos os movimentos instauraram com sucesso uma república socialista no Cariri durante o século XIX.',
        comentario:
          'Incorreta. Nem 1824 (liberal-republicano) nem 1914 (disputa oligárquica e coronelista na República Velha) tinham projeto socialista.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'em 1824, Padre Cícero comandou tropas imperiais contra os jangadeiros de Fortaleza.',
        comentario:
          'Incorreta. Padre Cícero viveu entre 1844 e 1934 e atuou na Sedição de Juazeiro de 1914.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'enquanto 1824 teve caráter republicano, federalista e antiautoritário contra D. Pedro I, a Sedição de 1914 expressou disputas entre oligarquias e o poder federal na Primeira República.',
        comentario:
          'Correta. A UECE valoriza distinguir projetos políticos: em 1824 disputava-se a forma de Estado e Constituição contra o absolutismo imperial; em 1914, a recomposição de forças coronelistas e oligárquicas na República.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'Franco Rabelo liderou a Confederação do Equador ao lado de Tristão Gonçalves contra Hermes da Fonseca.',
        comentario:
          'Incorreta. A alternativa mistura personagens de 1824 (Tristão Gonçalves) e de 1914 (Franco Rabelo e Hermes da Fonseca).',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Evite colocar todas as "revoltas no Ceará" no mesmo balaio conceitual: 1824 foi ruptura republicana contra o Império; 1914 integrou as disputas oligárquicas da Primeira República.',
  },
  {
    id: 'uece-q4',
    eixo: 'repertorio-redacao',
    origemTag: 'Padrão UECE · Cidadania e Cultura',
    tema: 'Patrimônio, Memória Urbana e Visibilidade Social',
    periodo: 'Brasil e Ceará Contemporâneos',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'A preservação de antigos marcos urbanos — como estações ferroviárias, bairros históricos e acervos comunitários — permite que moradores reconheçam a própria história fora dos grandes monumentos oficiais, fortalecendo o senso de pertencimento e o direito à cidade.',
    referencia:
      'Síntese didática sobre patrimônio cultural, memória local e cidadania (BNCC · EM13CHS502 e EM13CHS601).',
    habilidadeBncc:
      'EM13CHS502 — Desnaturalizar formas de desigualdade e promover ações que fortaleçam cidadania e identidade cultural.',
    enunciado:
      'Em provas discursivas e redações alinhadas ao perfil da UECE e do ENEM, defender políticas de educação patrimonial em bairros históricos sustenta-se no argumento de que o patrimônio:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'deve restringir-se exclusivamente a palácios antigos do centro político, ignorando memórias operárias e ferroviárias.',
        comentario:
          'Incorreta. A concepção moderna de patrimônio valoriza bens materiais e imateriais de trabalhadores, bairros e comunidades.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'impede a renovação urbana e proíbe qualquer atividade educativa ou turística em estações antigas.',
        comentario:
          'Incorreta. A requalificação cultural transforma espaços preservados em equipamentos vivos de ensino e cultura.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'só adquire valor histórico quando é vendido à iniciativa privada sem acesso gratuito da população.',
        comentario:
          'Incorreta. O patrimônio cultural cumpre função pública e educativa de acesso democrático.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'democratiza o direito à memória ao valorizar sujeitos cotidianos e transformar a história local em exercício ativo de cidadania.',
        comentario:
          'Correta. Ao sair apenas dos "grandes vultos", a educação patrimonial inclui trabalhadores, bairros e saberes comunitários na história pública.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Articular patrimônio cultural e direito à memória local gera repertório sólido tanto para vestibulares regionais (como a UECE) quanto para a redação do ENEM.',
  },
]
