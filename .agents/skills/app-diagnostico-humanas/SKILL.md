---
name: app-diagnostico-humanas
description: Especificação técnica e pedagógica para desenvolver e manter o aplicativo web interativo de Diagnóstico de Ciências Humanas (ENEM/Vestibular) em React + Vite dentro de apps/diagnostico-humanas.
---

# App Interativo: Diagnóstico de Ciências Humanas

## Propósito duplo
1. **Portfólio:** demonstrar domínio de desenvolvimento front-end aliado a avaliação educacional baseada em competências.
2. **Captação de alunos:** entregar valor imediato em 5 minutos e direcionar o estudante ou responsável para uma devolutiva gratuita de 15 minutos no WhatsApp.

## Arquitetura funcional (MVP)
- **Dados isolados:** arquivo `src/data/questoes.js` contendo 8 questões curtas com texto-base/fonte primária real, 4 alternativas, gabarito, explicação comentada e tag de eixo cognitivo (`leitura-fonte`, `cronologia-processos`, `conceitos-politicos`, `repertorio-redacao`).
- **Fluxo em 3 telas:**
  1. **Landing enxuta:** promessa clara ("Descubra em 5 minutos onde você perde pontos em História e Humanas no ENEM"), botão iniciar e breve apresentação do professor.
  2. **Quiz interativo:** barra de progresso, 1 questão por tela, navegação limpa sem distrações.
  3. **Painel de Resultado:** pontuação geral, gráfico ou barras de desempenho por eixo cognitivo, identificação automática do ponto forte e do gargalo prioritário, revisão comentada expansível e botão de CTA para WhatsApp (`https://wa.me/55...`) com mensagem pré-preenchida contendo o resumo do resultado do aluno.

## Restrições técnicas
- React + Vite + CSS modular limpo (ou Tailwind, se já instalado).
- Zero backend obrigatório no MVP: cálculo 100% no cliente para hospedagem gratuita imediata (Vercel/Netlify) e carregamento instantâneo.
