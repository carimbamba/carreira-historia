/**
 * Questões diagnósticas — 1º ano do Ensino Médio (BNCC · EM13CHS).
 */
export const QUESTOES_1_EM = [
  {
    id: 'em1-q1',
    eixo: 'leitura-fonte',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Narrativas Históricas e Alteridade',
    periodo: 'Séculos XV–XXI',
    tipoTextoBase: 'Historiografia (síntese)',
    comparacao: {
      titulo: 'Confronto de narrativas sobre o Brasil Colonial',
      textoA: {
        rotulo: 'Texto I — Relato colonial europeu (síntese)',
        conteudo:
          'Descreve as sociedades nativas a partir da falta de moeda, de escrita alfabética e de templos europeus, interpretando essas diferenças como sinais de "atraso".',
      },
      textoB: {
        rotulo: 'Texto II — Antropologia e História indígena contemporânea',
        conteudo:
          'Investiga sistemas próprios de parentesco, línguas, manejo florestal e organização política indígena, recusando uma escala única de "civilização".',
      },
    },
    habilidadeBncc:
      'EM13CHS101 — Identificar, analisar e comparar diferentes fontes e narrativas expressas em diversas linguagens.',
    enunciado:
      'Ao comparar os dois modos de produzir conhecimento sobre povos indígenas, percebe-se que o Texto I expressa uma postura metodológica marcada pelo:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'etnocentrismo, ao julgar culturas distintas segundo padrões próprios da sociedade europeia.',
        comentario:
          'Correta. Tomar a cultura europeia como régua universal de valor caracteriza o etnocentrismo presente em muitos relatos coloniais.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'relativismo cultural contemporâneo, ao defender igualdade entre todas as religiões em 1500.',
        comentario:
          'Incorreta. O relativismo cultural é um conceito antropológico moderno; relatos coloniais hierarquizavam culturas.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'uso rigoroso de dados arqueológicos e linguísticos produzidos pelos próprios povos indígenas.',
        comentario:
          'Incorreta. Essa característica corresponde ao Texto II, não ao Texto I.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'abandono completo da escrita e da religião cristã pelos cronistas europeus.',
        comentario:
          'Incorreta. Os cronistas escreviam justamente sob referências cristãs e letradas europeias.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Comparar narrativas (EM13CHS101) revela que toda fonte tem ponto de vista e critérios culturais próprios.',
  },
  {
    id: 'em1-q2',
    eixo: 'cronologia-processos',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Renascimento, Humanismo e Modernidade',
    periodo: 'Europa, sécs. XIV–XVI',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/escola-atenas.jpg',
      alt: 'Afresco A Escola de Atenas, de Rafael Sanzio, retratando filósofos e sábios antigos sob arquitetura clássica em perspectiva.',
      legenda:
        'RAFAEL SANZIO. A Escola de Atenas (1509–1511), Vaticano. Domínio público.',
      descricaoAcessivel:
        'Afresco renascentista mostrando dezenas de pensadores clássicos reunidos em espaço arquitetônico simétrico com arcos romanos e perspectiva central.',
    },
    habilidadeBncc:
      'EM13CHS102 — Analisar circunstâncias históricas de matrizes conceituais (modernidade, etnocentrismo etc.), avaliando seu significado.',
    enunciado:
      'No trânsito entre o mundo medieval e a Idade Moderna, o movimento humanista ilustrado pela obra de Rafael Sanzio articulou transformações sociais e culturais ao:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'suprimir o estudo das línguas clássicas e proibir a observação matemática da natureza.',
        comentario:
          'Incorreta. Os humanistas valorizaram o latim e o grego clássicos e aplicaram geometria e observação à arte e à ciência.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'retomar matrizes da Antiguidade Greco-Romana associadas ao dinamismo comercial das cidades e à valorização da investigação racional.',
        comentario:
          'Correta. A retomada dos clássicos serviu para responder a novas demandas urbanas, políticas e científicas da Europa moderna.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'promover a imediata industrialização fabril a vapor nas cidades italianas do século XIV.',
        comentario:
          'Incorreta. A Revolução Industrial ocorreu apenas no século XVIII, na Inglaterra.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'impedir qualquer patrocínio artístico por parte de papas, banqueiros ou príncipes.',
        comentario:
          'Incorreta. O próprio afresco foi encomendado pelo Papa Júlio II dentro do mecenato renascentista.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'O Renascimento não foi uma cópia mecânica da Antiguidade, mas uma releitura crítica ancorada nas transformações urbanas e mercantis do fim da Idade Média.',
  },
  {
    id: 'em1-q3',
    eixo: 'conceitos-politicos',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Cidadania Antiga e Estado Moderno',
    periodo: 'Antiguidade Clássica',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/parthenon.jpg',
      alt: 'Ruínas do Partenon no alto da Acrópole de Atenas, símbolo da pólis clássica.',
      legenda:
        'Partenon, Acrópole de Atenas (séc. V a.C.). Fotografia em domínio público.',
      descricaoAcessivel:
        'Fotografia das ruínas do templo clássico grego no alto da Acrópole, destacando colunas dóricas de mármore.',
    },
    habilidadeBncc:
      'EM13CHS603 — Analisar a formação de diferentes países, povos e nações e de suas experiências políticas e de exercício da cidadania.',
    enunciado:
      'Ao analisar a experiência democrática da Atenas Clássica sob critérios da Ciência Política contemporânea, observa-se uma diferença estrutural quanto ao conceito de cidadania porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'em Atenas o exercício direto na assembleia coexistia com a escravidão e a exclusão jurídica de mulheres e estrangeiros.',
        comentario:
          'Correta. A democracia antiga era direta para os cidadãos reconhecidos, mas profundamente excludente em termos de gênero, origem e estatuto jurídico.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'a pólis ateniense já adotava sufrágio universal feminino e abolição integral da escravidão.',
        comentario:
          'Incorreta. Atribuir sufrágio universal contemporâneo à Grécia Antiga é um anacronismo clássico.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'a democracia antiga baseava-se apenas na eleição de representantes federais para o Congresso.',
        comentario:
          'Incorreta. A democracia ateniense era direta (na Eclésia) e sorteava cargos, não sendo um sistema representativo moderno.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'os espartanos governavam diretamente a Ágora de Atenas por meio do voto censitário digital.',
        comentario:
          'Incorreta. Atenas e Esparta eram pólis rivais com sistemas distintos, sem tecnologia moderna.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Conceitos políticos como "democracia" e "cidadania" mudam de conteúdo ao longo da história — compará-los impede idealizações.',
  },
  {
    id: 'em1-q4',
    eixo: 'repertorio-redacao',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Formação Colonial e Desigualdade Estrutural',
    periodo: 'América Portuguesa, sécs. XVI–XVIII',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/engenho-post.jpg',
      alt: 'Paisagem de engenho açucareiro colonial pintada por Frans Post no século XVII.',
      legenda:
        'POST, Frans. Paisagem com engenho no Brasil (séc. XVII). Domínio público.',
      descricaoAcessivel:
        'Tela panorâmica mostrando engenho colonial próximo a rio navegável e trabalhadores negros escravizados em atividade.',
    },
    habilidadeBncc:
      'EM13CHS601 — Analisar demandas e protagonismos de povos indígenas e afrodescendentes no Brasil contemporâneo considerando a história das Américas.',
    enunciado:
      'Na transição do 1º ano para leituras contemporâneas do Brasil, associar o modelo colonial da plantation à realidade atual permite argumentar que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a concentração fundiária e as assimetrias raciais contemporâneas têm raízes históricas no sistema colonial escravista.',
        comentario:
          'Correta. Sesmarias, latifúndio monocultor e escravidão africana lançaram bases estruturais de desigualdade que atravessam a história brasileira.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'a distribuição igualitária de terras no Brasil colonial impediu a formação de latifúndios.',
        comentario:
          'Incorreta. O sistema de capitanias e sesmarias concentrou vastas extensões de terra em poucas mãos.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'os engenhos funcionavam exclusivamente com trabalho assalariado sindicalizado desde 1530.',
        comentario:
          'Incorreta. A base da produção açucareira foi o trabalho compulsório indígena e, sobretudo, africano.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'a história colonial não guarda relação alguma com os debates atuais sobre direitos quilombolas.',
        comentario:
          'Incorreta. Comunidades quilombolas têm origem direta na resistência à escravidão colonial e imperial.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Relacionar estruturas coloniais às desigualdades contemporâneas evita explicações individualistas ou a-históricas.',
  },
  {
    id: 'em1-q5',
    eixo: 'leitura-fonte',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Formas de Trabalho ao Longo do Tempo',
    periodo: 'Da Antiguidade à Idade Moderna',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Organização social do trabalho em três contextos históricos',
      colunas: ['Contexto', 'Forma predominante', 'Relação jurídica e social'],
      linhas: [
        [
          'Grécia e Roma Antigas',
          'Escravidão antiga (dívidas ou guerras)',
          'Baseada em captura bélica ou endividamento, sem recorte racial moderno',
        ],
        [
          'Europa Feudal',
          'Servidão',
          'Camponês preso à terra do senhor, com obrigações como corveia e talha',
        ],
        [
          'América Colonial (séc. XVI–XIX)',
          'Escravidão moderna / colonial',
          'Mercantilização atlântica de africanos escravizados racializada e ligada ao mercado mundial',
        ],
      ],
      fonte:
        'Síntese comparativa alinhada à habilidade EM13CHS401 da BNCC.',
    },
    habilidadeBncc:
      'EM13CHS401 — Identificar e analisar as relações entre sujeitos, grupos e classes sociais diante das transformações técnicas e das novas formas de trabalho ao longo do tempo.',
    enunciado:
      'Pela leitura comparativa da tabela, um erro histórico frequente que deve ser evitado ao estudar o trabalho compulsório é:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'distinguir a servidão medieval (baseada em laços senhoriais e posse da terra) da escravidão atlântica moderna.',
        comentario:
          'Incorreta. Distinguir servidão e escravidão é exatamente o procedimento histórico correto.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'tratar todas as formas de escravidão e servidão da história como idênticas, ignorando o caráter mercantil e racial da escravidão colonial moderna.',
        comentario:
          'Correta. A escravidão nas Américas diferenciou-se da antiga por integrar o tráfico oceânico em larga escala e construir justificativas raciais modernas.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'identificar que a escravidão atlântica vinculou-se à economia agroexportadora das colônias.',
        comentario:
          'Incorreta. Esse vínculo é historicamente confirmado pelo sistema de plantation e mineração colonial.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'reconhecer que camponeses feudais deviam obrigações de trabalho como a corveia.',
        comentario:
          'Incorreta. A corveia (trabalho gratuito nas terras do senhor) era de fato uma obrigação servil típica.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'A precisão conceitual na História exige distinguir regimes de trabalho segundo época, vínculo jurídico e função econômica.',
  },
  {
    id: 'em1-q6',
    eixo: 'cronologia-processos',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Formação das Fronteiras e Territórios Coloniais',
    periodo: 'América, sécs. XV–XVIII',
    tipoTextoBase: 'Síntese didática',
    linhaDoTempo: [
      {
        marco: '1494 — Tratado de Tordesilhas',
        descricao:
          'Partilha diplomática ibérica dividindo terras americanas antes mesmo da ocupação efetiva do interior.',
      },
      {
        marco: 'Séculos XVII–XVIII — Interiorização e disputas',
        descricao:
          'Avanço de bandeiras, pecuária sertaneja, missões religiosas e ocupação da Amazônia ultrapassam Tordesilhas.',
      },
      {
        marco: '1750 — Tratado de Madri',
        descricao:
          'Reconhecimento pelo princípio do uti possidetis (posse efetiva), redesenhando o mapa sul-americano em favor de Portugal.',
      },
    ],
    habilidadeBncc:
      'EM13CHS204 — Comparar e avaliar os processos de ocupação do espaço e a formação de territórios, territorialidades e fronteiras.',
    enunciado:
      'Considerando o processo de formação territorial exposto na linha do tempo, conclui-se que as fronteiras do Brasil colonial:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'permaneceram congeladas na linha reta de Tordesilhas até a Constituição de 1988.',
        comentario:
          'Incorreta. A linha de Tordesilhas foi superada pela ocupação interiorana e substituída pelo Tratado de Madri em 1750.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'foram traçadas por consenso pacífico em assembleia dos povos indígenas em 1494.',
        comentario:
          'Incorreta. Tordesilhas foi assinado entre Portugal e Espanha, ignorando a soberania dos povos originários.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'resultaram de conflitos de ocupação, deslocamentos econômicos e tratados diplomáticos que legitimaram a posse efetiva.',
        comentario:
          'Correta. Fronteiras são construções históricas e políticas dinâmicas, não linhas naturais imutáveis.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'impediram a pecuária de avançar pelo interior do Nordeste nos séculos XVII e XVIII.',
        comentario:
          'Incorreta. A pecuária foi um dos principais vetores de interiorização e ocupação do sertão nordestino.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'O conceito de território envolve poder, economia e diplomacia — nenhum mapa nacional é "natural" ou definitivo desde a origem.',
  },
  {
    id: 'em1-q7',
    eixo: 'conceitos-politicos',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Absolutismo e Formação dos Estados Nacionais',
    periodo: 'Europa, sécs. XV–XVII',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Ao longo da Idade Moderna, monarquias europeias como França, Espanha e Portugal unificaram moedas, tributos, leis e exércitos permanentes sob autoridade real, reduzindo a fragmentação de poder típica dos feudos medievais.',
    referencia:
      'Síntese historiográfica sobre centralização monárquica moderna (BNCC · EM13CHS603).',
    habilidadeBncc:
      'EM13CHS603 — Analisar a formação de diferentes países, povos e nações e suas experiências políticas.',
    enunciado:
      'Politicamente, a centralização característica do Estado Absolutista moderno significou:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a divisão rígida entre Executivo, Legislativo e Judiciário independentes do rei.',
        comentario:
          'Incorreta. A separação de poderes foi proposta pelos iluministas no século XVIII exatamente contra o absolutismo.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'a devolução do poder de cobrar impostos exclusivamente a cada senhor feudal isolado.',
        comentario:
          'Incorreta. O Estado moderno centralizou a tributação e a força armada na Coroa.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'a implantação do voto secreto universal em todas as províncias europeias do século XVI.',
        comentario:
          'Incorreta. O absolutismo concentrava o poder no monarca, sem sufrágio universal.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'a concentração da soberania, da burocracia fiscal e do monopólio da força armada na figura do monarca.',
        comentario:
          'Correta. A unificação administrativa e fiscal consolidou o Estado moderno centralizado, frequentemente apoiado na aliança entre Coroa, setores da nobreza e burguesia mercantil.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Compreender o absolutismo é pré-requisito para entender por que as revoluções liberais do século XVIII exigiram constituições e divisão de poderes.',
  },
  {
    id: 'em1-q8',
    eixo: 'repertorio-redacao',
    origemTag: '1º ano EM · BNCC EM13CHS',
    tema: 'Direitos Humanos, Igualdade e Diferença',
    periodo: 'Contemporaneidade',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'No debate contemporâneo sobre cidadania, defender os Direitos Humanos não significa impor um único modo de vida cultural a todos os grupos, mas assegurar dignidade e proteção jurídica contra violências e discriminações que atingem minorias e populações vulneráveis.',
    referencia:
      'Síntese didática sobre universalismo e respeito às diferenças (BNCC · EM13CHS502 e EM13CHS605).',
    habilidadeBncc:
      'EM13CHS502 — Analisar situações da vida cotidiana, desnaturalizando formas de desigualdade e preconceito, e promover ações de Direitos Humanos.',
    enunciado:
      'Ao mobilizar esse conceito em debates sobre preconceito e inclusão escolar ou social, o uso rigoroso dos Direitos Humanos sustenta que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'igualdade jurídica implica apagar línguas, crenças e identidades culturais distintas.',
        comentario:
          'Incorreta. O respeito às diferenças identitárias integra os princípios contemporâneos dos Direitos Humanos.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'preconceitos cotidianos são fenômenos "naturais" e imutáveis que dispensam políticas públicas.',
        comentario:
          'Incorreta. A habilidade EM13CHS502 propõe exatamente desnaturalizar desigualdades construídas historicamente.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'a igualdade de direitos combina dignidade universal com o respeito ativo às diversidades étnicas, culturais e individuais.',
        comentario:
          'Correta. Igualdade de direitos não significa uniformidade cultural; garante proteção comum à pluralidade humana.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'direitos fundamentais valem apenas para cidadãos de países europeus com alta renda.',
        comentario:
          'Incorreta. Os Direitos Humanos têm caráter universal, inalienável e independente de origem ou renda.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Equilibrar igualdade perante a lei e respeito à diversidade é uma das chaves centrais das Ciências Humanas no Ensino Médio.',
  },
]
