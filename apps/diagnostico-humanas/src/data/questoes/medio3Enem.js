/**
 * Questões diagnósticas — 3º ano do Ensino Médio / ENEM
 * (BNCC · EM13CHS + Matriz de Referência do ENEM).
 * Mantém as 8 questões autorais já auditadas, enriquecidas com estímulos
 * multimodais (imagens em domínio público, linha do tempo, comparação e tabela)
 * e código BNCC oficial correspondente.
 */
export const QUESTOES_3_EM_ENEM = [
  {
    id: 'q1',
    eixo: 'leitura-fonte',
    origemTag: '3º ano EM / ENEM',
    tema: 'Expansão Marítima e Contato Colonial',
    periodo: 'Brasil, 1500',
    tipoTextoBase: 'Fonte primária + Iconografia',
    midia: {
      src: '/media/primeira-missa.jpg',
      alt: 'Estudo de Victor Meirelles para A Primeira Missa no Brasil, retratando portugueses e indígenas diante de uma cruz em 1500.',
      legenda:
        'Apoio visual: MEIRELLES, Victor. Estudo para A Primeira Missa no Brasil (c. 1860). Domínio público.',
      descricaoAcessivel:
        'Pintura histórica do século XIX representando a celebração religiosa portuguesa em clareira na mata, observada por indígenas.',
    },
    textoBase:
      'Nela, até agora, não pudemos saber que haja ouro, nem prata, nem coisa alguma de metal ou ferro; nem lho vimos. Porém a terra em si é de muito bons ares, assim frios e temperados como os de Entre-Douro-e-Minho [...]. Águas são muitas; infinitas. Em tal maneira é graciosa que, querendo-a aproveitar, dar-se-á nela tudo; por causa das águas que tem! Contudo, o melhor fruto que dela se pode tirar parece-me que será salvar esta gente.',
    referencia:
      'CAMINHA, Pero Vaz de. Carta a El-Rei D. Manuel sobre o Achamento do Brasil (1º de maio de 1500). Manuscrito preservado no Arquivo Nacional da Torre do Tombo, Lisboa. Domínio público.',
    habilidadeBncc:
      'EM13CHS101 — Analisar e comparar diferentes fontes e narrativas expressas em diversas linguagens.',
    competenciaEnem:
      'C1 · H1 — Interpretar historicamente e/ou geograficamente fontes documentais acerca de aspectos da cultura',
    enunciado:
      'Escrita pelo escrivão da armada de Pedro Álvares Cabral ao rei D. Manuel I, a carta revela critérios próprios da expansão ultramarina portuguesa. A leitura crítica do documento permite identificar que o autor articula a descrição do território recém-avistado à:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'defesa da preservação das tradições religiosas indígenas diante da presença europeia.',
        comentario:
          'Incorreta. A expressão "salvar esta gente" refere-se à conversão ao catolicismo (catequese), não à preservação das religiosidades indígenas; atribuir pluralismo religioso a Caminha constitui anacronismo.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'busca por recursos mercantis combinada à justificativa cristã de conversão dos povos nativos.',
        comentario:
          'Correta. O escrivão inicia pelo inventário típico do mercantilismo (metais preciosos, ferro e fertilidade agrícola) e conclui vinculando o domínio da terra ao projeto missionário da Cristandade ibérica.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'constatação técnica de que a região carecia de valor econômico para a Coroa portuguesa.',
        comentario:
          'Incorreta. Apesar de registrar a ausência inicial de ouro e prata, Caminha ressalta a abundância de águas e a fertilidade da terra ("dar-se-á nela tudo") como potencial de exploração.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'denúncia antecipada da escravização dos povos originários nos engenhos de açúcar.',
        comentario:
          'Incorreta. Em maio de 1500 não havia engenhos instalados nem denúncia abolicionista no documento; trata-se de um relato oficial de reconhecimento endereçado ao monarca.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Ler uma fonte primária exige situar quem escreve, em qual data e para qual destinatário. Como oficial da Coroa em 1500, Caminha combina olhar utilitário (metais e aproveitamento agrícola) e horizonte missionário, sem neutralidade descritiva.',
  },
  {
    id: 'q2',
    eixo: 'cronologia-processos',
    origemTag: '3º ano EM / ENEM',
    tema: 'Lei de Terras e Transição do Trabalho',
    periodo: 'Brasil Império, 1850',
    tipoTextoBase: 'Fonte primária',
    linhaDoTempo: [
      {
        marco: '4 de setembro de 1850',
        descricao:
          'Lei Eusébio de Queirós proíbe o tráfico transatlântico de africanos escravizados.',
      },
      {
        marco: '18 de setembro de 1850',
        descricao:
          'Aprovação da Lei de Terras (Lei nº 601), restringindo terras devolutas à compra.',
      },
    ],
    textoBase:
      'Art. 1º Ficam prohibidas as acquisições de terras devolutas por outro titulo que não seja o de compra. Exceptuam-se as terras situadas nos limites do Imperio com paizes estrangeiros em uma zona de 10 leguas, as quaes poderão ser concedidas gratuitamente.',
    referencia:
      'BRASIL. Lei nº 601, de 18 de setembro de 1850 (Lei de Terras). Coleção de Leis do Império do Brasil. Portal da Legislação (Planalto).',
    habilidadeBncc:
      'EM13CHS401 — Analisar relações entre sujeitos, grupos e classes sociais diante das transformações técnicas e das novas formas de trabalho.',
    competenciaEnem:
      'C4 · H18 — Analisar diferentes processos de produção ou circulação de riquezas e suas implicações sócio-espaciais',
    enunciado:
      'Promulgada duas semanas após a Lei Eusébio de Queirós (4 de setembro de 1850), que proibiu o tráfico transatlântico de africanos escravizados, a Lei de Terras integrou um mesmo projeto das elites imperiais. Historicamente, a exigência de compra para acesso às terras devolutas teve como efeito estrutural:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'promover uma reforma agrária voltada à redistribuição de lotes para libertos e pequenos posseiros.',
        comentario:
          'Incorreta. A lei operou no sentido oposto: ao encerrar a aquisição por posse livre e condicionar o acesso à compra em dinheiro, bloqueou o acesso da população pobre e de futuros libertos à terra.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'estatizar as fazendas de café do Vale do Paraíba sob administração direta do Império.',
        comentario:
          'Incorreta. A norma incidia sobre terras devolutas (terras públicas sem título privado) e estabeleceu critérios para regularizar posses já existentes dos grandes proprietários, sem estatizar fazendas.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'C',
        texto:
          'restringir o acesso à propriedade rural para assegurar oferta de mão de obra às grandes lavouras na transição ao trabalho livre.',
        comentario:
          'Correta. Diante da perspectiva de esgotamento gradual da escravidão após o fim do tráfico em 1850, encarecer a terra dificultava que imigrantes pobres e ex-escravizados se tornassem pequenos proprietários, mantendo-os disponíveis como trabalhadores nas grandes lavouras.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'impedir a imigração europeia para o Sudeste brasileiro ao longo da segunda metade do século XIX.',
        comentario:
          'Incorreta. O governo imperial e os cafeicultores estimularam a imigração europeia para substituir gradualmente a mão de obra escravizada; a Lei de Terras moldou as condições de inserção desses trabalhadores, sem impedir sua entrada.',
        padraoErro: 'Inversão de processo histórico',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Relacionar a cronologia de setembro de 1850 (Lei Eusébio de Queirós + Lei de Terras) evidencia a causalidade estrutural do processo: a elite agrária construiu barreiras jurídicas para preservar o latifúndio e controlar a força de trabalho na longa transição da escravidão ao trabalho livre.',
  },
  {
    id: 'q3',
    eixo: 'conceitos-politicos',
    origemTag: '3º ano EM / ENEM',
    tema: 'Revolução Francesa e Soberania Moderna',
    periodo: 'França, 1789',
    tipoTextoBase: 'Fonte primária + Iconografia',
    midia: {
      src: '/media/declaracao-1789.jpg',
      alt: 'Representação da Declaração dos Direitos do Homem e do Cidadão de 1789, por Le Barbier.',
      legenda:
        'Apoio visual: LE BARBIER. Declaração dos Direitos do Homem e do Cidadão (c. 1789). Domínio público.',
      descricaoAcessivel:
        'Gravura alegórica francesa do século XVIII com os artigos da Declaração de 1789 inscritos em duas tábuas centrais.',
    },
    textoBase:
      'Artigo 1º — Os homens nascem e são livres e iguais em direitos. As distinções sociais só podem fundar-se na utilidade comum. [...] Artigo 3º — O princípio de toda a soberania reside essencialmente na Nação. Nenhuma corporação, nenhum indivíduo pode exercer autoridade que não emane expressamente dela.',
    referencia:
      'FRANÇA. Assembleia Nacional Constituinte. Declaração dos Direitos do Homem e do Cidadão, aprovada em 26 de agosto de 1789.',
    habilidadeBncc:
      'EM13CHS603 — Analisar a formação de diferentes países, povos e nações e suas experiências políticas e de cidadania.',
    competenciaEnem:
      'C5 · H24 — Relacionar cidadania e democracia na organização das sociedades',
    enunciado:
      'Aprovada nos primeiros meses da Revolução Francesa, a Declaração de 1789 constituiu um marco da teoria política moderna. Os artigos citados expressam diretamente a ruptura com o Antigo Regime ao instituir:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a igualdade jurídica entre os indivíduos e o deslocamento da fonte de soberania do monarca para a nação.',
        comentario:
          'Correta. Contra os privilégios de nascimento dos estamentos e o absolutismo de direito divino, os artigos estabelecem que a autoridade legítima emana da nação e que a lei não se funda em privilégios hereditários.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'a abolição imediata da propriedade privada e a coletivização das terras senhoriais na França.',
        comentario:
          'Incorreta. A mesma Declaração de 1789 (em seu Artigo 17) definiu a propriedade como direito "inviolável e sagrado", em sintonia com o ideário liberal da Constituinte.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'a extensão imediata do sufrágio universal às mulheres e a abolição da escravidão nas colônias francesas em 1789.',
        comentario:
          'Incorreta. Em 1789, as mulheres permaneceram excluídas dos direitos políticos (o que motivou a Declaração de Olympe de Gouges em 1791) e a escravidão colonial só foi abolida em 1794 pela Convenção (sendo restabelecida por Napoleão em 1802).',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'D',
        texto:
          'o fortalecimento das corporações de ofício medievais como órgãos legítimos de representação política.',
        comentario:
          'Incorreta. O Artigo 3º recusa autoridade autônoma a corporações, e a Revolução extinguiu as corporações de ofício (Lei Le Chapelier, 1791) ao afirmar a relação direta entre cidadão e Estado.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'A análise de conceitos políticos exige distinguir o princípio normativo proclamado (soberania nacional e igualdade jurídica contra o Antigo Regime) dos limites históricos da sua aplicação imediata (voto censitário em 1791, exclusão feminina e manutenção inicial da escravidão colonial).',
  },
  {
    id: 'q4',
    eixo: 'repertorio-redacao',
    origemTag: '3º ano EM / ENEM',
    tema: 'Patrimonialismo e Interpretação do Brasil',
    periodo: 'Pensamento Social Brasileiro, 1936',
    tipoTextoBase: 'Historiografia',
    textoBase:
      'A lhaneza no trato, a hospitalidade, a generosidade, virtudes tão gabadas por estrangeiros que nos visitam, representam, com efeito, um traço definido do caráter brasileiro, na medida, ao menos, em que permanece ativa e fecunda a influência ancestral dos padrões de convívio humano, informados no meio rural e patriarcal. Seria engano supor que essas virtudes possam significar "boas maneiras", civilidade.',
    referencia:
      'HOLANDA, Sérgio Buarque de. Raízes do Brasil [1ª ed., 1936]. São Paulo: Companhia das Letras, 1995 (cap. V — "O homem cordial").',
    comparacao: {
      titulo: 'Uso comum vs. uso rigoroso do repertório',
      textoA: {
        rotulo: 'Senso comum (equívoco)',
        conteudo:
          'Confundir "homem cordial" com povo educado, polido ou naturalmente pacífico.',
      },
      textoB: {
        rotulo: 'Conceito em Raízes do Brasil',
        conteudo:
          'Ação guiada por vínculos afetivos ("do coração") que borram a separação impessoal entre público e privado.',
      },
    },
    habilidadeBncc:
      'EM13CHS102 — Analisar circunstâncias históricas de matrizes conceituais, avaliando criticamente seu significado histórico.',
    competenciaEnem:
      'C1 · H3 — Associar as manifestações culturais do presente aos seus processos históricos',
    enunciado:
      'Muito mobilizado em provas de Ciências Humanas e em redações do ENEM, o conceito de "homem cordial", de Sérgio Buarque de Holanda, costuma ser distorcido quando lido pelo senso comum. A partir do excerto, o emprego rigoroso desse repertório em uma análise sobre o Brasil contemporâneo deve associá-lo à:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'consolidação de uma cultura cívica impessoal que separou rigorosamente Estado e interesses privados desde o período colonial.',
        comentario:
          'Incorreta. A tese de Raízes do Brasil aponta o oposto: a persistência histórica de dificuldades para separar a esfera pública dos vínculos privados e familiares.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'comprovação histórica de que a sociedade brasileira é naturalmente pacífica e isenta de conflitos sociais.',
        comentario:
          'Incorreta. Na obra, "cordial" deriva do latim cor (coração) e indica ação guiada pela emoção — tanto no afeto quanto na hostilidade —, não equivalendo a pacifismo.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'C',
        texto:
          'superioridade das etiquetas urbanas europeias sobre os costumes rurais na formação do Estado moderno.',
        comentario:
          'Incorreta. O historiador não hierarquiza etiquetas sociais; ele analisa como a herança patriarcal rural interfere na impessoalidade exigida pelas instituições públicas.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'prevalência de vínculos afetivos e pessoais sobre normas impessoais, tensionando a fronteira entre o público e o privado.',
        comentario:
          'Correta. A cordialidade buarquiana descreve o predomínio das relações pessoais e afetivas ("do coração") sobre a impessoalidade burocrática, explicando práticas personalistas e patrimonialistas — uso preciso e produtivo como repertório no ENEM.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'Para funcionar como repertório sociocultural legítimo na prova e na redação, um conceito clássico precisa manter seu sentido teórico original. "Homem cordial" não significa "brasileiro educado", mas o peso do personalismo sobre a esfera pública.',
  },
  {
    id: 'q5',
    eixo: 'leitura-fonte',
    origemTag: '3º ano EM / ENEM',
    tema: 'Ditadura Militar e Estado de Exceção',
    periodo: 'Brasil, 1968',
    tipoTextoBase: 'Fonte primária',
    linhaDoTempo: [
      {
        marco: '1964 — Golpe Civil-Militar',
        descricao:
          'Deposição de João Goulart e edição dos primeiros Atos Institucionais.',
      },
      {
        marco: '13 de dezembro de 1968 — AI-5',
        descricao:
          'Fechamento do Congresso, cassações sem revisão judicial e suspensão do habeas corpus.',
      },
      {
        marco: '1978–1988 — Abertura e Redemocratização',
        descricao:
          'Revogação do AI-5 (1978) e promulgação da Constituição de 1988.',
      },
    ],
    textoBase:
      'Art. 2º — O Presidente da República poderá decretar o recesso do Congresso Nacional, das Assembléias Legislativas e das Câmaras de Vereadores, por Ato Complementar, em estado de sítio ou fora dele, só voltando os mesmos a funcionar quando convocados pelo Presidente da República. [...] Art. 10 — Fica suspensa a garantia de habeas corpus, nos casos de crimes políticos, contra a segurança nacional, a ordem econômica e social e a economia popular.',
    referencia:
      'BRASIL. Ato Institucional nº 5 (AI-5), de 13 de dezembro de 1968. Presidência da República — Legislação Histórica.',
    habilidadeBncc:
      'EM13CHS603 — Analisar experiências políticas e de exercício da cidadania (Estado, poder e regimes de governo).',
    competenciaEnem:
      'C3 · H12 — Analisar o papel da justiça como instituição na organização das sociedades',
    enunciado:
      'Redigido em linguagem jurídica formal durante o governo de Artur da Costa e Silva, o Ato Institucional nº 5 redefiniu o funcionamento do Estado brasileiro a partir de dezembro de 1968. A análise do documento evidencia que sua função política central consistiu em:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'restaurar a autonomia dos estados e municípios frente às decisões centralizadas do Executivo federal.',
        comentario:
          'Incorreta. O Art. 2º autorizou o Presidente da República a fechar unilateralmente Assembleias Legislativas estaduais e Câmaras municipais, aprofundando a centralização política.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'B',
        texto:
          'ampliar o controle do Poder Judiciário sobre prisões políticas efetuadas pelos órgãos de repressão.',
        comentario:
          'Incorreta. Ao suspender o habeas corpus nos casos políticos e de segurança nacional (Art. 10), o AI-5 retirou do Judiciário o principal mecanismo legal contra prisões arbitrárias.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'C',
        texto:
          'concentrar poderes excepcionais no Executivo e neutralizar freios legislativos e garantias judiciais individuais.',
        comentario:
          'Correta. O documento mostra como o regime utilizou decretos formais de exceção para fechar o Legislativo por tempo indeterminado e suspender o habeas corpus, desmontando a separação de poderes.',
        padraoErro: null,
      },
      {
        letra: 'D',
        texto:
          'instituir o pluripartidarismo e preparar a transição imediata para eleições presidenciais diretas.',
        comentario:
          'Incorreta. Em 1968 vigorava o bipartidarismo (ARENA e MDB), e o AI-5 representou o auge do fechamento político da ditadura; sua revogação só ocorreu dez anos depois, em 1978.',
        padraoErro: 'Anacronismo',
      },
    ],
    gabarito: 'C',
    sinteseDidatica:
      'Em regimes autoritários, a existência de leis e artigos formais não equivale a Estado de direito. A leitura crítica do AI-5 revela como o Executivo utilizou instrumentos normativos de exceção para subordinar o Legislativo e neutralizar garantias judiciais.',
  },
  {
    id: 'q6',
    eixo: 'cronologia-processos',
    origemTag: '3º ano EM / ENEM',
    tema: 'Revolução Industrial e Disciplina do Tempo',
    periodo: 'Inglaterra, sécs. XVIII–XIX',
    tipoTextoBase: 'Historiografia + Iconografia',
    midia: {
      src: '/media/teares-industriais.jpg',
      alt: 'Gravura de 1835 mostrando teares mecânicos operados em fábrica têxtil inglesa.',
      legenda:
        'Apoio visual: ALLOM, Thomas. Tecelagem com teares mecânicos em Lancashire (1835). Domínio público.',
      descricaoAcessivel:
        'Gravura histórica de galpão industrial inglês do século XIX com fileiras de teares mecânicos.',
    },
    textoBase:
      'Aqueles que são contratados experienciam uma distinção entre o tempo do empregador e o seu "próprio" tempo. E o empregador deve usar o tempo de sua mão-de-obra e cuidar para que não seja desperdiçado; o que predomina não é a tarefa, mas o valor do tempo quando reduzido a dinheiro. O tempo é agora moeda: ninguém passa o tempo, e sim o gasta.',
    referencia:
      'THOMPSON, E. P. "Tempo, disciplina de trabalho e capitalismo industrial". In: Costumes em comum: estudos sobre a cultura popular tradicional. São Paulo: Companhia das Letras, 1998.',
    habilidadeBncc:
      'EM13CHS401 — Analisar relações entre sujeitos, grupos e classes sociais diante das transformações técnicas e formas de trabalho.',
    competenciaEnem:
      'C4 · H19 — Reconhecer as transformações técnicas e tecnológicas que determinam as várias formas de apropriação do espaço e/ou do tempo',
    enunciado:
      'Ao examinar a transição das sociedades pré-industriais para o capitalismo industrial na Inglaterra entre os séculos XVIII e XIX, o historiador E. P. Thompson destaca uma transformação que extrapolou a adoção de máquinas. Esse processo histórico caracteriza-se pela:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'substituição da organização do trabalho orientada por tarefas e ritmos naturais pela disciplina sincronizada do relógio fabril.',
        comentario:
          'Correta. A consolidação do assalariamento industrial separou rigidamente o tempo vendido ao empregador do tempo pessoal, convertendo o relógio em instrumento de controle cotidiano e medida monetária.',
        padraoErro: null,
      },
      {
        letra: 'B',
        texto:
          'redução imediata das jornadas de trabalho graças à mecanização dos teares no século XVIII.',
        comentario:
          'Incorreta. A mecanização inicial não encurtou as jornadas; submeteu homens, mulheres e crianças a expedientes de 12 a 16 horas diárias, cuja limitação resultou de longas lutas operárias no século XIX.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'adesão espontânea e imediata dos artesãos ingleses às regras das fábricas, sem conflitos culturais.',
        comentario:
          'Incorreta. Thompson demonstra que a imposição da disciplina do relógio gerou intensa resistência cultural, embates sobre costumes tradicionais e conflitos sociais prolongados.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
      {
        letra: 'D',
        texto:
          'manutenção do ritmo sazonal agrícola como critério dominante de pagamento nas indústrias têxteis urbanas.',
        comentario:
          'Incorreta. O trecho evidencia justamente o rompimento com a orientação por tarefas e ciclos naturais, substituídos pelo tempo abstrato e mensurável do relógio.',
        padraoErro: 'Leitura parcial da fonte',
      },
    ],
    gabarito: 'A',
    sinteseDidatica:
      'Processos históricos de longa duração como a Revolução Industrial não transformam apenas ferramentas e produtividade: eles reorganizam a percepção social do tempo, os hábitos cotidianos e as relações de poder no trabalho.',
  },
  {
    id: 'q7',
    eixo: 'conceitos-politicos',
    origemTag: '3º ano EM / ENEM',
    tema: 'Primeira República e Cidadania Restrita',
    periodo: 'Brasil, 1891',
    tipoTextoBase: 'Fonte primária',
    tabela: {
      titulo: 'Barreiras ao alistamento eleitoral no Brasil (1891–1985)',
      colunas: ['Norma', 'Alcance e restrições principais'],
      linhas: [
        [
          'Constituição de 1891 (Art. 70)',
          'Suprime o voto censitário, mas proíbe voto de analfabetos, mendigos, praças de pré e religiosos sob obediência; mulheres seguem excluídas',
        ],
        [
          'Emenda Constitucional nº 25 (1985)',
          'Estende finalmente o alistamento eleitoral facultativo aos cidadãos analfabetos',
        ],
      ],
      fonte: 'Portal da Legislação (Planalto) / TSE.',
    },
    textoBase:
      'Art 70 – São eleitores os cidadãos maiores de 21 anos que se alistarem na forma da lei. § 1º – Não podem alistar-se eleitores para as eleições federais ou para as dos Estados: 1º) os mendigos; 2º) os analfabetos; 3º) as praças de pré, excetuados os alunos das escolas militares de ensino superior; 4º) os religiosos de ordens monásticas [...] sujeitas a voto de obediência [...].',
    referencia:
      'BRASIL. Constituição da República dos Estados Unidos do Brasil, promulgada em 24 de fevereiro de 1891. Portal da Legislação (Planalto).',
    habilidadeBncc:
      'EM13CHS603 — Analisar a formação de diferentes países e suas experiências políticas e de exercício da cidadania.',
    competenciaEnem:
      'C5 · H24 — Relacionar cidadania e democracia na organização das sociedades',
    enunciado:
      'Embora a Constituição de 1891 tenha eliminado a exigência de renda mínima (voto censitário) da Carta imperial de 1824, o Artigo 70 evidencia os limites da cidadania política na Primeira República. Considerando o perfil social do Brasil no fim do século XIX, esse dispositivo produziu:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'a universalização imediata do direito ao voto para homens e mulheres adultos em todo o território nacional.',
        comentario:
          'Incorreta. A norma excluiu parcelas majoritárias da população (como analfabetos e mendigos), e as mulheres permaneceram alijadas do alistamento eleitoral até o Código Eleitoral de 1932.',
        padraoErro: 'Anacronismo',
      },
      {
        letra: 'B',
        texto:
          'a ampliação decisiva da participação eleitoral dos ex-escravizados logo após a Abolição de 1888.',
        comentario:
          'Incorreta. Como a imensa maioria da população negra recém-liberta não tivera acesso à escola formal, o veto aos analfabetos impediu na prática sua inclusão eleitoral.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'C',
        texto:
          'a subordinação legal do processo eleitoral às ordens religiosas católicas nos municípios do interior.',
        comentario:
          'Incorreta. A Constituição de 1891 instituiu a laicidade do Estado e vedou explicitamente o alistamento de religiosos sujeitos a voto de obediência.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'um corpo eleitoral altamente restrito, favorecendo o controle oligárquico e práticas clientelistas como o coronelismo.',
        comentario:
          'Correta. Em um país com altíssima taxa de analfabetismo no fim do século XIX, a proibição do voto aos analfabetos manteve o eleitorado reduzido a uma pequena minoria, facilitando o controle local do voto (então aberto) pelas oligarquias.',
        padraoErro: null,
      },
    ],
    gabarito: 'D',
    sinteseDidatica:
      'A abolição do critério de renda não bastou para democratizar a República. A exigência de alfabetização — mantida até a Emenda Constitucional nº 25, de 15 de maio de 1985 — funcionou como filtro social excludente na cidadania brasileira.',
  },
  {
    id: 'q8',
    eixo: 'repertorio-redacao',
    origemTag: '3º ano EM / ENEM',
    tema: 'Constituição de 1988 e Direitos Originários',
    periodo: 'Brasil Contemporâneo, 1988',
    tipoTextoBase: 'Fonte primária + Iconografia',
    midia: {
      src: '/media/constituicao-1988.jpg',
      alt: 'Ulysses Guimarães ergue o texto da Constituição Federal de 1988 no plenário da Assembleia Nacional Constituinte.',
      legenda:
        'Apoio visual: Promulgação da Constituição de 1988. Foto: Agência Brasil (CC BY 3.0 BR).',
      descricaoAcessivel:
        'Fotografia histórica do deputado Ulysses Guimarães segurando ao alto a Constituição de 1988 recém-promulgada no Congresso Nacional.',
    },
    textoBase:
      'Art. 231. São reconhecidos aos índios sua organização social, costumes, línguas, crenças e tradições, e os direitos originários sobre as terras que tradicionalmente ocupam, competindo à União demarcá-las, proteger e fazer respeitar todos os seus bens.',
    referencia:
      'BRASIL. Constituição da República Federativa do Brasil de 1988 (promulgada em 5 de outubro de 1988). Título VIII, Capítulo VIII, Art. 231. Portal da Legislação (Planalto).',
    habilidadeBncc:
      'EM13CHS601 — Analisar demandas e protagonismos políticos, sociais e culturais dos povos indígenas e afrodescendentes no Brasil contemporâneo.',
    competenciaEnem:
      'C5 · H22 — Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas',
    enunciado:
      'Conquistado após intensa mobilização do movimento indígena na Assembleia Nacional Constituinte (1987–1988), o Artigo 231 é frequentemente mobilizado como repertório em provas e redações do ENEM. Sua inovação histórica e jurídica reside em romper com a política indigenista tutelar anterior ao:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'condicionar a demarcação territorial à assimilação cultural dos povos indígenas à sociedade nacional.',
        comentario:
          'Incorreta. A perspectiva assimilacionista caracterizava a política anterior; o Art. 231 assegura exatamente o direito permanente à diversidade cultural, linguística e organizacional.',
        padraoErro: 'Inversão de processo histórico',
      },
      {
        letra: 'B',
        texto:
          'reconhecer os direitos territoriais indígenas como anteriores ao próprio Estado e garantir a permanência de suas identidades culturais.',
        comentario:
          'Correta. O conceito de "direitos originários" reconhece que o vínculo dos povos indígenas com seus territórios precede a formação do Estado brasileiro, não sendo mera concessão governamental — distinção valiosa para repertórios rigorosos no ENEM.',
        padraoErro: null,
      },
      {
        letra: 'C',
        texto:
          'transferir aos governos municipais e a empresas privadas a responsabilidade legal pela demarcação das terras.',
        comentario:
          'Incorreta. O texto constitucional estabelece de modo expresso que compete à União demarcar, proteger e fazer respeitar todos os bens dessas terras.',
        padraoErro: 'Leitura parcial da fonte',
      },
      {
        letra: 'D',
        texto:
          'autorizar a venda privada de terras tradicionalmente ocupadas, desde que registrada em cartório local.',
        comentario:
          'Incorreta. Pelo § 4º do próprio Art. 231 da Constituição de 1988, as terras indígenas são inalienáveis e indisponíveis, e os direitos sobre elas são imprescritíveis.',
        padraoErro: 'Senso comum / distorção conceitual',
      },
    ],
    gabarito: 'B',
    sinteseDidatica:
      'Mobilizar a Constituição de 1988 como repertório exige precisão conceitual. Explicitar o significado de "direitos originários" e a ruptura com a política assimilacionista qualifica tanto a interpretação em Humanas quanto a argumentação na redação.',
  },
]
