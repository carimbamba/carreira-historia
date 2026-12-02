# Plano Único Ativo — Bloco A (Produto, Vagas, Propostas e Vendas)

- **Titular:** Prof. Pedro Vinicius · Fortaleza – CE
- **WhatsApp oficial (CTA):** `(85) 99158-1057` (`https://wa.me/5585991581057`)
- **Perfil de referência:** `docs/perfil-profissional.md`

---

## Princípios de Operação
1. **Um cargo por agente:** `app-diagnostico-humanas`, `gerador-pdf-didatico`, `estrategista-vagas-propostas` ou `auditor-produto`.
2. **Paralelismo somente sem dependência:** só executam juntos itens em arquivos distintos e sem relação de entrada/saída.
3. **Quem faz não confere:** nenhuma entrega é considerada pronta sem parecer `APROVADO` do `auditor-produto` (que nunca edita o artefato auditado).
4. **Trava comercial ética:** zero promessa de preço, prazo fechado ou garantia de nota/aprovação.

---

## Fila de Prioridades Ativas

- `[APROVADO · PRONTO PARA DEPLOY]` **v2 Multi-Série & Acessibilidade `apps/diagnostico-humanas`:** UX/UI com modo escuro e botão voltar ao topo, SEO técnico, painel de acessibilidade neurodivergente (1-clique TDAH/Dislexia/TEA, régua de leitura, Web Speech API, riscar distratores), questões multimodais com imagens verificadas em `public/media/` e trilhas BNCC do 6º ano ao 3º EM + IF (9º ano) + UECE (1º–3º EM). Aprovado pelo `auditor-produto` em `2026-12-01` após correções do ciclo 1.
- `[PUBLICADO]` **MVP+ `apps/diagnostico-humanas` (`https://diagnostico-humanas.netlify.app`):** versão anterior aprovada pelo `auditor-produto` em `2026-12-01` (pronta para atualização via Git CD após aprovação da v2).
- `[PRÓXIMO]` **1º Estudo de Caso de Curadoria Digital:** exposição web autoral *Estação Parangaba · 404 Anos* (acervo real, 150+ visitantes em 1 dia) ou *Ceará em Epidemia: Rodolfo Teófilo* (bilíngue PT/EN, APEBNL).
- `[PRÓXIMO]` **Ativar Bloco B (Semana 01):** rodar o fluxo de marketing semanal em `entregas/conteudo/pauta-semana.md` apontando para `https://diagnostico-humanas.netlify.app`.
- `[SOB DEMANDA]` **Candidaturas, Aulas-Teste A4 e Planos de Alunos:**
  - Vagas/editais → `estrategista-vagas-propostas` (`entregas/vagas/` ou `entregas/curadoria/`)
  - Aulas-teste A4 e planos de 4 semanas → `gerador-pdf-didatico` (`entregas/aulas-teste/` ou `entregas/alunos/`)

---

## Quadro de Tarefas Ativas

