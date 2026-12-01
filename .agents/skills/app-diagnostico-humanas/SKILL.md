---
name: app-diagnostico-humanas
description: Especificação técnica e pedagógica para desenvolver e manter o aplicativo web interativo de Diagnóstico de História e Ciências Humanas (BNCC 6º ao 3º EM, IFs, UECE e ENEM) em React + Vite dentro de apps/diagnostico-humanas.
---

# App Interativo: Diagnóstico de Ciências Humanas

## Propósito duplo
1. **Portfólio:** demonstrar domínio de desenvolvimento front-end, acessibilidade neurodivergente e avaliação educacional alinhada à BNCC e matrizes de exames (IFs, UECE e ENEM).
2. **Captação de alunos e famílias:** entregar diagnóstico imediato por série escolar em ~5 minutos e direcionar estudante ou responsável para uma devolutiva gratuita de 15 minutos no WhatsApp (`(85) 99158-1057`).

## Arquitetura funcional (v2)
- **Dados modulares (`src/data/`):**
  - `series.js`: 7 séries do 6º ano (EF II) ao 3º ano (EM/ENEM), habilitando trilha opcional de **Institutos Federais (IFCE e Rede Federal)** no 9º ano e trilha opcional **UECE** do 1º ao 3º EM.
  - `questoes/`: módulos por série + `trilhaIF.js` + `trilhaUece.js` com estímulos multimodais (`midia` em `public/media/`, `textoBase`, `linhaDoTempo`, `tabela`, `comparacao`), códigos BNCC oficiais, explicação por alternativa, `padraoErro` e `sinteseDidatica`.
- **Acessibilidade e UX:** modo escuro, botão voltar ao topo, painel neurodivergente (perfil 1-clique TDAH/Dislexia/TEA, escala de fonte, papel creme anti-ofuscamento, Modo Foco no comando, régua de leitura, reduzir animações, leitura em voz alta Web Speech API e riscar distratores).
- **Fluxo em 3 telas:** Landing (seletor de responsável/estudante, série e trilhas IF/UECE) → Quiz multimodal acessível → Painel de Resultado (barras por eixo, padrões de erro, impressão/PDF A4, CTA WhatsApp e revisão comentada).

## Restrições técnicas
- React + Vite + CSS puro modular (zero dependências externas de UI).
- Cálculo 100% client-side com SEO técnico (`index.html`, `robots.txt`, `sitemap.xml`, Schema.org).
