# Carreira & Produtos Educacionais em História — Prof. Pedro Vinicius

Repositório de portfólio técnico-pedagógico, avaliação educacional baseada em competências e curadoria histórica desenvolvido por **Pedro Vinicius** (Licenciado em História pela UECE, Pós-graduado em História do Brasil e História da Arte pela FACULESTE, Formado em Desenvolvimento FullStack pelo IEL-Ceará e graduando em ADS pela Unifametro — Fortaleza, CE).

> **Aplicação publicada:** **[https://diagnostico-humanas.netlify.app](https://diagnostico-humanas.netlify.app)**  
> **Contato profissional / devolutiva:** WhatsApp `(85) 99158-1057` (`https://wa.me/5585991581057`)

---

## Diagnóstico Interativo de História e Ciências Humanas

Ferramenta web responsiva (`360px+`), 100% client-side em **React + Vite + CSS puro** (zero dependências de UI externas), criada para mapear em ~5 minutos onde estudantes do **6º ano do Ensino Fundamental II ao 3º ano do Ensino Médio / ENEM** perdem pontos, oferecendo revisão comentada e encaminhamento direto para devolutiva pedagógica.

### Cobertura Curricular (BNCC, IFs, UECE e ENEM)

| Etapa / Trilha | Códigos & Matrizes | Recursos e Destaque |
| :--- | :--- | :--- |
| **6º ao 9º ano (Fundamental II)** | BNCC (`EF06HI`, `EF07HI`, `EF08HI`, `EF09HI`) | 8 questões por série com fontes materiais, iconográficas, linhas do tempo e tabelas |
| **9º ano + Institutos Federais (opcional)** | BNCC `EF08HI`/`EF09HI` + Padrão **IFCE e Rede Federal** | Seleção marcável para integrar questões no estilo das provas de IFs (incluindo História do Ceará e trabalho/cidadania) |
| **1º ao 3º ano (Ensino Médio / ENEM)** | BNCC (`EM13CHS`) + Matriz de Referência **ENEM** | 8 questões por série avaliando os 4 eixos: *Leitura de Fontes*, *Cronologia e Processos*, *Conceitos Políticos* e *Repertório e Redação* |
| **Ensino Médio + UECE (opcional)** | BNCC `EM13CHS` + Padrão **UECE** | Seleção marcável do 1º ao 3º EM com questões de História do Ceará (Abolição de 1884, Rodolfo Teófilo, 1824 e 1914) e historiografia crítica |

### Recursos de Acessibilidade Neurodivergente, UX e SEO

- **Painel de Acessibilidade Neurodivergente (1 clique + granular):** perfil rápido voltado a **TDAH, Dislexia e TEA** combinando escala de texto (*Normal / Grande / Extra*), tipografia de alta legibilidade sem itálico longo, papel creme anti-ofuscamento (`#FAF3E0`), **Modo Foco no comando** (*"O que a questão pede"*), **régua guia de leitura** e redução de animações (`prefers-reduced-motion`).
- **Apoio ativo durante a prova:** leitura em voz alta via **Web Speech API** (*"Ouvir questão"*), botão **"Riscar"** para eliminação visual de distratores sem marcar a alternativa e **descrição textual acessível** expansível em todas as imagens históricas.
- **UX e Impressão:** modo claro/escuro persistido, botão flutuante **Voltar ao topo**, barra de progresso acessível, skip link, **detecção automática de padrão de erro** (*Anacronismo*, *Leitura parcial da fonte*, *Inversão de processo histórico* e *Senso comum / distorção conceitual*) e folha `@media print` otimizada para **PDF A4**.
- **Rigor Histórico & SEO:** distinção explícita entre `Fonte primária`, `Historiografia` e `Síntese didática`; acervo visual em domínio público hospedado localmente; `index.html` com Open Graph, Twitter Card, URL canônica, JSON-LD (`EducationalApplication`), `robots.txt` e `sitemap.xml`.

---

## Capturas de Tela (App em Execução)

### 1. Tela Inicial, Seletor por Série (BNCC) e Trilha Opcional de IFs
![Tela inicial com seletor de estudante/responsável, séries do 6º ano ao ENEM e opção de Institutos Federais](docs/screenshots/01-landing-series.png)

### 2. Modo Escuro e Painel de Acessibilidade Neurodivergente
![Modo escuro ativo com painel de acessibilidade neurodivergente aberto](docs/screenshots/02-modo-escuro-acessibilidade.png)

### 3. Questão Multimodal (Imagem Histórica, Comparação e Riscar Distratores)
![Questão no padrão UECE com litografia histórica, comparação historiográfica e opção riscada](docs/screenshots/03-quiz-multimodal-uece.png)

### 4. Painel de Resultado (Barras por Eixo, Padrões de Erro e CTA WhatsApp)
![Painel de resultado com pontuação geral, ponto forte, gargalo prioritário e barras por eixo cognitivo](docs/screenshots/04-painel-resultado.png)

---

## Estrutura do Repositório

```text
carreira-historia/
├── apps/
│   └── diagnostico-humanas/     # Aplicação React + Vite (código, dados BNCC/IF/UECE/ENEM e public/media/)
├── docs/
│   ├── perfil-profissional.md   # Currículo completo, formação, experiência docente e patrimonial
│   └── screenshots/             # Capturas reais da interface para documentação
├── entregas/
│   ├── plano-ativo.md           # Quadro de entregas e auditorias independentes (Bloco A)
│   ├── conteudo/pauta-semana.md # Fluxo editorial em 4 ondas (Bloco B)
│   ├── curriculo/plano-mestre.md # Consultoria multiagente de currículo ATS (Bloco C)
│   ├── aulas-teste/             # Planos de aula e sequências didáticas A4
│   └── alunos/                  # Diagnósticos individuais (ignorado pelo Git)
└── .agents/
    ├── rules/rigor-e-codigo.md  # Checklist de código, rigor histórico e conversão
    └── skills/                  # Cargos modulares de produto, vagas, auditoria e conteúdo
```

---

## Como Rodar Localmente

```bash
cd apps/diagnostico-humanas
npm install
npm run dev
```

Validação de lint e build de produção:

```bash
npm run lint
npm run build
```

## Deploy Contínuo (Netlify + GitHub)

O arquivo [`apps/diagnostico-humanas/netlify.toml`](apps/diagnostico-humanas/netlify.toml) já define fallback SPA, cabeçalhos de segurança e cache para `/media/*`. Ao conectar este repositório na Netlify:

- **Base directory:** `apps/diagnostico-humanas`
- **Build command:** `npm run build`
- **Publish directory:** `apps/diagnostico-humanas/dist`
