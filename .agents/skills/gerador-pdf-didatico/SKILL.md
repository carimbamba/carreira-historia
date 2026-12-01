---
name: gerador-pdf-didatico
description: Gera diagnósticos de alunos particulares, planos de estudo de 4 semanas e planos de aula-teste em arquivo HTML autocontido com CSS otimizado para exportação em PDF A4. Use quando o usuário pedir material pronto para enviar a pais, alunos ou bancas de seleção.
---

# Gerador de Entregáveis Didáticos (HTML -> PDF A4)

## Fluxo obrigatório
1. Identifique o tipo de documento: `diagnostico-aluno` (salvar em `entregas/alunos/<nome-slug>.html`) ou `aula-teste` (salvar em `entregas/aulas-teste/<tema-slug>.html`).
2. Gere um arquivo HTML5 único (CSS embutido na tag `<style>`, sem dependências externas obrigatórias além de fontes do sistema ou Google Fonts com fallback seguro).
3. Aplique design editorial limpo:
   - Paleta sóbria (fundo branco, tipografia grafite `#1f2937`, cor de destaque terracota `#9a3412` ou azul-marinho `#1e3a5f`).
   - Regras `@page { size: A4; margin: 16mm; }` e `break-inside: avoid;` em cards, tabelas e blocos de questão para não cortar conteúdo no meio da página.
   - Cabeçalho com nome do professor, área (História e Ciências Humanas) e rodapé discreto com contato.
4. Ao final, informe no chat o caminho exato do arquivo gerado e lembre o comando para abrir no navegador e exportar em PDF.