| ID | Entrega | Cargo Produtor | Arquivo / Pasta de Saída | Status Produção | Parecer `auditor-produto` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A-01 | App Diagnóstico de Humanas (MVP+ publicado em https://diagnostico-humanas.netlify.app) | `app-diagnostico-humanas` | `apps/diagnostico-humanas/` | Publicado | `APROVADO` (`2026-12-01`) |
| A-02 | App Diagnóstico v2 (BNCC 6º–3º EM, IF, UECE, Imagens/Multimodal, Acessibilidade Neurodivergente, Modo Escuro & SEO) | `app-diagnostico-humanas` | `apps/diagnostico-humanas/` | Pronto para deploy | `APROVADO` (`2026-12-01` — reauditoria pós-ciclo 1) |
| A-03 | App Diagnóstico v2.1 (Notificação Ética Pós-Diagnóstico + Caderno de Revisão Imprimível A4 com Mapa Mental SVG, Linha do Tempo BNCC, Resumos Priorizados, Metacognição a Lápis, Roteiro 3 Passos e Tabela BNCC) | `app-diagnostico-humanas` | `apps/diagnostico-humanas/` | Pronto para deploy | `APROVADO` (`2026-12-01`) |

---

## Log de Parecer — `auditor-produto` (Quem Faz Não Confere)

> **Instrução para o auditor:** ao concluir a revisão de qualquer item da tabela acima, registre um bloco abaixo sem editar diretamente os arquivos do produtor. Máximo 1 ciclo automático de devolução antes de escalar ao Pedro Vinicius.

### Template de Parecer
- **Item auditado:** `A-XX`
- **Data:** `AAAA-MM-DD`
- **PARECER FINAL:** `APROVADO` | `REPROVADO`
- **Checklist das 6 travas:**
  1. Técnico / Layout (lint, build, 360px+ ou A4 `@page` / `break-inside`): `[ ] Passou` | `[ ] Falhou`
  2. Rigor histórico (cronologia, Fonte primária vs. Historiografia vs. Síntese, códigos reais): `[ ] Passou` | `[ ] Falhou`
  3. Fidelidade curricular (`docs/perfil-profissional.md`): `[ ] Passou` | `[ ] Falhou`
  4. Trava comercial ética (zero preço/prazo/garantia de nota): `[ ] Passou` | `[ ] Falhou`
  5. Conversão real (CTA válido para `https://wa.me/5585991581057` ou URL ativa): `[ ] Passou` | `[ ] Falhou`
  6. Acabamento (texto completo, zero placeholder, zero clichê de IA): `[ ] Passou` | `[ ] Falhou`
- **Devoluções (se `REPROVADO`):** listar arquivo, falha objetiva e cargo responsável pela correção.

### Parecer `A-01` — `apps/diagnostico-humanas/`
- **Item auditado:** `A-01`
- **Data:** `2026-12-01`
- **PARECER FINAL:** `APROVADO`
- **Comandos executados (em `apps/diagnostico-humanas`):**
  - `npm run lint` (`oxlint`): saída código `0` — `Found 0 warnings and 0 errors. Finished in 8ms on 13 files with 104 rules`.
  - `npm run build` (`vite build`): saída código `0` — `30 modules transformed`, gerou `dist/index.html` (`1.50 kB`), `dist/assets/index-BbxRpapA.css` (`23.53 kB`) e `dist/assets/index-Bgbq3xYu.js` (`275.25 kB`).
- **Checklist das 6 travas:**
  1. Técnico / Layout (lint, build, 360px+ ou A4 `@page` / `break-inside`): `[x] Passou` — `oxlint` e `vite build` aprovados sem erros/avisos; `vercel.json` e `netlify.toml` configurados para SPA; CSS com `overflow-x: hidden`, `min-width: 0`, `flex-wrap: wrap`, `overflow-wrap: break-word` e `minmax(0, 1fr)` garantindo ausência de overflow em 360px+; `result.css` inclui `@media print` com `@page { size: A4; margin: 15mm; }`, `break-inside: avoid` e `print-color-adjust: exact`.
  2. Rigor histórico (cronologia, Fonte primária vs. Historiografia vs. Síntese, códigos reais): `[x] Passou` — 8 questões autorais (`q1`–`q8`) com distinção explícita entre `Fonte primária` (Caminha 1500, Lei de Terras 1850, Declaração de 1789, AI-5 1968, Constituição de 1891, Constituição de 1988), `Historiografia` (Sérgio Buarque de Holanda 1936, E. P. Thompson) e `Síntese didática`; códigos reais da Matriz ENEM (`C1·H1`, `C1·H3`, `C3·H12`, `C4·H18`, `C4·H19`, `C5·H22`, `C5·H24`); padrões de erro consistentes entre `questoes.js` e `diagnosticEngine.js`.
  3. Fidelidade curricular (`docs/perfil-profissional.md`): `[x] Passou` — `src/config/professor.js` confere integralmente com `docs/perfil-profissional.md` (UECE, pós em História do Brasil e História da Arte, FullStack IEL-Ceará, finalista ONHB, apresentação APEBNL Países Baixos, atuação ENEM/UECE/IFCE/Ensino Médio/Fundamental II/Educação Inclusiva).
  4. Trava comercial ética (zero preço/prazo/garantia de nota): `[x] Passou` — zero promessa de preço, prazo fechado ou garantia de nota/aprovação; oferta explícita de diagnóstico sem custo e devolutiva gratuita de 15 minutos.
  5. Conversão real (CTA válido para `https://wa.me/5585991581057` ou URL ativa): `[x] Passou` — `whatsappBuilder.js` gera `https://wa.me/5585991581057?text=...` a partir de `professorConfig.whatsappNumero` (`5585991581057`), com exibição de `(85) 99158-1057` no painel e rodapé, além de cópia do resumo e impressão PDF.
  6. Acabamento (texto completo, zero placeholder, zero clichê de IA): `[x] Passou` — textos completos em português, metadados Open Graph configurados em `index.html`, zero `[Seu Nome]`, `99999`, `Lorem ipsum`, `TBD` ou clichês.
- **Devoluções (se `REPROVADO`):** Nenhuma. Item liberado para publicação (`[PRÓXIMO]`).

### Parecer `A-02` — `apps/diagnostico-humanas/` (v2 Multi-Série & Acessibilidade — Reauditoria pós-ciclo 1)
- **Item auditado:** `A-02`
- **Data:** `2026-12-01`
- **PARECER FINAL:** `APROVADO`
- **Histórico:** `REPROVADO` em ciclo 1 (`2026-12-01`) por rotulagem de `tipoTextoBase` em `medio2.js` (`em2-q1`, `em2-q2`) e erro de digitação em `trilhaIF.js` (`if-q2`); todos os pontos corrigidos pelo produtor e validados nesta reauditoria.
- **Comandos e checagens executados após as edições (em `apps/diagnostico-humanas`):**
  - `npm run lint` (`oxlint`): código `0` — `Found 0 warnings and 0 errors. Finished in 14ms on 28 files with 104 rules using 6 threads`.
  - `npm run build` (`vite build`): código `0` — `47 modules transformed`, gerou `dist/index.html` (`3.07 kB`), `dist/assets/index-CepH2cRx.css` (`37.92 kB`) e `dist/assets/index-DqiuW2kv.js` (`435.19 kB`).
  - Validação programática das 11 combinações de trilhas (`6-ano`, `7-ano`, `8-ano`, `9-ano`, `9-ano + IF`, `1-em`, `1-em + UECE`, `2-em`, `2-em + UECE`, `3-em`, `3-em + UECE`), imagens em `public/media/` (`13` arquivos `> 3 KB`, `24` referências) e códigos BNCC oficiais: `Validation issues: 0`.
- **Checklist das 6 travas:**
  1. Técnico / Layout (lint, build, 360px+ ou A4 `@page` / `break-inside`): `[x] Passou` — `oxlint` e `vite build` zerados; CSS responsivo (`360px+`, `overflow-x: hidden`, `min-width: 0`, `flex-wrap: wrap`, `overflow-wrap: break-word`, `.stimulus-table-scroll` com `overflow-x: auto`); `result.css` com `@media print` (`@page { size: A4; margin: 15mm; }`, `break-inside: avoid`, `print-color-adjust: exact`); SEO técnico em `index.html`, `public/robots.txt`, `public/sitemap.xml` e `netlify.toml`; modo escuro, `BackToTop`, `ReadingRuler`, `AccessibilityPanel` (1-clique neurodivergente), Web Speech API e riscar distratores implementados.
  2. Rigor histórico (cronologia, Fonte primária vs. Historiografia vs. Síntese, códigos reais): `[x] Passou` — `medio2.js` corrigido (`em2-q1`: `'Fonte primária + Iconografia'`, `em2-q2`: `'Historiografia + Iconografia'`, `em2-q6`: `'Fonte primária + Cronologia'` com referência da Lei nº 601/1850) e `fundamental8.js` (`f8-q6`: `'Fonte primária + Cronologia'` com referência da Lei nº 601/1850), renderizada em `QuestionStimulus.jsx`; todas as `64` questões têm cronologia validada, distinção explícita entre `Fonte primária`, `Historiografia` e `Síntese didática` e códigos BNCC oficiais (`EF06HI*`–`EF09HI*`, `EM13CHS*`).
  3. Fidelidade curricular (`docs/perfil-profissional.md`): `[x] Passou` — `src/config/professor.js` confere integralmente com `docs/perfil-profissional.md`.
  4. Trava comercial ética (zero preço/prazo/garantia de nota): `[x] Passou` — zero promessa de preço, prazo fechado ou garantia de nota/aprovação.
  5. Conversão real (CTA válido para `https://wa.me/5585991581057` ou URL ativa): `[x] Passou` — `whatsappBuilder.js`, `ResultDashboard.jsx` e `App.jsx` apontam para `https://wa.me/5585991581057?text=...` com exibição de `(85) 99158-1057`.
  6. Acabamento (texto completo, zero placeholder, zero clichê de IA): `[x] Passou` — corrigido `'asseguru'` → `'assegurou'` em `src/data/questoes/trilhaIF.js:124`; zero placeholders (`[Seu Nome]`, `99999`, `Lorem ipsum`, `TBD`) ou clichês.
- **Devoluções (se `REPROVADO`):** Nenhuma. Item liberado para deploy/publicação em `https://diagnostico-humanas.netlify.app`.

### Parecer `A-03` — `apps/diagnostico-humanas/` (v2.1 Notificação Ética + Caderno de Revisão Imprimível A4)
- **Item auditado:** `A-03`
- **Data:** `2026-12-01`
- **PARECER FINAL:** `APROVADO`
- **Comandos e checagens executados (em `apps/diagnostico-humanas`):**
  - `npm run lint` (`oxlint`): código `0` — `Found 0 warnings and 0 errors. Finished in 16ms on 32 files with 104 rules using 6 threads`.
  - `npm run build` (`vite build`): código `0` — `53 modules transformed`, gerou `dist/index.html` (`3.07 kB`), `dist/assets/index-6p2UGoYD.css` (`49.58 kB`) e `dist/assets/index-BNsrfZJw.js` (`461.33 kB`).
  - Validação programática em Node de `src/utils/studyDossier.js` e `src/utils/whatsappBuilder.js` nas 11 trilhas (`6-ano`, `7-ano`, `8-ano`, `9-ano`, `9-ano + IF`, `1-em`, `1-em + UECE`, `2-em`, `2-em + UECE`, `3-em`, `3-em + UECE`), cobrindo 64 questões únicas: `Total sortKey === 9999 fallback count: 0`; 4 ramos com 2 folhas cada em `buildMindMapData`; 3 passos em `buildThreeStepStudyPlan` (parcial e 8/8); 2 desafios em `buildMetacognitivePrompts`; 8 habilidades BNCC/ENEM extraídas fielmente em `extractBnccSkillsSummary`; URL `https://wa.me/5585991581057?text=...` válida em todas as trilhas.
- **Checklist das 6 travas:**
  1. Técnico / Layout (lint, build, 360px+ e A4 `@page` / `break-inside`): `[x] Passou` — `oxlint` e `vite build` aprovados sem avisos/erros. Em 360px+, `.editorial-card` e `.app-shell` aplicam `min-width: 0`, `.mindmap-preview-scroll` usa `overflow-x: auto` com `.mindmap-svg` (`min-width: 600px` no mobile e `min-width: 0` em `>= 720px`), `.bonus-notification` posiciona-se em `bottom: 72px` no mobile (`< 640px`) acima de `.back-to-top` (`bottom: 16px`, `min-height: 44px`) e à esquerda (`left: 24px; max-width: 360px`) em `>= 640px` sem sobreposição; `.btn-inclusive.btn-inclusive--active` e seu `:hover` garantem contraste `#12151b` sobre `--color-accent` (`#7cb0e8`) no modo escuro. Em `print-dossier.css` (`@media print`), confirmados `@page { size: A4; margin: 13mm; }`, `.dossier-avoid-break` com `break-inside: avoid` / `page-break-inside: avoid`, fundo branco `#ffffff !important` e texto `#1c1b18 !important` com cores editoriais claras forçadas no SVG (mesmo se originado do modo escuro), e ocultamento de `.app-header`, `.app-footer`, `.back-to-top`, `.reading-ruler`, `.skip-link`, `.result-screen-only` e `.bonus-notification`.
  2. Rigor histórico e pedagógico: `[x] Passou` — ausência de timer regressivo enganoso em `BonusNotification.jsx` e `ResultDashboard.jsx` (exibição apenas de data estática `+48h` em `validUntilLabel`, respeito a `focusMode` e `reducedMotion` conforme WCAG/DUA); distinção explícita entre `Fonte primária`, `Fonte iconográfica`, `Historiografia` e `Síntese didática` nos cards prioritários e na lista de reforço de `PrintableStudyDossier.jsx`; ordenação cronológica coerente via `parsePeriodSortKey` nas 11 trilhas sem fallback `9999`; códigos BNCC/ENEM extraídos diretamente das questões resolvidas sem invenção.
  3. Fidelidade curricular (`docs/perfil-profissional.md`): `[x] Passou` — `LandingScreen.jsx`, `PrintableStudyDossier.jsx`, `ResultDashboard.jsx` e `App.jsx` consomem `professorConfig` (`Prof. Pedro Vinicius`, `(85) 99158-1057`, `5585991581057`, UECE, pós FACULESTE, IEL-Ceará FullStack, ONHB, APEBNL), aderente a `docs/perfil-profissional.md`.
  4. Trava comercial ética (zero preço/prazo/garantia de nota): `[x] Passou` — zero promessa de preço, zero prazo fechado de aula paga e zero garantia de nota/aprovação; menção exclusiva à devolutiva gratuita de 15 minutos sujeita à agenda semanal.
  5. Conversão real (CTA válido para `https://wa.me/5585991581057` ou URL ativa): `[x] Passou` — `whatsappBuilder.js`, `ResultDashboard.jsx`, `BonusNotification.jsx` e o rodapé de `PrintableStudyDossier.jsx` direcionam para `https://wa.me/5585991581057` (`(85) 99158-1057`) e `https://diagnostico-humanas.netlify.app` com código verificável `DIAG-*`.
  6. Acabamento editorial (texto completo, zero placeholder, zero clichê de IA): `[x] Passou` — textos completos e acessíveis em português, zero placeholders ou clichês.
- **Devoluções (se `REPROVADO`):** Nenhuma. Item `A-03` liberado para deploy em `https://diagnostico-humanas.netlify.app`.
