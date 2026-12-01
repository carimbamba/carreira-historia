/**
 * Questões diagnósticas — 2º ano do Ensino Médio (BNCC · EM13CHS).
 */
export const QUESTOES_2_EM = [
  {
    id: 'em2-q1',
    eixo: 'leitura-fonte',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Revolução Francesa: Princípios e Limites',
    periodo: 'França, 1789',
    tipoTextoBase: 'Fonte primária + Iconografia',
    midia: {
      src: '/media/declaracao-1789.jpg',
      alt: 'Representação alegórica da Declaração dos Direitos do Homem e do Cidadão de 1789, por Jean-Jacques-François Le Barbier.',
      legenda:
        'LE BARBIER, Jean-Jacques-François. Declaração dos Direitos do Homem e do Cidadão (c. 1789), Museu Carnavalet, Paris. Domínio público.',
      descricaoAcessivel:
        'Pintura clássica com as tábuas dos artigos da Declaração de 1789 ao centro, ladeadas por figuras alegóricas representando a França rompendo correntes e a Lei.',
    },
    textoBase:
      'Artigo 1º — Os homens nascem e são livres e iguais em direitos. As distinções sociais só podem fundar-se na utilidade comum. [...] Artigo 3º — O princípio de toda a soberania reside essencialmente na Nação.',
    referencia:
      'FRANÇA. Assembleia Nacional Constituinte. Declaração dos Direitos do Homem e do Cidadão, 26 de agosto de 1789.',
    habilidadeBncc:
      'EM13CHS605 — Analisar os princípios da declaração dos Direitos Humanos, identificando progressos e entraves à concretização desses direitos.',
    enunciado:
      'Articulando o texto histórico de 1789 ao contexto da Constituinte francesa, a análise crítica dos seus avanços e limites evidencia que o documento:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'proclamou igualdade jurídica e soberania nacional contra o absolutismo, embora a prática inicial mantivesse exclusão política das mulheres e voto censitário.',
        comentario:
          'Correta. A Declaração rompeu com os privilégios estamentais, mas deixou contradições que motivaram a resposta de Olympe de Gouges (1791) e lutas antiescravistas nas colônias (como no Haiti).',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'implantou imediatamente o sufrágio universal feminino e aboliu a propriedade privada na França.',
        comentario:
          'Incorreta. A Declaração definiu a propriedade como direito inviolável (Art. 17) e não incluiu mulheres na cidadania política.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'restaurou os direitos feudais dos senhores e o poder divino do rei Luís XVI.',
        comentario:
          'Incorreta. O texto foi exatamente o manifesto jurídico de superação do Antigo Regime.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'impediu qualquer movimento anticolonial no Caribe, como a Revolução de São Domingos (Haiti).',
        comentario:
          'Incorreta. Os princípios de liberdade de 1789 foram apropriados criticamente pelos escravizados no Haiti em sua própria revolução a partir de 1791.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Analisar declarações de direitos exige checar tanto o princípio universal proclamado quanto quem ficava excluído na prática histórica imediata.',
  },
  {
    id: 'em2-q2',
    eixo: 'cronologia-processos',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Capitalismo Industrial e Disciplina do Tempo',
    periodo: 'Inglaterra, sécs. XVIII–XIX',
    tipoTextoBase: 'Historiografia + Iconografia',
    midia: {
      src: '/media/teares-industriais.jpg',
      alt: 'Gravura de 1835 mostrando teares mecânicos operados por trabalhadoras em fábrica têxtil inglesa.',
      legenda:
        'ALLOM, Thomas. Tecelagem com teares mecânicos em Lancashire (1835). Domínio público.',
      descricaoAcessivel:
        'Gravura histórica de galpão industrial têxtil com fileiras de teares mecânicos a vapor e operárias acompanhando a produção.',
    },
    textoBase:
      'Aqueles que são contratados experienciam uma distinção entre o tempo do empregador e o seu "próprio" tempo. [...] o que predomina não é a tarefa, mas o valor do tempo quando reduzido a dinheiro. O tempo é agora moeda: ninguém passa o tempo, e sim o gasta.',
    referencia:
      'THOMPSON, E. P. Costumes em comum. São Paulo: Companhia das Letras, 1998.',
    habilidadeBncc:
      'EM13CHS401 — Analisar relações entre sujeitos, grupos e classes sociais diante das transformações técnicas e das novas formas de trabalho.',
    enunciado:
      'Cruzando a gravura de época com a análise de E. P. Thompson, entende-se que a consolidação da fábrica capitalista reestruturou a vida dos trabalhadores por meio da:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'preservação intacta do ritmo camponês orientado por estações e tarefas domésticas.',
        comentario:
          'Incorreta. Thompson demonstra exatamente a ruptura do ritmo das tarefas em favor do relógio fabril.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'substituição do tempo orientado por tarefas pela disciplina rígida do relógio e pela mercantilização das horas trabalhadas.',
        comentario:
          'Correta. A indústria sincronizou corpos, máquinas e salários ao cronômetro do empregador, gerando resistências operárias.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'adoção imediata do trabalho remoto digital por artesãos ingleses em 1835.',
        comentario:
          'Incorreta. O sistema fabril do século XIX exigia concentração presencial nas fábricas urbanas.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'ausência total de controle patronal sobre atrasos, pausas ou duração do expediente.',
        comentario:
          'Incorreta. Multas, apitos e vigilância de contramestres impunham controle severo sobre cada minuto.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Transformações tecnológicas não mudam apenas máquinas: redefinem a experiência humana do tempo e as disputas de poder no trabalho.',
  },
  {
    id: 'em2-q3',
    eixo: 'conceitos-politicos',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Estado Imperial, Cidadania e Escravidão',
    periodo: 'Brasil Império, séc. XIX',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Hierarquia jurídica no Brasil sob a Constituição de 1824',
      colunas: ['Grupo social', 'Estatuto e direitos políticos na prática'],
      linhas: [
        [
          'Proprietários de alta renda',
          'Cidadãos ativos elegíveis e eleitores plenos (controlavam Câmara, Senado vitalício e províncias)',
        ],
        [
          'Homens livres pobres',
          'Muitas vezes excluídos de eleições de 2º grau e cargos pelo critério censitário de renda mínima',
        ],
        [
          'Mulheres e escravizados',
          'Excluídos da cidadania política; escravizados tratados juridicamente como propriedade sem direitos civis básicos',
        ],
      ],
      fonte:
        'Síntese historiográfica baseada na Constituição de 1824 (BNCC EM13CHS603).',
    },
    habilidadeBncc:
      'EM13CHS603 — Analisar a formação de diferentes países e suas experiências políticas e de exercício da cidadania.',
    enunciado:
      'Considerando os dados da tabela, o Estado Imperial brasileiro organizado em 1824 estruturou uma cidadania:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'universal e igualitária para todos os habitantes livres e libertos do Império.',
        comentario:
          'Incorreta. A renda mínima censitária e a escravidão criavam profunda estratificação política.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'baseada no sufrágio feminino obrigatório desde o Primeiro Reinado.',
        comentario:
          'Incorreta. As mulheres não tinham direito a voto nem elegibilidade no Império.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'subordinada ao controle do Senado norte-americano sobre as províncias.',
        comentario:
          'Incorreta. O Império brasileiro possuía Parlamento próprio sob o Poder Moderador do Imperador.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'fortemente restrita e censitária, associando participação política à posse de renda e mantendo a escravidão.',
        comentario:
          'Correta. A Carta de 1824 consolidou um Estado nacional independente controlado por elites agrárias e mercantis.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'A construção do Estado nacional brasileiro separou independência política de democratização social.',
  },
  {
    id: 'em2-q4',
    eixo: 'repertorio-redacao',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Memória Oficial vs. História Social',
    periodo: 'Brasil, 1822 / 1888',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/independencia-ipiranga.jpg',
      alt: 'Detalhe de Independência ou Morte, pintura de Pedro Américo concluída em 1888.',
      legenda:
        'AMÉRICO, Pedro. Independência ou Morte (1888, detalhe). Museu Paulista da USP (Domínio público).',
      descricaoAcessivel:
        'Óleo sobre tela retratando D. Pedro I montado a cavalo no centro da composição com a espada erguida, cercado pela guarda imperial.',
    },
    habilidadeBncc:
      'EM13CHS101 — Identificar, analisar e comparar diferentes fontes e narrativas expressas em diversas linguagens.',
    enunciado:
      'Ao mobilizar "Independência ou Morte" como repertório para discutir memória nacional e silenciamentos históricos, um estudante do Ensino Médio deve observar que a obra:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'registra de modo imparcial todos os conflitos populares ocorridos nas províncias do Norte e Nordeste.',
        comentario:
          'Incorreta. A tela centraliza o evento no gesto do príncipe em São Paulo e apaga guerras provinciais como na Bahia e no Ceará/Piauí.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'B',
        texto:
          'exemplifica como a arte oficial constrói memórias seletivas, destacando elites políticas e invisibilizando sujeitos populares.',
        comentario:
          'Correta. Analisar o lugar social da produção (1888) evidencia o caráter construído dos monumentos e pinturas cívicas.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'foi pintada por fotógrafos republicanos após a Constituição de 1988.',
        comentario:
          'Incorreta. Pedro Américo concluiu a pintura em 1888, ainda sob a Monarquia.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'comprova que não houve resistência portuguesa nem conflito armado em 1822–1823.',
        comentario:
          'Incorreta. Houve guerras de independência intensas na Bahia, Piauí, Maranhão, Pará e Cisplatina.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Diferenciar acontecimento histórico de memória construída é uma das competências mais cobradas no Ensino Médio e em redações.',
  },
  {
    id: 'em2-q5',
    eixo: 'leitura-fonte',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Tráfico Atlântico e Cultura Afro-Brasileira',
    periodo: 'Brasil Império, séc. XIX',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/rugendas-escravidao.jpg',
      alt: 'Litografia de Rugendas retratando africanos escravizados no porão de navio negreiro.',
      legenda:
        'RUGENDAS, Johann Moritz. Nègres à fond de cale (c. 1830). Domínio público.',
      descricaoAcessivel:
        'Gravura mostrando o porão apertado de um navio tumbeiro repleto de africanos escravizados durante a travessia atlântica.',
    },
    habilidadeBncc:
      'EM13CHS601 — Identificar e analisar as demandas e os protagonismos políticos, sociais e culturais dos povos indígenas e afrodescendentes.',
    enunciado:
      'Na análise crítica das fontes produzidas por viajantes europeus no século XIX (como Rugendas), deve-se combinar a leitura do documento à crítica historiográfica porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'os viajantes europeus capturavam a violência real do tráfico, mas frequentemente mantinham olhares paternalistas ou exóticos que precisam ser contextualizados.',
        comentario:
          'Correta. Fontes iconográficas de viajantes revelam cenas valiosas da escravidão, mas carregam os filtros culturais europeus de seus autores.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'gravuras europeias do século XIX são totalmente neutras e dispensam análise de quem as produziu.',
        comentario:
          'Incorreta. Nenhuma fonte histórica é neutra; toda imagem tem autoria, público e intenção.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'Rugendas fotografou o episódio com câmera digital durante a República Velha.',
        comentario:
          'Incorreta. Trata-se de uma litografia da década de 1820/1830 no Primeiro Reinado.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'o tráfico transatlântico havia sido totalmente encerrado antes da chegada dos viajantes europeus em 1808.',
        comentario:
          'Incorreta. O tráfico prosseguiu em altíssimo volume até a Lei Eusébio de Queirós (1850).',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Criticar uma fonte visual significa reconhecer tanto o que ela denuncia quanto os limites do olhar de quem a desenhou.',
  },
  {
    id: 'em2-q6',
    eixo: 'cronologia-processos',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: '1850: Fim do Tráfico e Lei de Terras',
    periodo: 'Brasil Império, 1850',
    tipoTextoBase: 'Fonte primária + Cronologia',
    referencia:
      'BRASIL. Lei nº 601, de 18 de setembro de 1850 (Lei de Terras). Coleção de Leis do Império do Brasil. Portal da Legislação (Planalto).',
    linhaDoTempo: [
      {
        marco: '4 de setembro de 1850',
        descricao:
          'Lei Eusébio de Queirós proíbe definitivamente o tráfico transatlântico de africanos escravizados para o Brasil.',
      },
      {
        marco: '18 de setembro de 1850',
        descricao:
          'Lei nº 601 (Lei de Terras): "Art. 1º Ficam prohibidas as acquisições de terras devolutas por outro titulo que não seja o de compra."',
      },
      {
        marco: 'Décadas de 1850–1880',
        descricao:
          'Expansão do tráfico interprovincial interno (do Nordeste para o Sudeste cafeeiro) e incentivo à imigração europeia sob contratos rígidos.',
      },
    ],
    habilidadeBncc:
      'EM13CHS401 — Analisar relações entre sujeitos, grupos e classes sociais diante das transformações técnicas e novas formas de trabalho.',
    enunciado:
      'Relacionando os três marcos da sequência histórica acima, conclui-se que a aprovação da Lei de Terras duas semanas após o fim do tráfico teve como efeito estrutural:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'redistribuir gratuitamente grandes fazendas aos ex-escravizados já em 1850.',
        comentario:
          'Incorreta. A lei proibiu o acesso gratuito por posse e reservou a terra a quem pudesse comprá-la.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'encerrar de imediato o uso de trabalho escravizado no Brasil inteiro naquele mesmo ano.',
        comentario:
          'Incorreta. A escravidão legal durou ainda 38 anos (até 1888), alimentada pelo tráfico interno interprovincial.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'impedir a cafeicultura de crescer no Vale do Paraíba e no Oeste Paulista.',
        comentario:
          'Incorreta. O café consolidou-se justamente como principal produto de exportação imperial nessa fase.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'bloquear o acesso livre à terra para manter trabalhadores pobres e imigrantes dependentes das grandes fazendas na transição do trabalho.',
        comentario:
          'Correta. Sem acesso livre à propriedade rural, ex-escravizados e imigrantes restavam disponíveis como mão de obra para o latifúndio.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'A combinação entre 4 e 18 de setembro de 1850 mostra como decisões jurídicas moldaram a concentração agrária brasileira até hoje.',
  },
  {
    id: 'em2-q7',
    eixo: 'conceitos-politicos',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Imperialismo no Século XIX e Resistências',
    periodo: 'África e Ásia, sécs. XIX–XX',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Na Conferência de Berlim (1884–1885), potências europeias industrializadas definiram regras para a partilha colonial da África, traçando fronteiras artificiais sem considerar organizações políticas locais e utilizando o discurso da "missão civilizadora" para justificar a extração de matérias-primas.',
    referencia:
      'Síntese historiográfica sobre neocolonialismo e partilha da África (BNCC · EM13CHS204 e EM13CHS102).',
    habilidadeBncc:
      'EM13CHS204 — Comparar e avaliar processos de ocupação do espaço e formação de fronteiras, identificando impérios e conflitos.',
    enunciado:
      'Sob a ótica conceitual das Ciências Humanas, o neocolonialismo europeu do século XIX articulou:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'necessidades econômicas da Segunda Revolução Industrial a ideologias racistas ("darwinismo social") que legitimavam a dominação imperial.',
        comentario:
          'Correta. Busca por borracha, minérios, mercados e prestígio estratégico combinou-se a discursos pseudocientíficos de superioridade europeia.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'respeito absoluto às fronteiras étnicas e linguísticas dos reinos africanos em Berlim.',
        comentario:
          'Incorreta. A partilha dividiu povos em colônias distintas e reuniu grupos rivais sob a mesma fronteira colonial.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'a devolução imediata de todas as colônias americanas à liderança da ONU em 1885.',
        comentario:
          'Incorreta. A ONU foi criada apenas em 1945, sessenta anos depois.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'a ausência completa de resistência armada africana contra os exércitos europeus.',
        comentario:
          'Incorreta. Houve intensa resistência em todo o continente, como a vitória etíope em Adwa (1896) e lutas zulus, ashantis e sudanesas.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Fronteiras traçadas em Berlim no século XIX ajudam a explicar tensões políticas enfrentadas por Estados africanos após as independências do século XX.',
  },
  {
    id: 'em2-q8',
    eixo: 'repertorio-redacao',
    origemTag: '2º ano EM · BNCC EM13CHS',
    tema: 'Herança Colonial e Questão Agrária',
    periodo: 'Brasil Império e Contemporâneo',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Ao proibir o acesso por posse e condicionar terras devolutas à compra em 1850, o Império brasileiro transformou a terra em mercadoria cara num momento em que a população pobre e negra escravizada não dispunha de capital para adquiri-la.',
    referencia:
      'Síntese historiográfica sobre a Lei de Terras de 1850 e desigualdade agrária (BNCC · EM13CHS601).',
    habilidadeBncc:
      'EM13CHS601 — Analisar demandas e protagonismos no Brasil contemporâneo considerando a história das Américas e a ordem social.',
    enunciado:
      'Em uma argumentação sobre desigualdade territorial ou acesso à moradia no Brasil atual, citar a Lei de Terras de 1850 é produtivo porque ela evidencia que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a desigualdade fundiária brasileira foi construída por normas estatais seletivas que impediram a democratização da terra.',
        comentario:
          'Correta. A lei de 1850 exemplifica como o ordenamento jurídico protegeu o latifúndio antes mesmo do fim da escravidão.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'a reforma agrária brasileira foi totalmente concluída durante o Segundo Reinado.',
        comentario:
          'Incorreta. Não houve reforma agrária no Segundo Reinado; a concentração de terras aprofundou-se.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'apenas leis municipais recentes explicam o surgimento de periferias e conflitos no campo.',
        comentario:
          'Incorreta. Trata-se de um processo histórico de longa duração articulado desde o período colonial e imperial.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'os ex-escravizados compraram a maior parte das fazendas do Sudeste logo após 1850.',
        comentario:
          'Incorreta. Em 1850 a escravidão ainda vigorava e a população pobre não tinha acesso a crédito ou capital para comprar terras.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'A Lei de Terras de 1850 é um dos repertórios históricos mais consistentes para explicar desigualdade agrária e urbana no Brasil.',
  },
]
