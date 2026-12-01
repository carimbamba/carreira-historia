/**
 * Questões diagnósticas — 8º ano do Ensino Fundamental II (BNCC · EF08HI).
 */
export const QUESTOES_8_ANO = [
  {
    id: 'f8-q1',
    eixo: 'leitura-fonte',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Revolução Francesa em Fontes Visuais',
    periodo: 'França, 1789',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/tomada-bastilha.jpg',
      alt: 'Aquarela histórica de Jean-Pierre Houël retratando a tomada da Bastilha em 14 de julho de 1789, com fumaça, multidão armada e soldados.',
      legenda:
        'HOUËL, Jean-Pierre. A Tomada da Bastilha (1789). Biblioteca Nacional da França (Domínio público).',
      descricaoAcessivel:
        'Pintura do século XVIII mostrando a fortaleza medieval da Bastilha cercada por colunas de fumaça e populares parisienses com bandeiras e armas diante da ponte levadiça.',
    },
    habilidadeBncc:
      'EF08HI04 — Identificar e relacionar os processos da Revolução Francesa e seus desdobramentos na Europa e no mundo.',
    enunciado:
      'Produzida no próprio ano de 1789, a imagem retrata o ataque popular à fortaleza da Bastilha, prisão real em Paris. Para além do número limitado de prisioneiros ali detidos naquela data, o episódio tornou-se um marco revolucionário porque simbolizou:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a restauração definitiva do poder absoluto de Luís XVI sobre os três estados.',
        comentario:
          'Incorreta. A tomada da Bastilha enfraqueceu a autoridade absolutista do rei e impulsionou a revolução.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'o desafio direto da população parisiense ao poder absolutista do Antigo Regime e a entrada das massas urbanas na cena política.',
        comentario:
          'Correta. A queda da prisão real representou a ruptura prática com a arbitrariedade monárquica e consolidou a mobilização popular em Paris.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'a invasão da Inglaterra pelo exército republicano de Napoleão Bonaparte em 1789.',
        comentario:
          'Incorreta. Napoleão assumiu o poder apenas em 1799 (Golpe de 18 de Brumário), dez anos depois.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'uma manifestação exclusivamente camponesa pela manutenção dos tributos feudais.',
        comentario:
          'Incorreta. Foi uma ação urbana em Paris, e os camponeses no campo rebelaram-se justamente contra os direitos senhoriais ("Grande Medo").',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Símbolos políticos importam na História: a Bastilha guardava pouca pólvora e sete detentos em julho de 1789, mas concentrava o significado do arbítrio real.',
  },
  {
    id: 'f8-q2',
    eixo: 'cronologia-processos',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Revolução Industrial e Mundo do Trabalho',
    periodo: 'Inglaterra, sécs. XVIII–XIX',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/teares-industriais.jpg',
      alt: 'Gravura de Thomas Allom de 1835 mostrando fileiras de teares mecânicos operados por trabalhadoras e crianças em galpão têxtil inglês.',
      legenda:
        'ALLOM, Thomas. Tecelagem com teares mecânicos em Lancashire, Inglaterra (1835). Domínio público.',
      descricaoAcessivel:
        'Gravura histórica de um amplo galpão fabril iluminado por janelas laterais, com dezenas de teares mecânicos enfileirados e mulheres supervisionando os fios.',
    },
    habilidadeBncc:
      'EF08HI03 — Analisar os impactos da Revolução Industrial na produção e circulação de povos, produtos e culturas.',
    enunciado:
      'A gravura de 1835 ilustra a consolidação do sistema fabril na Inglaterra. Comparada à antiga oficina artesanal, essa transformação econômica e social caracterizou-se pela:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'mecanização da produção, separação entre trabalhador e dono das máquinas e imposição de longas jornadas fabris.',
        comentario:
          'Correta. Na fábrica industrial, o operário vende sua força de trabalho por salário e cumpre o ritmo acelerado das máquinas e do relógio.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'redução imediata da jornada para seis horas diárias e férias remuneradas desde 1780.',
        comentario:
          'Incorreta. Direitos trabalhistas como limitação de jornada e férias só foram conquistados muito depois, mediante organização sindical.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'permanência do controle total do artesão sobre todas as etapas da peça e o preço final.',
        comentario:
          'Incorreta. A divisão do trabalho industrial fragmentou tarefas e retirou do trabalhador a posse dos meios de produção.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'proibição do trabalho feminino e infantil nas indústrias têxteis desde o início do século XIX.',
        comentario:
          'Incorreta. Mulheres e crianças formavam parcela expressiva da mão de obra têxtil porque recebiam salários menores.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'A Revolução Industrial multiplicou a produção de mercadorias, mas redefiniu profundamente o trabalho, as cidades e os conflitos entre patrões e operários.',
  },
  {
    id: 'f8-q3',
    eixo: 'conceitos-politicos',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Iluminismo e Soberania Popular',
    periodo: 'França, 1789',
    tipoTextoBase: 'Fonte primária',
    textoBase:
      'Artigo 1º — Os homens nascem e são livres e iguais em direitos. As distinções sociais só podem fundar-se na utilidade comum. [...] Artigo 3º — O princípio de toda a soberania reside essencialmente na Nação.',
    referencia:
      'FRANÇA. Assembleia Nacional Constituinte. Declaração dos Direitos do Homem e do Cidadão, 26 de agosto de 1789.',
    habilidadeBncc:
      'EF08HI01 — Identificar os principais aspectos conceituais do iluminismo e do liberalismo e discutir a relação entre eles e a organização do mundo contemporâneo.',
    enunciado:
      'Inspirada no pensamento iluminista, a Declaração de 1789 rompeu diretamente com a estrutura política do Antigo Regime ao defender que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'os nobres devem manter isenção de impostos por direito hereditário.',
        comentario:
          'Incorreta. Os artigos atacam justamente os privilégios de nascimento dos estamentos.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'o poder supremo pertence exclusivamente ao rei por vontade divina.',
        comentario:
          'Incorreta. O Artigo 3º transfere a fonte da soberania do monarca para a Nação.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'a lei deve tratar os cidadãos com igualdade jurídica, sem privilégios de sangue, e toda autoridade emana da Nação.',
        comentario:
          'Correta. Igualdade perante a lei e soberania nacional são pilares conceituais do iluminismo político e do constitucionalismo moderno.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'o Estado deve extinguir imediatamente todas as constituições escritas.',
        comentario:
          'Incorreta. Os iluministas e revolucionários franceses defendiam exatamente governos limitados por constituições.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Do Iluminismo vieram ideias hoje familiares — como divisão de poderes e igualdade jurídica — que na Europa do século XVIII eram revolucionárias.',
  },
  {
    id: 'f8-q4',
    eixo: 'repertorio-redacao',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Escravidão nas Américas e Fontes Visuais',
    periodo: 'Brasil Império, séc. XIX',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/rugendas-escravidao.jpg',
      alt: 'Litografia de Johann Moritz Rugendas retratando africanos escravizados no porão superlotado de um navio negreiro.',
      legenda:
        'RUGENDAS, Johann Moritz. Navio negreiro / Nègres à fond de cale (c. 1830). Viagem Pitoresca através do Brasil (Domínio público).',
      descricaoAcessivel:
        'Gravura em preto e branco mostrando o interior escuro e apertado do porão de um navio tumbeiro, com dezenas de homens, mulheres e crianças africanos sentados ou deitados lado a lado.',
    },
    habilidadeBncc:
      'EF08HI19 — Formular questionamentos sobre o legado da escravidão nas Américas, com base na seleção e consulta de fontes de diferentes naturezas.',
    enunciado:
      'A gravura de Rugendas denuncia as condições desumanas da travessia atlântica nos chamados navios tumbeiros. Ao utilizar essa fonte para discutir o legado da escravidão no Brasil contemporâneo, deve-se considerar que:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a abolição de 1888 garantiu automaticamente terra, escola e indenização a todos os libertos.',
        comentario:
          'Incorreta. Após 1888, não houve política ampla de reparação, terra ou educação para a população negra recém-liberta.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'B',
        texto:
          'o tráfico de africanos foi interrompido no Brasil já em 1808 com a vinda de D. João VI.',
        comentario:
          'Incorreta. A proibição definitiva do tráfico transatlântico ocorreu apenas em 1850, com a Lei Eusébio de Queirós.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'os africanos chegavam ao Brasil sem cultura própria ou capacidade de organização coletiva.',
        comentario:
          'Incorreta. Povos africanos trouxeram saberes técnicos, línguas, religiões e formaram irmandades, quilombos e redes de resistência.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'mais de três séculos de escravidão e o fim sem políticas de reparação deixaram desigualdades socioeconômicas estruturais.',
        comentario:
          'Correta. A transição excludente do trabalho escravo para o livre ajuda a explicar disparidades atuais de renda, moradia e acesso a direitos.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Questionar o legado da escravidão exige enxergar tanto a violência do cativeiro quanto as escolhas políticas pós-abolição.',
  },
  {
    id: 'f8-q5',
    eixo: 'leitura-fonte',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Memória Oficial da Independência',
    periodo: 'Brasil, 1822 / 1888',
    tipoTextoBase: 'Fonte iconográfica',
    midia: {
      src: '/media/independencia-ipiranga.jpg',
      alt: 'Detalhe de Independência ou Morte, de Pedro Américo, com D. Pedro I de espada erguida e cavaleiros da guarda imperial.',
      legenda:
        'AMÉRICO, Pedro. Independência ou Morte (1888, detalhe). Museu Paulista da USP (Domínio público).',
      descricaoAcessivel:
        'Pintura acadêmica em óleo retratando D. Pedro I montado em cavalo alazão, erguendo a espada no centro da colina do Ipiranga, cercado por militares fardados.',
    },
    habilidadeBncc:
      'EF08HI12 — Caracterizar a organização política e social no Brasil desde a chegada da Corte portuguesa, em 1808, até 1822 e seus desdobramentos.',
    enunciado:
      'Encomendada para o monumento do Ipiranga e concluída em 1888 — às vésperas da queda da Monarquia —, a tela de Pedro Américo costuma ser lida criticamente por historiadores porque:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'constitui uma construção heroica tardia que glorifica o príncipe e apaga as disputas populares e regionais da Independência.',
        comentario:
          'Correta. A pintura cria uma cena grandiosa e centralizada em D. Pedro I, ocultando conflitos armados na Bahia, Piauí, Maranhão e Pará e a manutenção da escravidão.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'foi pintada no próprio dia 7 de setembro de 1822 como retrato jornalístico fiel.',
        comentario:
          'Incorreta. A obra foi pintada em Florença e concluída em 1888, 66 anos após o 7 de setembro.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'C',
        texto:
          'comprova que a Independência brasileira aboliu imediatamente a monarquia e implantou o voto feminino.',
        comentario:
          'Incorreta. O Brasil permaneceu uma monarquia até 1889 e manteve o voto censitário masculino e a escravidão.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'D',
        texto:
          'mostra apenas camponeses armados proclamando a República sem participação da Corte.',
        comentario:
          'Incorreta. O quadro coloca o príncipe regente e a guarda de honra imperial no papel central.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Obras consagradas como "Independência ou Morte" moldaram o imaginário escolar, mas precisam ser lidas como interpretações políticas do final do Império.',
  },
  {
    id: 'f8-q6',
    eixo: 'cronologia-processos',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Do Desembarque da Corte à Lei de Terras',
    periodo: 'Brasil, 1808–1850',
    tipoTextoBase: 'Fonte primária + Cronologia',
    referencia:
      'BRASIL. Lei nº 601, de 18 de setembro de 1850 (Lei de Terras). Coleção de Leis do Império do Brasil. Portal da Legislação (Planalto).',
    linhaDoTempo: [
      {
        marco: '1808 — Abertura dos Portos',
        descricao:
          'Chegada da Corte portuguesa ao Rio de Janeiro e fim do exclusivo comercial colonial.',
      },
      {
        marco: '1822 — Independência e Império',
        descricao:
          'Ruptura política com Portugal preservando a unidade territorial, a monarquia e a escravidão.',
      },
      {
        marco: '4 de setembro de 1850',
        descricao:
          'Lei Eusébio de Queirós proíbe o tráfico transatlântico de africanos escravizados.',
      },
      {
        marco: '18 de setembro de 1850',
        descricao:
          'Lei de Terras (Lei nº 601): "Ficam prohibidas as acquisições de terras devolutas por outro titulo que não seja o de compra."',
      },
    ],
    habilidadeBncc:
      'EF08HI19 — Formular questionamentos sobre o legado da escravidão nas Américas, com base na seleção e consulta de fontes.',
    enunciado:
      'Observando a proximidade entre as duas leis de setembro de 1850 na sequência histórica acima, entende-se que a Lei de Terras visou:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'distribuir gratuitamente terras férteis a todos os africanos libertos naquele mês.',
        comentario:
          'Incorreta. Ao exigir pagamento em dinheiro pelas terras devolutas, a lei bloqueou o acesso da população pobre à propriedade.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'dificultar o acesso de pobres e futuros libertos à pequena propriedade, garantindo mão de obra para os grandes fazendeiros.',
        comentario:
          'Correta. Com o fim do tráfico em 1850, a elite agrária usou o preço da terra como barreira para manter trabalhadores disponíveis nas fazendas.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'reinstalar o monopólio comercial da metrópole portuguesa sobre o café brasileiro.',
        comentario:
          'Incorreta. O Brasil já era independente desde 1822 e exportava diretamente para Europa e EUA.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'proibir a chegada de qualquer imigrante europeu às lavouras do Sudeste.',
        comentario:
          'Incorreta. A imigração europeia foi incentivada para trabalhar nas fazendas, embora sob controle dos proprietários.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'A sequência de 1850 mostra que a abolição do tráfico exigiu das elites medidas jurídicas para preservar o latifúndio e o controle do trabalho.',
  },
  {
    id: 'f8-q7',
    eixo: 'conceitos-politicos',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Constituição de 1824 e Poder Moderador',
    periodo: 'Brasil Império, 1824',
    tipoTextoBase: 'Síntese didática',
    tabela: {
      titulo: 'Estrutura de poder na Constituição Imperial de 1824',
      colunas: ['Elemento institucional', 'Como funcionava na prática'],
      linhas: [
        [
          'Constituição outorgada',
          'Imposta por D. Pedro I após a dissolução da Assembleia Constituinte de 1823',
        ],
        [
          'Quatro Poderes',
          'Executivo, Legislativo, Judiciário e Poder Moderador (exclusivo do Imperador)',
        ],
        [
          'Voto censitário',
          'Exigia renda mínima anual comprovada; excluía trabalhadores pobres, mulheres e escravizados',
        ],
      ],
      fonte:
        'Síntese didática baseada na Constituição Política do Império do Brazil (1824) — BNCC EF08HI12.',
    },
    habilidadeBncc:
      'EF08HI12 — Caracterizar a organização política e social no Brasil de 1808 a 1822 e seus desdobramentos para a história política brasileira.',
    enunciado:
      'Analisando o quadro da Carta de 1824, conclui-se que o novo Estado brasileiro nasceu marcado por:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'voto universal direto para homens e mulheres maiores de 18 anos.',
        comentario:
          'Incorreta. O voto era censitário (por renda) e indireto em dois graus, excluindo mulheres e a maioria pobre.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'soberania absoluta do Parlamento, sem que o Imperador pudesse dissolver a Câmara.',
        comentario:
          'Incorreta. Pelo Poder Moderador, o Imperador podia nomear senadores vitalícios, escolher ministros e dissolver a Câmara dos Deputados.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'autonomia republicana imediata de todas as províncias, sem governo central no Rio de Janeiro.',
        comentario:
          'Incorreta. O Império adotou um modelo unitário altamente centralizado no Rio de Janeiro.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'centralização autoritária no Imperador (Poder Moderador) combinada à restrição da cidadania política pela renda.',
        comentario:
          'Correta. A Carta de 1824 equilibrou aparência constitucional com forte concentração monárquica e exclusão social nas urnas.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Ter Constituição não significa automaticamente democracia ampla: o texto de 1824 institucionalizou o Poder Moderador e o voto censitário.',
  },
  {
    id: 'f8-q8',
    eixo: 'repertorio-redacao',
    origemTag: '8º ano · BNCC EF08HI',
    tema: 'Liberalismo Econômico vs. Escravidão',
    periodo: 'Brasil, séc. XIX',
    tipoTextoBase: 'Síntese didática',
    textoBase:
      'Durante o século XIX, grande parte da elite agrária brasileira adotava o discurso liberal da "liberdade de comércio" para vender café ao mercado externo, mas defendia ao mesmo tempo a manutenção da escravidão e da grande propriedade rural dentro do país.',
    referencia:
      'Síntese historiográfica sobre as contradições do liberalismo no Brasil Imperial (BNCC · EF08HI01 e EF08HI19).',
    habilidadeBncc:
      'EF08HI01 — Identificar os principais aspectos conceituais do iluminismo e do liberalismo e discutir a relação entre eles e a organização do mundo contemporâneo.',
    enunciado:
      'Ao usar essa contradição histórica como repertório crítico sobre direitos humanos e trabalho, entende-se que no Brasil oitocentista:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'o ideário liberal foi adaptado de modo seletivo pelas elites para proteger interesses mercantis sem romper com o trabalho escravizado.',
        comentario:
          'Correta. Defendia-se liberdade econômica e propriedade privada, enquanto se negava a liberdade básica aos trabalhadores escravizados.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'o liberalismo europeu impediu que fazendeiros brasileiros exportassem café ou açúcar.',
        comentario:
          'Incorreta. A abertura comercial favoreceu diretamente as exportações agrárias brasileiras.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'os fazendeiros de café lideraram a abolição imediata da escravidão já em 1822.',
        comentario:
          'Incorreta. Os grandes cafeicultores do Vale do Paraíba foram um dos setores mais resistentes à abolição.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'a liberdade de expressão e de imprensa na Corte eliminou toda forma de trabalho forçado.',
        comentario:
          'Incorreta. Direitos civis limitados à elite livre coexistiram com a escravidão até 1888.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'As ideias políticas nunca circulam no vazio: ao chegar ao Brasil Imperial, o liberalismo conviveu com a escravidão e o latifúndio.',
  },
]
