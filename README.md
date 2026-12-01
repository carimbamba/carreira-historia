# Carreira & Produtos Educacionais em História — Prof. Pedro Vinicius

Repositório de portfólio interativo, materiais didáticos e fluxos de trabalho para atuação em **Ensino de História e Ciências Humanas**, **Desenvolvimento FullStack** e **Curadoria Patrimonial** (Fortaleza – CE).

## Aplicação publicada

- **Diagnóstico de Ciências Humanas (ENEM):** https://diagnostico-humanas.netlify.app  
  Código-fonte em [`apps/diagnostico-humanas/`](apps/diagnostico-humanas/) (React + Vite + CSS puro, responsivo 360px+, Modo Leitura Inclusiva, padrões de erro e exportação A4).

## Estrutura do repositório

- `apps/`: aplicações web interativas para portfólio e captação.
- `docs/`: perfil profissional completo ([`docs/perfil-profissional.md`](docs/perfil-profissional.md)).
- `entregas/`: planos ativos (`plano-ativo.md`), pauta semanal (`conteudo/pauta-semana.md`) e entregáveis didáticos (`aulas-teste/`, `alunos/` ignorada pelo Git).
- `.agents/`: regras de qualidade e cargos modulares dos fluxos de Produto e Conteúdo.

## Como rodar o aplicativo localmente

```bash
cd apps/diagnostico-humanas
npm install
npm run dev
```

Para validar lint e build de produção:

```bash
npm run lint
npm run build
```
