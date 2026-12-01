/**
 * Questões diagnósticas — 7º ano do Ensino Fundamental II (BNCC · EF07HI).
 */
export const QUESTOES_7_ANO = [
  {
    id: 'f7-q1',
    eixo: 'leitura-fonte',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Expansão Marítima Portuguesa',
    periodo: 'Brasil, 1500',
    tipoTextoBase: 'Fonte primária',
    textoBase:
      'Nela, até agora, não pudemos saber que haja ouro, nem prata, nem coisa alguma de metal ou ferro; nem lho vimos. Porém a terra em si é de muito bons ares, assim frios e temperados como os de Entre-Douro-e-Minho [...]. Contudo, o melhor fruto que dela se pode tirar parece-me que será salvar esta gente.',
    referencia:
      'CAMINHA, Pero Vaz de. Carta a El-Rei D. Manuel sobre o Achamento do Brasil (1º de maio de 1500). Torre do Tombo, Lisboa. Domínio público.',
    habilidadeBncc:
      'EF07HI01 — Explicar o significado de "modernidade" e suas lógicas de inclusão e exclusão, com base em uma concepção europeia.',
    enunciado:
      'Escrita ao rei de Portugal em 1500, a carta de Caminha revela o olhar europeu no início da Idade Moderna. Pela leitura do documento, o autor associa a posse das novas terras à:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'defesa da liberdade religiosa dos povos indígenas sem interferência da Igreja Católica.',
        comentario:
          'Incorreta. "Salvar esta gente" significa catequizar e converter os indígenas ao catolicismo.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'busca por riquezas mercantis somada ao projeto cristão de conversão dos povos nativos.',
        comentario:
          'Correta. Caminha avalia a ausência imediata de metais, destaca a fertilidade da terra e justifica o domínio pela catequese.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'rejeição imediata do comércio ultramarino por falta de rios e florestas na costa.',
        comentario:
          'Incorreta. O escrivão elogia justamente a abundância de águas e arvoredos da nova terra.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'proposta de criação de uma república independente governada pelos tupiniquins.',
        comentario:
          'Incorreta. A carta reporta ao monarca português a posse da terra em nome da Coroa.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Documentos de 1500 não são retratos neutros: expressam os interesses mercantis e religiosos da expansão ibérica.',
  },
  {
    id: 'f7-q2',
    eixo: 'cronologia-processos',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Humanismo e Renascimento Cultural',
    periodo: 'Europa, sécs. XIV–XVI',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/escola-atenas.jpg',
      alt: 'Afresco A Escola de Atenas, de Rafael Sanzio, retratando filósofos e sábios antigos em perspectiva arquitetônica clássica.',
      legenda:
        'RAFAEL SANZIO. A Escola de Atenas (1509–1511), Palácio Apostólico, Vaticano. Domínio público.',
      descricaoAcessivel:
        'Afresco renascentista com arcos monumentais em profundidade geométrica, reunindo Platão, Aristóteles e pensadores da Antiguidade em debate racional.',
    },
    habilidadeBncc:
      'EF07HI04 — Identificar as principais características dos Humanismos e dos Renascimentos e analisar seus significados.',
    enunciado:
      'Produzido no auge do Renascimento italiano, o afresco de Rafael Sanzio evidencia uma mudança cultural importante em relação à mentalidade medieval dominante ao:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'rejeitar totalmente qualquer referência à filosofia grega e à geometria clássica.',
        comentario:
          'Incorreta. O Renascimento buscou exatamente retomar e reinterpretar valores e saberes da Antiguidade Greco-Romana.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'retratar exclusivamente cenas industriais com máquinas a vapor e fábricas.',
        comentario:
          'Incorreta. Máquinas a vapor pertencem à Revolução Industrial do século XVIII.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'valorizar a razão humana, o estudo dos autores clássicos e técnicas científicas como a perspectiva.',
        comentario:
          'Correta. O humanismo renascentista colocou a capacidade investigativa humana e a herança greco-romana no centro da arte e do conhecimento, sem romper necessariamente com a fé cristã.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'substituir o mecenato urbano pelo isolamento completo dos artistas em feudos rurais.',
        comentario:
          'Incorreta. O Renascimento floresceu em cidades mercantis com apoio de mecenas (burgueses, príncipes e o próprio papado).',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'O Renascimento combinou retorno à Antiguidade clássica, racionalidade científica (como a perspectiva matemática) e vitalidade das cidades comerciais.',
  },
  {
    id: 'f7-q3',
    eixo: 'conceitos-politicos',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Conquista da América e Resistências',
    periodo: 'América, séc. XVI',
    tipoTextoBase: 'Síntese didática',
    comparacao: {
      titulo: 'Duas leituras sobre o encontro entre europeus e povos ameríndios',
      textoA: {
        rotulo: 'Visão eurocêntrica tradicional',
        conteudo:
          'Descreve a chegada europeia como "descoberta" pacífica e apresenta os povos nativos como passivos diante da superioridade técnica estrangeira.',
      },
      textoB: {
        rotulo: 'Historiografia contemporânea',
        conteudo:
          'Analisa a conquista como processo violento marcado por epidemias, alianças políticas locais e múltiplas formas de resistência armada, cultural e territorial dos povos indígenas.',
      },
    },
    habilidadeBncc:
      'EF07HI09 — Analisar os diferentes impactos da conquista europeia da América para as populações ameríndias e identificar as formas de resistência.',
    enunciado:
      'Comparando as duas interpretações históricas acima, conclui-se que a abordagem historiográfica atual supera a narrativa tradicional ao:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'reconhecer os povos ameríndios como sujeitos históricos ativos que negociaram, resistiram e preservaram culturas.',
        comentario:
          'Correta. A historiografia atual mostra que alianças, conflitos, fugas e adaptações culturais moldaram a América Colonial.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'negar que epidemias trazidas do Velho Mundo tenham atingido as populações indígenas.',
        comentario:
          'Incorreta. As doenças infectocontagiosas (como varíola e sarampo) causaram queda demográfica severa nas Américas.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'afirmar que os impérios Asteca e Inca adotaram voluntariamente a escravidão atlântica.',
        comentario:
          'Incorreta. Os impérios asteca e inca foram destruídos e submetidos em guerras de conquista marcadas por disputas internas e violência.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'reduzir toda a colonização à assinatura de um tratado comercial sem conflitos.',
        comentario:
          'Incorreta. O texto B destaca justamente o caráter conflituoso e as resistências da conquista.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Falar em "encontro" ou "conquista" em vez de "descoberta" altera o ponto de vista: a América já era densamente povoada por sociedades complexas.',
  },
  {
    id: 'f7-q4',
    eixo: 'repertorio-redacao',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Memória Visual do Contato Colonial',
    periodo: 'Brasil, sécs. XVI e XIX',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/primeira-missa.jpg',
      alt: 'Estudo a óleo de Victor Meirelles para A Primeira Missa no Brasil, mostrando o altar com cruz cercado por portugueses e indígenas observadores.',
      legenda:
        'MEIRELLES, Victor. Estudo para A Primeira Missa no Brasil (c. 1860). Pintura histórica do século XIX (Domínio público).',
      descricaoAcessivel:
        'Pintura romântica com clareira iluminada na mata, onde um padre ergue o cálice diante de uma grande cruz enquanto portugueses armados se ajoelham e indígenas observam ao redor.',
    },
    habilidadeBncc:
      'EF07HI10 — Analisar, com base em documentos históricos, diferentes interpretações sobre as dinâmicas das sociedades americanas no período colonial.',
    enunciado:
      'Embora retrate um episódio de abril de 1500 descrito por Caminha, a tela de Victor Meirelles foi pintada em meados do século XIX, durante o Segundo Reinado. Como repertório crítico, essa obra exemplifica:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'uma fotografia tirada por Pedro Álvares Cabral no momento exato do desembarque.',
        comentario:
          'Incorreta. Em 1500 não existia fotografia; trata-se de uma pintura histórica produzida 360 anos depois.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'uma prova de que a colonização brasileira ocorreu sem conflitos armados nem trabalho compulsório.',
        comentario:
          'Incorreta. A harmonia retratada é uma idealização estética e política do século XIX, não um retrato fiel de todo o processo colonial.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'a censura imposta aos pintores imperiais para que nunca representassem temas cristãos.',
        comentario:
          'Incorreta. A obra coloca justamente a cruz cristã como centro luminoso da composição.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'como cada época constrói imagens do passado para legitimar projetos políticos de seu próprio presente.',
        comentario:
          'Correta. No Império (século XIX), a pintura romântica buscou criar um mito fundador harmonioso entre fé cristã, Coroa e povos indígenas.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Uma pintura histórica informa duas datas ao mesmo tempo: o evento representado (1500) e o momento em que o artista a produziu (século XIX).',
  },
  {
    id: 'f7-q5',
    eixo: 'leitura-fonte',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Economia Açucareira no Brasil Colonial',
    periodo: 'Brasil Colonial, séc. XVII',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/engenho-post.jpg',
      alt: 'Paisagem colonial brasileira pintada por Frans Post mostrando casa-grande, capela, rio, vegetação tropical e pessoas escravizadas transportando cargas.',
      legenda:
        'POST, Frans. Paisagem com engenho no Brasil (século XVII). Pintura de época produzida durante a presença holandesa no Nordeste (Domínio público).',
      descricaoAcessivel:
        'Pintura panorâmica do Nordeste colonial com céu amplo, rio ao centro, construções de engenho ao fundo e trabalhadores carregando fardos em primeiro plano.',
    },
    habilidadeBncc:
      'EF07HI10 — Analisar, com base em documentos históricos, diferentes interpretações sobre as dinâmicas das sociedades americanas no período colonial.',
    enunciado:
      'As telas do pintor holandês Frans Post constituem registros visuais raros do Nordeste açucareiro no século XVII. Uma leitura crítica dessa fonte iconográfica permite identificar que a produção de açúcar colonial combinava:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'pequenas propriedades familiares voltadas apenas ao consumo local sem exportação.',
        comentario:
          'Incorreta. O engenho colonial integrava o sistema de plantation: grande propriedade, monocultura de exportação e trabalho escravizado.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'grande propriedade rural, controle simbólico da capela e trabalho compulsório de africanos escravizados.',
        comentario:
          'Correta. A composição espacial do engenho articulava casa-grande, capela, moenda e trabalho escravizado voltado ao mercado atlântico.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'siderurgia pesada movida a energia elétrica no interior de Pernambuco.',
        comentario:
          'Incorreta. A energia elétrica e a siderurgia pesada não faziam parte do século XVII colonial.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'ausência total de rotas fluviais ou marítimas para escoar mercadorias.',
        comentario:
          'Incorreta. Rios navegáveis e portos próximos eram decisivos para transportar as caixas de açúcar aos navios.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'O engenho não era apenas uma fábrica de açúcar: era o núcleo social, político e religioso de parte expressiva da América Portuguesa.',
  },
  {
    id: 'f7-q6',
    eixo: 'cronologia-processos',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Rotas Comerciais Atlânticas e Africanas',
    periodo: 'Sécs. XV–XVIII',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Conexões comerciais antes e durante a Era Moderna',
      colunas: ['Região / Circuito', 'Mercadorias e fluxos', 'Impacto histórico'],
      linhas: [
        [
          'Rotas transaarianas e Índico (África)',
          'Ouro, sal, tecidos, marfim e manuscritos em reinos como Mali e Songai',
          'Cidades prósperas como Tombuctu integradas a redes islâmicas e asiáticas',
        ],
        [
          'Comércio atlântico (séc. XVI–XVIII)',
          'Açúcar, prata americana, manufaturas europeias e tráfico de africanos escravizados',
          'Violento deslocamento forçado de milhões de africanos e enriquecimento de metrópoles europeias',
        ],
      ],
      fonte:
        'Síntese historiográfica alinhada à habilidade EF07HI14 da BNCC.',
    },
    habilidadeBncc:
      'EF07HI14 — Descrever as dinâmicas comerciais das sociedades americanas e africanas e analisar suas interações com outras sociedades do Ocidente e do Oriente.',
    enunciado:
      'Ao relacionar os dois circuitos apresentados na tabela, observa-se que a inserção da África no sistema atlântico a partir do século XVI:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'alterou redes comerciais preexistentes ao conectar violentamente reinos africanos ao tráfico transatlântico de escravizados.',
        comentario:
          'Correta. A África já possuía rotas complexas pelo Saara e pelo Índico; a expansão atlântica europeia redirecionou disputas internas e intensificou o tráfico negreiro em escala sem precedentes.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'inaugurou o primeiro contato comercial da África com o resto do mundo, pois antes o continente era isolado.',
        comentario:
          'Incorreta. A tabela demonstra que reinos africanos já participavam de rotas transaarianas e índicas muito antes do século XVI.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'C',
        texto:
          'transferiu todas as minas de prata de Potosí para o interior do Deserto do Saara.',
        comentario:
          'Incorreta. Potosí localiza-se nos Andes (atual Bolívia), e sua prata alimentava o comércio imperial espanhol e mundial.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'acabou com qualquer forma de comércio marítimo no Oceano Índico em 1500.',
        comentario:
          'Incorreta. As rotas do Índico continuaram ativas e disputadas por mercadores asiáticos, africanos e europeus.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'A África não entrou na história apenas com a chegada europeia: possuía estados, universidades (como em Tombuctu) e redes comerciais anteriores.',
  },
  {
    id: 'f7-q7',
    eixo: 'conceitos-politicos',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Lógicas da Modernidade Europeia',
    periodo: 'Europa e América, sécs. XV–XVII',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Ao definir o início dos "tempos modernos", pensadores europeus dos séculos XV a XVII celebraram a razão, o domínio técnico dos mares e o avanço artístico, ao mesmo tempo em que classificaram outros povos como "bárbaros" ou "inferiores" para justificar a colonização e a catequese.',
    referencia:
      'Síntese didática sobre modernidade, inclusão e exclusão (BNCC · EF07HI01).',
    habilidadeBncc:
      'EF07HI01 — Explicar o significado de "modernidade" e suas lógicas de inclusão e exclusão, com base em uma concepção europeia.',
    enunciado:
      'Pelo texto, a noção europeia de "modernidade" revelou uma contradição histórica porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'rejeitou todas as navegações oceânicas e manteve a Europa fechada em mosteiros medievais.',
        comentario:
          'Incorreta. A modernidade europeia associou-se diretamente à expansão ultramarina e à circulação global.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'incluiu imediatamente indígenas e africanos como cidadãos com poder de voto nas cortes europeias.',
        comentario:
          'Incorreta. Os povos colonizados foram subordinados e excluídos de direitos políticos nas metrópoles.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'eliminou a religião cristã de todos os impérios ibéricos no século XVI.',
        comentario:
          'Incorreta. Portugal e Espanha mantiveram forte aliança entre Estado monárquico e Igreja Católica.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'associou progresso científico e universalismo à hierarquização e submissão de povos não europeus.',
        comentario:
          'Correta. O mesmo discurso europeu que exaltava o "homem moderno" criou critérios de exclusão racial e cultural para legitimar a colonização.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Modernidade é um conceito histórico situado: o avanço técnico europeu coexistiu com o sistema colonial e a escravidão atlântica.',
  },
  {
    id: 'f7-q8',
    eixo: 'repertorio-redacao',
    origemTag: '7º ano · BNCC EF07HI',
    tema: 'Eurocentrismo e Legados Coloniais',
    periodo: 'Brasil e Américas',
    tipoTextoBase: 'Síntese didática',
    linhaDoTempo: [
      {
        marco: 'Século XVI',
        descricao:
          'Justificativa religiosa e civilizatória da conquista sobre territórios indígenas.',
      },
      {
        marco: 'Séculos XVII–XIX',
        descricao:
          'Consolidação do latifúndio agroexportador e do tráfico negreiro na economia atlântica.',
      },
      {
        marco: 'Brasil contemporâneo',
        descricao:
          'Permanência de debates sobre demarcação de terras, desigualdade racial e valorização da diversidade cultural.',
      },
    ],
    habilidadeBncc:
      'EF07HI09 — Analisar os diferentes impactos da conquista europeia da América para as populações ameríndias.',
    enunciado:
      'Mobilizar essa sequência histórica em uma reflexão atual permite sustentar que desigualdades enfrentadas hoje por povos indígenas e afrodescendentes:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'surgiram apenas na última década por falta de interesse cultural da população.',
        comentario:
          'Incorreta. Trata-se de processos históricos de longa duração que remontam à formação colonial.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'possuem raízes históricas profundas no modelo colonial de expropriação de terras e trabalho compulsório.',
        comentario:
          'Correta. Conectar o presente às estruturas coloniais evita explicações simplistas e qualifica a argumentação.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'comprovam que não houve nenhuma legislação protetiva conquistada após a Constituição de 1988.',
        comentario:
          'Incorreta. A Constituição de 1988 reconheceu direitos originários indígenas e quilombolas, ainda que sua efetivação envolva disputas.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'decorrem exclusivamente do clima tropical do continente sul-americano.',
        comentario:
          'Incorreta. Atribuir desigualdades sociais ao clima é determinismo geográfico sem respaldo histórico.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Conectar passado colonial e desafios atuais (sem anacronismo) mostra como estruturas fundiárias e raciais atravessam séculos.',
  },
]
