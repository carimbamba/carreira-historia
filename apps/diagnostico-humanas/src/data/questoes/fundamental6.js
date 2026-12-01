/**
 * Questões diagnósticas — 6º ano do Ensino Fundamental II (BNCC · EF06HI).
 * Ordem dos eixos: leitura-fonte, cronologia-processos, conceitos-politicos,
 * repertorio-redacao (2x, intercaladas).
 */
export const QUESTOES_6_ANO = [
  {
    id: 'f6-q1',
    eixo: 'leitura-fonte',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Fontes Históricas e Cultura Material',
    periodo: 'Pré-História no Brasil',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/serra-capivara.jpg',
      alt: 'Pinturas rupestres em tons avermelhados representando figuras humanas e animais em paredão rochoso da Serra da Capivara, no Piauí.',
      legenda:
        'Pintura rupestre no Parque Nacional Serra da Capivara (Piauí). Registro arqueológico (CC BY-SA 4.0, Wikimedia Commons).',
      descricaoAcessivel:
        'Fotografia de paredão rochoso claro com grafismos e figuras rupestres pintadas em pigmento ocre-avermelhado por grupos humanos pré-históricos.',
    },
    habilidadeBncc:
      'EF06HI07 — Identificar aspectos e formas de registro das sociedades antigas na África, no Oriente Médio e nas Américas, distinguindo cultura material e tradição oral.',
    enunciado:
      'Antes da invenção da escrita, diversos grupos humanos que habitaram o atual território brasileiro registraram práticas cotidianas e rituais em rochas. Ao utilizar pinturas rupestres como fonte histórica, o historiador compreende que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'somente documentos escritos em papel permitem estudar com segurança sociedades antigas.',
        comentario:
          'Incorreta. A História utiliza fontes materiais, iconográficas, arqueológicas e orais, e não apenas textos escritos.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'registros materiais e visuais informam modos de vida, crenças e relações com o ambiente de povos sem escrita.',
        comentario:
          'Correta. As pinturas rupestres constituem cultura material valiosa para investigar caça, rituais, técnicas de pigmento e presença humana antiga nas Américas.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'as pinturas da Serra da Capivara funcionavam como mapas rodoviários do período colonial.',
        comentario:
          'Incorreta. Os registros rupestres da Serra da Capivara são muito anteriores ao período colonial brasileiro.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'a tradição oral e os artefatos materiais não têm valor científico para a pesquisa histórica.',
        comentario:
          'Incorreta. A habilidade EF06HI07 destaca justamente a importância da cultura material e da tradição oral no estudo das sociedades antigas.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Toda marca produzida pela ação humana pode se tornar fonte histórica. Quando não há escrita, a arqueologia e a leitura da cultura material permitem reconstruir práticas sociais antigas.',
  },
  {
    id: 'f6-q2',
    eixo: 'cronologia-processos',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Tempo Histórico e Periodização',
    periodo: 'Noções de Tempo',
    tipoTextoBase: 'Síntese didática',
    linhaDoTempo: [
      {
        marco: 'Tempo da natureza',
        descricao:
          'Ciclos de estações, cheias de rios e transformações geológicas lentas.',
      },
      {
        marco: 'Tempo cronológico',
        descricao:
          'Calendários (gregoriano, islâmico, judaico), séculos e linhas numéricas para situar datas.',
      },
      {
        marco: 'Tempo histórico',
        descricao:
          'Análise de mudanças (rupturas) e permanências na vida em sociedade ao longo das gerações.',
      },
    ],
    habilidadeBncc:
      'EF06HI01 — Identificar diferentes formas de compreensão da noção de tempo e de periodização dos processos históricos (continuidades e rupturas).',
    enunciado:
      'Ao comparar as três noções organizadas na linha conceitual acima, conclui-se que o trabalho específico com o tempo histórico busca:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'memorizar apenas anos exatos de batalhas sem relacionar sociedade e cotidiano.',
        comentario:
          'Incorreta. Decorar datas isoladas reduz a História ao tempo cronológico e ignora processos sociais.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'provar que todos os povos do mundo usam o mesmo calendário cristão desde a Antiguidade.',
        comentario:
          'Incorreta. Diferentes culturas criaram calendários próprios a partir de referências religiosas, agrícolas e políticas distintas.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'analisar o que mudou rapidamente e o que permaneceu nas organizações humanas ao longo do tempo.',
        comentario:
          'Correta. O tempo histórico articula cronologia, continuidades (permanências) e rupturas nos modos de viver, trabalhar e governar.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'substituir o estudo das sociedades humanas pela previsão climática das estações.',
        comentario:
          'Incorreta. O tempo da natureza influencia as sociedades, mas não substitui o estudo das ações humanas.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Calendários organizam a contagem (tempo cronológico), mas é a análise de permanências e rupturas sociais que define o tempo histórico.',
  },
  {
    id: 'f6-q3',
    eixo: 'conceitos-politicos',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Cidadania na Antiguidade Clássica',
    periodo: 'Grécia Antiga, séc. V a.C.',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/parthenon.jpg',
      alt: 'Vista do Partenon, templo dórico situado no alto da Acrópole de Atenas, na Grécia.',
      legenda:
        'Partenon na Acrópole de Atenas (construído no século V a.C.). Fotografia em domínio público (Wikimedia Commons).',
      descricaoAcessivel:
        'Fotografia em ângulo frontal-lateral das ruínas de mármore do Partenon, com suas colunas dóricas e frontão triangular no alto da colina da Acrópole.',
    },
    comparacao: {
      titulo: 'Quem participava das decisões na Atenas Clássica?',
      textoA: {
        rotulo: 'Cidadãos com direito político',
        conteudo:
          'Homens adultos, livres, nascidos em Atenas (filhos de pai e mãe atenienses), que deliberavam na Eclésia (assembleia).',
      },
      textoB: {
        rotulo: 'Grupos excluídos da cidadania política',
        conteudo:
          'Mulheres atenienses, estrangeiros residentes (metecos) e pessoas escravizadas — maioria expressiva da população da pólis.',
      },
    },
    habilidadeBncc:
      'EF06HI12 — Associar o conceito de cidadania a dinâmicas de inclusão e exclusão na Grécia e Roma antigas.',
    enunciado:
      'Observando a organização da pólis ateniense no século V a.C. sintetizada no quadro comparativo, identifica-se que a democracia antiga se diferenciava da atual porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'incluía apenas uma minoria masculina nativa e livre, excluindo mulheres, estrangeiros e escravizados.',
        comentario:
          'Correta. A democracia direta ateniense coexistia com a escravidão e com rígidos critérios de exclusão política.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'garantia voto secreto e igualitário a todas as mulheres e trabalhadores escravizados da pólis.',
        comentario:
          'Incorreta. Mulheres, metecos e escravizados não tinham direitos políticos na assembleia ateniense.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'funcionava sem assembleias ou leis escritas, sob comando hereditário de um faraó.',
        comentario:
          'Incorreta. A Eclésia era a assembleia central de Atenas, e faraós pertencem à história do Egito Antigo.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'permitia que estrangeiros recém-chegados governassem automaticamente a cidade.',
        comentario:
          'Incorreta. Os metecos pagavam tributos e viviam em Atenas, mas não possuíam cidadania política.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Estudar cidadania na Antiguidade exige evitar anacronismos: Atenas criou a participação direta dos cidadãos na pólis, mas essa condição era restrita a uma parcela reduzida dos habitantes.',
  },
  {
    id: 'f6-q4',
    eixo: 'repertorio-redacao',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Diversidade de Registros Históricos',
    periodo: 'Antiguidade e Memória',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Tipos de registros históricos estudados no 6º ano',
      colunas: ['Tipo de fonte', 'Exemplo histórico', 'O que ajuda a investigar'],
      linhas: [
        [
          'Cultura material',
          'Cerâmicas, ferramentas líticas e ruínas urbanas',
          'Técnicas de trabalho, alimentação e organização espacial',
        ],
        [
          'Tradição oral',
          'Narrativas transmitidas por griôs da África Ocidental',
          'Memória coletiva, genealogias e valores comunitários',
        ],
        [
          'Registro escrito',
          'Tabletes de argila, papiros e inscrições em pedra',
          'Leis, comércio, tributos e administração de reinos antigos',
        ],
      ],
      fonte:
        'Síntese pedagógica alinhada à habilidade EF06HI02 e EF06HI07 da BNCC.',
    },
    habilidadeBncc:
      'EF06HI02 — Identificar a gênese da produção do saber histórico e analisar o significado das fontes que originaram determinadas formas de registro.',
    enunciado:
      'Ao usar a tabela comparativa como repertório para argumentar sobre preservação cultural no presente, conclui-se que a valorização da tradição oral e da cultura material é essencial porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'permite apagar a história de povos que não deixaram livros impressos em bibliotecas europeias.',
        comentario:
          'Incorreta. O reconhecimento da tradição oral e da cultura material combate exatamente o apagamento de povos africanos e indígenas.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'reduz a importância dos arquivos escritos, tornando desnecessário preservar documentos antigos.',
        comentario:
          'Incorreta. As fontes escritas continuam fundamentais; o que a historiografia faz é ampliar o conjunto de fontes válidas.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'C',
        texto:
          'comprova que os griôs africanos utilizavam a imprensa de tipos móveis desde a Pré-História.',
        comentario:
          'Incorreta. A imprensa de tipos móveis na Europa é do século XV, sem relação com a tradição oral antiga dos griôs.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'reconhece diferentes formas de produzir memória e evita hierarquizar culturas a partir apenas da escrita.',
        comentario:
          'Correta. Valorizar múltiplas matrizes de registro garante memória histórica mais justa para povos indígenas, africanos e comunidades tradicionais.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'A ampliação do conceito de fonte histórica mostra que a escrita não é a única forma legítima de guardar o passado — princípio útil tanto na História quanto em redações sobre patrimônio.',
  },
  {
    id: 'f6-q5',
    eixo: 'leitura-fonte',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Circulação no Mediterrâneo Antigo',
    periodo: 'Antiguidade',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Na Antiguidade, o Mar Mediterrâneo não funcionou apenas como barreira geográfica entre continentes, mas como uma via intensa de navegação que conectava fenícios, gregos, egípcios, cartagineses e romanos por meio de portos, moedas, alfabetos e rotas de grãos, azeite e cerâmica.',
    referencia:
      'Síntese didática sobre as trocas culturais e comerciais mediterrâneas (BNCC · EF06HI15).',
    habilidadeBncc:
      'EF06HI15 — Descrever as dinâmicas de circulação de pessoas, produtos e culturas no Mediterrâneo e seu significado.',
    enunciado:
      'Com base no texto, o principal significado histórico da navegação pelo Mar Mediterrâneo na Antiguidade foi:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'isolar completamente a Europa da África e do Oriente Médio até as Grandes Navegações.',
        comentario:
          'Incorreta. O texto mostra justamente a conexão intensa entre as margens europeia, africana e asiática do Mediterrâneo.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'promover trocas comerciais, técnicas e culturais entre sociedades de três continentes.',
        comentario:
          'Correta. Portos mediterrâneos articularam comércio marítimo e difusão de tecnologias, escrita alfabética e costumes entre povos diversos.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'implantar ferrovias submarinas ligando Atenas a Cartago no século V a.C.',
        comentario:
          'Incorreta. Ferrovias surgem somente na Revolução Industrial (século XIX).',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'impedir qualquer contato entre gregos e fenícios devido às tempestades marítimas.',
        comentario:
          'Incorreta. Fenícios e gregos mantiveram forte interação comercial e cultural; inclusive o alfabeto grego adaptou o sistema fenício.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Mares interiores como o Mediterrâneo atuaram como pontes de integração econômica e cultural, desfazendo a ideia de civilizações antigas isoladas.',
  },
  {
    id: 'f6-q6',
    eixo: 'cronologia-processos',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Formação das Pólis Gregas',
    periodo: 'Grécia Antiga',
    tipoTextoBase: 'Síntese didática',
    linhaDoTempo: [
      {
        marco: 'Comunidades rurais (genos)',
        descricao:
          'Grupos familiares autossuficientes liderados por chefes locais após o colapso micênico.',
      },
      {
        marco: 'Crescimento e escassez de terras',
        descricao:
          'Disputas agrárias e aumento populacional levam aldeias vizinhas a se unirem.',
      },
      {
        marco: 'Surgimento da pólis (cidade-Estado)',
        descricao:
          'Cada cidade passa a ter leis próprias, acrópole, ágora (praça pública) e autonomia política.',
      },
    ],
    habilidadeBncc:
      'EF06HI10 — Explicar a formação da Grécia Antiga, com ênfase na formação da pólis e nas transformações políticas, sociais e culturais.',
    enunciado:
      'Considerando o processo de formação da pólis descrito na sequência acima, entende-se que a Grécia Antiga se organizava politicamente como:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'um conjunto de cidades-Estado independentes que compartilhavam língua e religião, mas possuíam governos próprios.',
        comentario:
          'Correta. Atenas, Esparta, Tebas e Corinto eram pólis autônomas com leis e regimes políticos distintos, apesar de laços culturais comuns.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'um único país unificado sob a Constituição republicana atual desde o século VIII a.C.',
        comentario:
          'Incorreta. O Estado nacional grego moderno é do século XIX; na Antiguidade havia cidades-Estado independentes.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'uma colônia controlada diretamente pelo Império Português no Mediterrâneo.',
        comentario:
          'Incorreta. Portugal surge apenas na Idade Média europeia, muito depois da Grécia Antiga.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'cidades sem espaço público de debate, pois a ágora era proibida aos cidadãos.',
        comentario:
          'Incorreta. A ágora era justamente o espaço central de convivência, comércio e debate político nas pólis.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Pólis não significa apenas "cidade física", mas uma comunidade política autônoma com leis, território e instituições próprias.',
  },
  {
    id: 'f6-q7',
    eixo: 'conceitos-politicos',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'República Romana e Conflitos Sociais',
    periodo: 'Roma Antiga, sécs. V–III a.C.',
    tipoTextoBase: 'Síntese didática',
    comparacao: {
      titulo: 'Patrícios e Plebeus na República Romana',
      textoA: {
        rotulo: 'Patrícios',
        conteudo:
          'Grandes proprietários de terras que inicialmente monopolizavam o Senado, as magistraturas e a interpretação das leis orais.',
      },
      textoB: {
        rotulo: 'Plebeus',
        conteudo:
          'Maioria composta por camponeses, artesãos e comerciantes que pressionaram (por meio de greves/secessões) até conquistar as Leis das Doze Tábuas e os Tribunos da Plebe.',
      },
    },
    habilidadeBncc:
      'EF06HI12 — Associar o conceito de cidadania a dinâmicas de inclusão e exclusão na Grécia e Roma antigas.',
    enunciado:
      'A leitura política dos conflitos entre patrícios e plebeus na República Romana mostra que a ampliação de direitos ocorreu por meio de:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'concessão espontânea dos patrícios sem nenhuma mobilização dos plebeus.',
        comentario:
          'Incorreta. As leis escritas e o direito de veto dos tribunos resultaram de intensa pressão e retiradas organizadas da plebe.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'eleições digitais realizadas pela internet em todo o território romano.',
        comentario:
          'Incorreta. Atribuir tecnologia contemporânea à Roma Antiga é um anacronismo evidente.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'extinção definitiva do Senado romano já no primeiro ano da República.',
        comentario:
          'Incorreta. O Senado permaneceu como instituição central de poder durante toda a República Romana.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'lutas sociais da plebe por leis escritas e representação política que limitassem abusos dos patrícios.',
        comentario:
          'Correta. As Leis das Doze Tábuas (registro escrito público) e o Tribunato da Plebe nasceram dessas disputas sociais por cidadania.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Tanto na Antiguidade quanto no mundo contemporâneo, direitos escritos surgem de conflitos sociais concretos entre grupos com interesses desiguais.',
  },
  {
    id: 'f6-q8',
    eixo: 'repertorio-redacao',
    origemTag: '6º ano · BNCC EF06HI',
    tema: 'Patrimônio Cultural e Preservação',
    periodo: 'Patrimônio Material',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Sítios arqueológicos como a Serra da Capivara (no Brasil) e monumentos antigos como o Partenon (na Grécia) sofrem riscos quando há falta de fiscalização, turismo predatório ou abandono público. Proteger esses bens garante que novas gerações tenham acesso a testemunhos diretos da história humana.',
    referencia:
      'Síntese didática sobre patrimônio histórico e cultura material (BNCC · EF06HI02 e EF06HI07).',
    habilidadeBncc:
      'EF06HI07 — Distinguir significados presentes na cultura material e na tradição oral das sociedades antigas.',
    enunciado:
      'Ao utilizar a proteção de sítios arqueológicos como exemplo em um texto argumentativo, destaca-se que o patrimônio material deve ser preservado porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'serve apenas como cenário decorativo sem vínculo com pesquisa científica ou identidade coletiva.',
        comentario:
          'Incorreta. Sítios e monumentos são fontes primárias materiais essenciais para a ciência histórica e a memória social.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'é um bem exclusivo de proprietários privados que podem destruí-lo livremente.',
        comentario:
          'Incorreta. Sítios arqueológicos têm interesse público e proteção legal enquanto patrimônio cultural.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'constitui testemunho material insubstituível da história humana, cujo dano gera perda irreversível de memória e conhecimento.',
        comentario:
          'Correta. Uma vez destruída uma pintura rupestre ou uma camada arqueológica, os dados históricos contidos ali não podem ser refeitos.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'impede o desenvolvimento da educação e da ciência nas regiões onde está localizado.',
        comentario:
          'Incorreta. A preservação patrimonial estimula pesquisa científica, educação patrimonial e turismo sustentável.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Patrimônio histórico não é "coisa velha sem uso": é documento vivo que conecta pesquisa científica, cidadania e direito à memória.',
  },
]
