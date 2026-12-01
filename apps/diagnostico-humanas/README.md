# Diagnóstico de Ciências Humanas (ENEM) — Prof. Pedro Vinicius

**Aplicação publicada:** https://diagnostico-humanas.netlify.app

Aplicação web interativa para diagnóstico formativo em História e Ciências Humanas no padrão ENEM, construída em React + Vite + CSS puro, sem backend obrigatório.

## Propósito duplo
1. **Portfólio profissional:** demonstrar domínio pedagógico (avaliação por competências, fontes históricas verificáveis, educação inclusiva) aliado ao desenvolvimento front-end responsivo.
2. **Captação de alunos:** entregar valor imediato em ~5 minutos e encaminhar o estudante ou responsável para uma devolutiva gratuita de 15 minutos no WhatsApp `(85) 99158-1057`.

## Matriz pedagógica e recursos
- **8 questões autorais (2 por eixo):**
  - `leitura-fonte`: Leitura e Crítica de Fontes
  - `cronologia-processos`: Cronologia e Processos Históricos
  - `conceitos-politicos`: Conceitos Políticos e Cidadania
  - `repertorio-redacao`: Repertório Sociocultural e Redação
- **Rigor epistemológico:** distinção explícita entre `Fonte primária`, `Historiografia` e `Síntese didática`, com referências verificáveis e códigos da Matriz de Referência do ENEM.
- **Diagnóstico de padrão de erro:** identifica recorrência de *Anacronismo*, *Leitura parcial da fonte*, *Inversão de processo histórico* e *Senso comum / distorção conceitual*.
- **Modo Leitura Inclusiva:** ajuste de fonte, entrelinha e destaque do comando da questão inspirado no acompanhamento de estudantes neurodivergentes.
- **Exportação em PDF A4:** folha `@media print` dedicada no painel de resultado para impressão ou salvamento em PDF.

## Comandos locais

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Publicação rápida (hospedagem gratuita)
- **Netlify Drop (30 segundos):** execute `npm run build` nesta pasta e arraste o diretório `dist/` gerado em `https://app.netlify.com/drop`.
- **Vercel / Netlify via Git:** importe o repositório definindo `apps/diagnostico-humanas` como *Root Directory* (as configurações em `vercel.json` e `netlify.toml` já estão prontas).
