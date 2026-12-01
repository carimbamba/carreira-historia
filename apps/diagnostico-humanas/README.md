# Diagnóstico de História e Ciências Humanas — Prof. Pedro Vinicius

**Aplicação publicada:** [https://diagnostico-humanas.netlify.app](https://diagnostico-humanas.netlify.app)

Aplicação web interativa de avaliação diagnóstica em História e Ciências Humanas (**BNCC 6º ano ao 3º ano EM + trilhas opcionais IF e UECE + Matriz ENEM**), construída em **React + Vite + CSS puro**, 100% client-side e responsiva a partir de `360px`.

## Principais Recursos
- **Seletor de série e público:** identifica se quem acessa é estudante ou responsável, cobrindo do **6º ano (EF II)** ao **3º ano / Pré-Vestibular (ENEM)**.
- **Trilhas opcionais integradas:**
  - **9º ano:** opção marcável para incluir questões no estilo dos **Institutos Federais (IFCE e Rede Federal)**.
  - **1º, 2º e 3º ano EM:** opção marcável para incluir questões no padrão **UECE** (incluindo História do Ceará).
- **Questões multimodais:** pinturas e fotografias históricas em domínio público/CC BY (`public/media/`), linhas do tempo, tabelas, comparação de narrativas e fontes primárias oficiais, diferenciando `Fonte primária`, `Historiografia` e `Síntese didática`.
- **Acessibilidade neurodivergente (TDAH, Dislexia e TEA):** perfil rápido de 1 clique, escala de texto, tipografia de alta legibilidade, papel creme anti-ofuscamento, Modo Foco no comando, régua de leitura, redução de animações, leitura em voz alta (Web Speech API), botão **Riscar** para eliminar distratores e descrição textual em todas as imagens.
- **UX, SEO e Exportação:** modo escuro/claro, botão voltar ao topo, detecção de padrões de erro, impressão/PDF A4, JSON-LD (`EducationalApplication`), Open Graph, `robots.txt` e `sitemap.xml`.

## Capturas de Tela
As capturas oficiais estão em [`../../docs/screenshots/`](../../docs/screenshots/) e exibidas no [README principal do repositório](../../README.md).

## Comandos Locais

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deploy Contínuo (Netlify + GitHub)
- **Base directory:** `apps/diagnostico-humanas`
- **Build command:** `npm run build`
- **Publish directory:** `apps/diagnostico-humanas/dist`
