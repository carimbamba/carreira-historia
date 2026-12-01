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

- `[PUBLICADO]` **MVP+ `apps/diagnostico-humanas` (`https://diagnostico-humanas.netlify.app`):** aplicativo web responsivo (360px+) com 8 questões autorais ENEM, detecção de padrões de erro, Modo Leitura Inclusiva, impressão A4, metadados Open Graph e dados reais do **Prof. Pedro Vinicius** (`(85) 99158-1057`), aprovado pelo `auditor-produto` em `2026-12-01`.
- `[PRÓXIMO]` **1º Estudo de Caso de Curadoria Digital:** exposição web autoral *Estação Parangaba · 404 Anos* (acervo real, 150+ visitantes em 1 dia) ou *Ceará em Epidemia: Rodolfo Teófilo* (bilíngue PT/EN, APEBNL).
- `[PRÓXIMO]` **Ativar Bloco B (Semana 01):** rodar o fluxo de marketing semanal em `entregas/conteudo/pauta-semana.md` apontando para `https://diagnostico-humanas.netlify.app`.
- `[SOB DEMANDA]` **Candidaturas, Aulas-Teste A4 e Planos de Alunos:**
  - Vagas/editais → `estrategista-vagas-propostas` (`entregas/vagas/` ou `entregas/curadoria/`)
  - Aulas-teste A4 e planos de 4 semanas → `gerador-pdf-didatico` (`entregas/aulas-teste/` ou `entregas/alunos/`)

---

## Quadro de Tarefas Ativas

| ID | Entrega | Cargo Produtor | Arquivo / Pasta de Saída | Status Produção | Parecer `auditor-produto` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A-01 | App Diagnóstico de Humanas (Publicado em https://diagnostico-humanas.netlify.app) | `app-diagnostico-humanas` | `apps/diagnostico-humanas/` | Publicado | `APROVADO` (`2026-12-01`) |
| A-02 | *(Próxima tarefa sob demanda)* | — | — | Pendente | — |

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
