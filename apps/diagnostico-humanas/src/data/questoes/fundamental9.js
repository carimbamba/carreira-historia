/**
 * Questões diagnósticas — 9º ano do Ensino Fundamental II (BNCC · EF09HI).
 */
export const QUESTOES_9_ANO = [
  {
    id: 'f9-q1',
    eixo: 'leitura-fonte',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Primeira República e Exclusão Eleitoral',
    periodo: 'Brasil, 1891',
    tipoTextoBase: 'Fonte primária',
    textoBase:
      'Art 70 – São eleitores os cidadãos maiores de 21 anos que se alistarem na forma da lei. § 1º – Não podem alistar-se eleitores para as eleições federais ou para as dos Estados: 1º) os mendigos; 2º) os analfabetos; 3º) as praças de pré [...]; 4º) os religiosos de ordens monásticas [...] sujeitas a voto de obediência [...].',
    referencia:
      'BRASIL. Constituição da República dos Estados Unidos do Brasil, 24 de fevereiro de 1891. Portal da Legislação (Planalto).',
    habilidadeBncc:
      'EF09HI01 — Descrever e contextualizar os principais aspectos sociais, culturais, econômicos e políticos da emergência da República no Brasil.',
    enunciado:
      'Embora tenha eliminado o critério de renda mínima do Império, a primeira Constituição republicana manteve forte restrição política no Artigo 70 porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'tornou obrigatório o voto das mulheres e dos analfabetos em todo o país.',
        comentario:
          'Incorreta. Analfabetos foram proibidos expressamente de se alistar, e mulheres só conquistaram o voto em 1932.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'ao proibir o alistamento de analfabetos em um país majoritariamente sem escolarização, excluiu grande parte da população pobre e negra das urnas.',
        comentario:
          'Correta. A barreira da alfabetização restringiu o eleitorado a uma minoria e facilitou o controle oligárquico e o coronelismo.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'garantiu que todos os ex-escravizados recém-libertos em 1888 votassem em urnas eletrônicas.',
        comentario:
          'Incorreta. O voto era aberto/impresso e a urna eletrônica brasileira foi implantada apenas na década de 1990.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'entregou a organização das eleições estaduais às ordens religiosas monásticas.',
        comentario:
          'Incorreta. O inciso 4º proibiu justamente o voto de religiosos submetidos a voto de obediência.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'A mudança de Monarquia para República não democratizou imediatamente o voto: a exclusão dos analfabetos durou até 1985.',
  },
  {
    id: 'f9-q2',
    eixo: 'cronologia-processos',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Da Segunda Guerra à Criação da ONU',
    periodo: 'Século XX, 1929–1948',
    tipoTextoBase: 'Síntese didática',
    linhaDoTempo: [
      {
        marco: '1929 — Crise econômica mundial',
        descricao:
          'Quebra da Bolsa de Nova York aprofunda desemprego e instabilidade política na Europa e nas Américas.',
      },
      {
        marco: '1939–1945 — Segunda Guerra Mundial',
        descricao:
          'Conflito global marcado pelo nazifascismo, pelo Holocausto e pela destruição de dezenas de milhões de vidas.',
      },
      {
        marco: '1945 — Fundação da ONU',
        descricao:
          'Criação da Organização das Nações Unidas visando mediação diplomática, segurança coletiva e cooperação internacional.',
      },
      {
        marco: '1948 — Declaração Universal dos Direitos Humanos',
        descricao:
          'Afirmação internacional de direitos civis, políticos e sociais básicos inerentes a todos os seres humanos.',
      },
    ],
    habilidadeBncc:
      'EF09HI15 — Discutir as motivações que levaram à criação da Organização das Nações Unidas (ONU) no contexto do pós-guerra e os propósitos dessa organização.',
    enunciado:
      'Relacionando os acontecimentos da sequência histórica acima, compreende-se que a criação da ONU em 1945 teve como motivação central:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'implantar um governo militar único que extinguisse todas as soberanias nacionais.',
        comentario:
          'Incorreta. A ONU foi estruturada como organização intergovernamental de Estados soberanos, não um governo militar único.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'financiar a reconstrução exclusiva do exército nazista na Alemanha.',
        comentario:
          'Incorreta. A ONU nasceu da coalizão vencedora contra o Eixo (Alemanha nazista, Itália fascista e Japão imperial).',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'construir mecanismos diplomáticos permanentes para evitar novos conflitos mundiais e proteger os direitos humanos após o fracasso da Liga das Nações.',
        comentario:
          'Correta. Diante das devastações da Segunda Guerra e da impotência da antiga Liga das Nações, buscou-se um organismo multilateral mais abrangente.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'proibir o comércio internacional entre a Europa e o continente americano.',
        comentario:
          'Incorreta. O pós-guerra buscou reorganizar e ampliar fluxos econômicos e cooperação multilateral.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'A ONU e a Declaração de 1948 representam uma resposta histórica direta às tragédias da década de 1930 e da Segunda Guerra Mundial.',
  },
  {
    id: 'f9-q3',
    eixo: 'conceitos-politicos',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Ditadura Civil-Militar e Estado de Exceção',
    periodo: 'Brasil, 1968',
    tipoTextoBase: 'Fonte primária',
    textoBase:
      'Art. 2º — O Presidente da República poderá decretar o recesso do Congresso Nacional, das Assembléias Legislativas e das Câmaras de Vereadores [...]. Art. 10 — Fica suspensa a garantia de habeas corpus, nos casos de crimes políticos, contra a segurança nacional, a ordem econômica e social e a economia popular.',
    referencia:
      'BRASIL. Ato Institucional nº 5 (AI-5), de 13 de dezembro de 1968. Presidência da República — Legislação Histórica.',
    habilidadeBncc:
      'EF09HI19 — Identificar e compreender o processo que resultou na ditadura civil-militar no Brasil e discutir questões relacionadas à memória e à justiça sobre violação dos direitos humanos.',
    enunciado:
      'Decretado em dezembro de 1968 durante a ditadura militar, o AI-5 suspendeu pilares básicos de uma democracia constitucional ao:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'permitir ao Executivo fechar o Poder Legislativo e retirar a defesa judicial contra prisões políticas arbitrárias.',
        comentario:
          'Correta. Fechar o Parlamento e suspender o habeas corpus concentrou poderes excepcionais no Executivo e abriu caminho para prisões ilegais, censura e tortura.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'convocar imediatamente eleições presidenciais diretas com participação de todos os partidos.',
        comentario:
          'Incorreta. O AI-5 representou o endurecimento máximo do regime; eleições diretas presidenciais só voltaram em 1989.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'ampliar a autonomia das Assembleias Legislativas estaduais para julgar ministros militares.',
        comentario:
          'Incorreta. O Art. 2º dava ao Presidente poder para colocar Assembleias estaduais em recesso.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'promulgar a Constituição cidadã de 1988 e legalizar todos os sindicatos.',
        comentario:
          'Incorreta. A Constituição de 1988 foi promulgada vinte anos depois, com a redemocratização.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Na democracia, Legislativo e Judiciário independentes freiam abusos do Executivo; atos de exceção como o AI-5 desmontam exatamente esses freios.',
  },
  {
    id: 'f9-q4',
    eixo: 'repertorio-redacao',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Constituição de 1988 e Cidadania',
    periodo: 'Brasil Contemporâneo, 1988',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/constituicao-1988.jpg',
      alt: 'Ulysses Guimarães ergue o exemplar da Constituição Federal de 1988 no plenário da Assembleia Nacional Constituinte.',
      legenda:
        'Promulgação da Constituição da República Federativa do Brasil (5 de outubro de 1988). Foto: Agência Brasil (CC BY 3.0 BR).',
      descricaoAcessivel:
        'Fotografia histórica em plenário lotado mostrando o deputado Ulysses Guimarães em pé, segurando ao alto o livro aberto da nova Constituição brasileira.',
    },
    habilidadeBncc:
      'EF09HI23 — Identificar direitos civis, políticos e sociais expressos na Constituição de 1988 e relacioná-los à noção de cidadania e combate ao preconceito.',
    enunciado:
      'Promulgada após o fim da ditadura militar e intensa participação de movimentos sociais, a Constituição de 1988 é um repertório central no Brasil atual porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'manteve a censura prévia à imprensa e proibiu novamente o voto dos analfabetos.',
        comentario:
          'Incorreta. A Constituição de 1988 garantiu liberdade de expressão, vedou a censura e consolidou o voto facultativo aos analfabetos.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'foi redigida exclusivamente por generais sem debate parlamentar nem emendas populares.',
        comentario:
          'Incorreta. A Assembleia Constituinte (1987–1988) contou com amplo debate e dezenas de emendas populares.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'C',
        texto:
          'extinguiu a saúde pública universal e tornou o racismo crime afiançável.',
        comentario:
          'Incorreta. A Carta de 1988 criou o SUS e definiu o racismo como crime inafiançável e imprescritível.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'ampliou direitos civis, políticos e sociais (como SUS, educação e combate ao racismo), consolidando o pacto democrático.',
        comentario:
          'Correta. A "Constituição Cidadã" vinculou democracia política à garantia de direitos sociais e proteção contra discriminações.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'A foto histórica de 1988 sintetiza a passagem do regime autoritário para o Estado Democrático de Direito, referência fundamental em debates cidadãos.',
  },
  {
    id: 'f9-q5',
    eixo: 'leitura-fonte',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Trabalhismo e Era Vargas',
    periodo: 'Brasil, 1930–1945',
    tipoTextoBase: 'Síntese didática',
    comparacao: {
      titulo: 'Duas faces da política trabalhista na Era Vargas',
      textoA: {
        rotulo: 'Conquistas reguladas por lei',
        conteudo:
          'Consolidação das Leis do Trabalho (CLT, 1943): jornada de 8 horas, férias remuneradas, salário mínimo e Justiça do Trabalho para trabalhadores urbanos formais.',
      },
      textoB: {
        rotulo: 'Controle político e limites',
        conteudo:
          'Sindicatos atrelados ao Estado (imposto sindical e proibição de greves no Estado Novo) e exclusão inicial dos trabalhadores rurais dessa proteção.',
      },
    },
    habilidadeBncc:
      'EF09HI06 — Identificar e discutir o papel do trabalhismo como força política, social e cultural no Brasil, em diferentes escalas.',
    enunciado:
      'Ao cruzar os dois quadros acima, a leitura equilibrada sobre o trabalhismo varguista indica que essa política:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'atendeu apenas a reivindicações antigas sem nenhuma tentativa de controle estatal sobre os sindicatos.',
        comentario:
          'Incorreta. O Estado Novo tutelou os sindicatos e reprimiu lideranças operárias autônomas.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'B',
        texto:
          'atendeu a demandas operárias por direitos urbanos ao mesmo tempo em que submeteu os sindicatos ao controle do Estado.',
        comentario:
          'Correta. A historiografia supera a ideia de "pura doação" ou "puro engano": houve direitos reais conquistados após décadas de greves, sob forte tutela estatal.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'garantiu desde 1930 os mesmos direitos trabalhistas aos trabalhadores rurais e urbanos.',
        comentario:
          'Incorreta. A extensão ampla de direitos ao campo só avançou nas décadas seguintes (como no Estatuto do Trabalhador Rural de 1963).',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'extinguiu o salário mínimo e todas as leis trabalhistas durante a década de 1940.',
        comentario:
          'Incorreta. Foi exatamente em 1940 que o salário mínimo foi regulamentado e em 1943 promulgou-se a CLT.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'O trabalhismo articulou ganhos materiais para o operariado urbano e enquadramento corporativo sindical — entender essa ambiguidade evita visões simplistas.',
  },
  {
    id: 'f9-q6',
    eixo: 'cronologia-processos',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Expansão do Direito ao Voto no Brasil',
    periodo: 'Brasil, 1891–1988',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Marcos legais da cidadania eleitoral na República Brasileira',
      colunas: ['Marco / Ano', 'Mudança ou limite principal'],
      linhas: [
        [
          'Constituição de 1891',
          'Fim do critério de renda; mantém exclusão de analfabetos, mendigos e mulheres',
        ],
        [
          'Código Eleitoral de 1932',
          'Conquista do voto feminino e criação da Justiça Eleitoral',
        ],
        [
          'Emenda Constitucional nº 25 (1985)',
          'Estende o direito ao voto aos cidadãos analfabetos',
        ],
        [
          'Constituição de 1988',
          'Consolida voto universal, direto, secreto e facultativo a jovens de 16–17 anos, maiores de 70 e analfabetos',
        ],
      ],
      fonte:
        'Síntese legislativa baseada em Planalto / TSE (BNCC EF09HI01 e EF09HI23).',
    },
    habilidadeBncc:
      'EF09HI23 — Identificar direitos civis, políticos e sociais expressos na Constituição de 1988 e relacioná-los à noção de cidadania.',
    enunciado:
      'A leitura cronológica da tabela demonstra que o sufrágio universal no Brasil:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'foi fruto de conquistas graduais ao longo de quase um século de lutas sociais e reformas legais até 1988.',
        comentario:
          'Correta. Mulheres só votaram em 1932, analfabetos em 1985 e jovens de 16–17 anos em 1988, evidenciando construção histórica contínua.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'existiu de forma plena e irrestrita desde a Proclamação da República em 1889.',
        comentario:
          'Incorreta. Em 1891 a maioria da população adulta permanecia excluída do direito ao voto.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'retirou em 1932 o direito de voto que as mulheres já possuíam na Constituição de 1891.',
        comentario:
          'Incorreta. Foi exatamente em 1932 que o Código Eleitoral passou a reconhecer o voto feminino.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'impediu pessoas com mais de 70 anos de votarem após 1988.',
        comentario:
          'Incorreta. Voto facultativo significa direito garantido sem obrigatoriedade, não proibição.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'O voto universal não foi "dado pronto" em 1889: cada grupo excluído precisou disputar espaço legal e político ao longo do século XX.',
  },
  {
    id: 'f9-q7',
    eixo: 'conceitos-politicos',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Crises do Capitalismo e Regimes Totalitários',
    periodo: 'Período Entreguerras, 1919–1939',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Após a Primeira Guerra Mundial e a Crise de 1929, países europeus como Itália e Alemanha enfrentaram hiperinflação, desemprego em massa e descrédito das democracias liberais. Nesse ambiente, movimentos fascistas e nazistas combinaram nacionalismo extremo, culto ao líder, militarismo e perseguição a opositores e minorias.',
    referencia:
      'Síntese historiográfica sobre o entreguerras e ascensão do nazifascismo (BNCC · EF09HI10).',
    habilidadeBncc:
      'EF09HI10 — Identificar e relacionar as dinâmicas do capitalismo e suas crises, os grandes conflitos mundiais e os conflitos vivenciados na Europa.',
    enunciado:
      'Com base no texto, um traço político decisivo que diferenciava os regimes fascistas e nazistas das democracias constitucionais era:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a defesa do pluripartidarismo e da alternância pacífica de governos eleitos.',
        comentario:
          'Incorreta. O totalitarismo nazifascista impôs partido único e eliminou a oposição política.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'a subordinação das forças armadas ao controle de sindicatos operários livres.',
        comentario:
          'Incorreta. Sindicatos autônomos foram fechados ou perseguidos pelos regimes fascistas.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'a ampliação imediata da liberdade de imprensa e dos direitos das minorias étnicas.',
        comentario:
          'Incorreta. O nazismo impôs censura total e perseguição sistemática culminando no Holocausto.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'a concentração de poder em partido único e líder autoritário, com censura e violência estatal contra divergências.',
        comentario:
          'Correta. Crises sociais agudas foram exploradas por projetos autoritários que suprimiram liberdades individuais e instituições representativas.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Estudar o entreguerras ajuda a reconhecer como crises econômicas e discursos de ódio podem corroer instituições democráticas.',
  },
  {
    id: 'f9-q8',
    eixo: 'repertorio-redacao',
    origemTag: '9º ano · BNCC EF09HI',
    tema: 'Memória, Justiça e Direitos Humanos',
    periodo: 'Brasil Pós-Ditadura',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'A criação de comissões de anistia, reparação e da Comissão Nacional da Verdade no Brasil buscou investigar graves violações de direitos humanos ocorridas entre 1946 e 1988, consolidando o entendimento de que o Estado democrático tem o dever de tornar públicos os arquivos da repressão.',
    referencia:
      'Síntese didática sobre memória e justiça de transição no Brasil (BNCC · EF09HI19).',
    habilidadeBncc:
      'EF09HI19 — Discutir a emergência de questões relacionadas à memória e à justiça sobre os casos de violação dos direitos humanos.',
    enunciado:
      'Como repertório de cidadania para o presente, as iniciativas públicas de memória e verdade sobre regimes autoritários têm como finalidade principal:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'apagar os arquivos históricos para que a sociedade esqueça os conflitos do século XX.',
        comentario:
          'Incorreta. O objetivo das políticas de memória é justamente abrir arquivos e preservar o direito à verdade histórica.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'autorizar o fechamento do Congresso Nacional sempre que houver crises econômicas.',
        comentario:
          'Incorreta. A justiça de transição fortalece o Estado de direito contra novos golpes ou estados de exceção.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'garantir o direito coletivo à verdade histórica e fortalecer a cultura democrática contra a repetição de violações.',
        comentario:
          'Correta. Conhecer e documentar violações passadas consolida garantias institucionais e valores de direitos humanos no presente.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'substituir o ensino escolar de História por decretos secretos do Poder Executivo.',
        comentario:
          'Incorreta. A publicidade dos documentos históricos amplia o debate escolar e científico.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Memória e verdade não são apenas temas do passado: sustentam o compromisso constitucional de "nunca mais" à tortura e ao autoritarismo.',
  },
]
