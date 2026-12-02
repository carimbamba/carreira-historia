# Plano Mestre Compartilhado — Bloco C (Consultoria Multiagente de Currículo ATS)

> **UM plano só, à vista de todos:** todos os 5 agentes (`cv-analista-mercado`, `cv-auditor-evidencias`, `cv-estrategista-arquitetura`, `cv-editor-precisao` e `cv-formatador-ats`) leem e operam exclusivamente sobre este documento. Nenhum agente cria planos paralelos.

---

## Regras Corporativas Inegociáveis

1. **UM cargo por agente:** nenhum agente acumula funções ou invade o escopo de outro.
2. **Paralelismo estrito:** somente a **Fase 1** (`Fase 1A || Fase 1B`) executa em paralelo porque nenhuma depende da saída da outra. As Fases 2, 3 e 4 rodam estritamente em sequência.
3. **Quem faz não confere:** nenhum agente aprova o próprio trabalho. Toda entrega é auditada pelo agente da etapa seguinte.
4. **Sem promessas comerciais:** é estritamente proibido mencionar, estimar ou prometer preços, honorários, prazos de entrega ou garantias de contratação.
5. **UM plano só, à vista de todos:** todos os agentes leem este Plano Mestre, registram o status da sua fase aqui e escrevem apenas no seu arquivo de saída exclusivo.

---

## Configuração do Caso Ativo

- **Cliente / Candidato (`nome_do_candidato`):** Pedro Vinicius (`Prof. Pedro Vinicius`)
- **Cargo-alvo (`cargo_alvo`):** Professor de História (Ensino Fundamental II, Ensino Médio, Preparatório ENEM/UECE e Educação Inovadora/EdTech)
- **Mercado / Idioma / Localidade (`idioma_e_localidade` / `locale`):** `pt-BR · Fortaleza – CE` (`source_lang`: `pt-BR` -> `target_lang`: `pt-BR`)
- **Vagas ou setor de referência (`vagas_ou_setor`):** Escolas particulares de referência, colégios bilíngues/inovadores, redes de ensino, cursos pré-vestibular (ENEM/UECE/IFCE) e EdTechs em Fortaleza-CE e Região Metropolitana
- **Janela de pesquisa (`date_range`):** `2025–2026` (últimos 12–24 meses)
- **Material bruto do candidato (`curriculo_atual_ou_historico`):**
  - `docs/perfil-profissional.md` (fonte primária oficial de formação, datas, instituições, ferramentas, prêmios e atuação)
  - `README.md` (especificações e métricas técnicas do portfólio publicado `https://diagnostico-humanas.netlify.app`)
  - `entregas/curriculo/fontes-candidato/` (pasta reservada caso o candidato anexe currículos anteriores, certificados ou históricos extras)
- **Glossário obrigatório (`glossary_path`):** `entregas/curriculo/glossario-historia-fortaleza.md`
- **Extensão mínima após edição (`min_words`):** `320` palavras
- **Termos protegidos (`do_not_translate`):** `Geekie One`, `ActiveSoft`, `Power BI`, `Miro`, `Excel`, `PowerPoint`, `React`, `Vite`, `JavaScript`, `HTML`, `CSS`, `FullStack`, `Git`, `GitHub`, `Netlify`, `ATS`, `EdTech`
- **Contato oficial verificado:** WhatsApp `(85) 99158-1057` (`https://wa.me/5585991581057`) · Portfólio: `https://diagnostico-humanas.netlify.app`

---

## Fluxo do Pipeline (Paralelismo e Sequência)

```text
Plano Mestre (entregas/curriculo/plano-mestre.md)
   ├──► Fase 1A (paralela): cv-analista-mercado    ──► 01a-pesquisa-mercado-fortaleza.md
   └──► Fase 1B (paralela): cv-auditor-evidencias  ──► 01b-auditoria-evidencias.md
            │ (ambas concluídas)
            ▼
       Fase 2 (sequencial): cv-estrategista-arquitetura ──► 02-arquitetura-e-rascunho.md
            │
            ▼
       Fase 3 (sequencial — audita Fase 2): cv-editor-precisao ──► 03-edicao-precisao.md
            │
            ▼
       Fase 4 (sequencial — audita Fase 3): cv-formatador-ats
            ├──► 04-curriculo-final-ats.md (currículo + GLOSSARY APPLIED + ADAPTATIONS + FLAGGED FOR HUMAN)
            └──► curriculo-pedro-vinicius-fortaleza-ats.html (versão A4 ATS-safe para PDF)
```

---

## Status das Fases

- [ ] Fase 1A (Paralela): Pesquisa de Mercado e Requisitos ATS (Agente 1 — `cv-analista-mercado`)
- [ ] Fase 1B (Paralela): Auditoria de Evidências do Candidato (Agente 2 — `cv-auditor-evidencias`)
- [ ] Fase 2 (Sequencial): Arquitetura e Redação do Currículo (Agente 3 — `cv-estrategista-arquitetura` — usa 1A + 1B)
- [ ] Fase 3 (Sequencial): Edição de Precisão e Remoção de Clichês (Agente 4 — `cv-editor-precisao` — audita 2)
- [ ] Fase 4 (Sequencial): Formatação ATS e Localização Final (Agente 5 — `cv-formatador-ats` — audita 3)

---

## Contratos Operacionais por Agente

| Agente | Skill (`.agents/skills/...`) | Fase | Depende de | Ferramentas Permitidas | Saída Exclusiva (`entregas/curriculo/...`) | Critério de Parada (`STOP`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Agente 1 | `cv-analista-mercado` | 1A (Paralela) | Plano Mestre | `search_web` e leitura de páginas web primárias | `01a-pesquisa-mercado-fortaleza.md` | 12 fontes primárias analisadas ou 25 chamadas de ferramenta |
| Agente 2 | `cv-auditor-evidencias` | 1B (Paralela) | Plano Mestre | `read_file` apenas no material bruto do candidato | `01b-auditoria-evidencias.md` | Todo o material bruto do candidato processado |
| Agente 3 | `cv-estrategista-arquitetura` | 2 (Sequencial) | Fases 1A e 1B concluídas | Nenhuma busca externa; lê apenas saídas 1A e 1B | `02-arquitetura-e-rascunho.md` | Matriz de cobertura, gaps reais, arquitetura e rascunho completos |
| Agente 4 | `cv-editor-precisao` | 3 (Sequencial) | Fase 2 concluída | `none` (lê apenas saída 2 + Plano Mestre; escreve saída 3) | `03-edicao-precisao.md` | Texto revisado com contagem de palavras `>= min_words` e claims 1:1 |
| Agente 5 | `cv-formatador-ats` | 4 (Sequencial) | Fase 3 concluída | `read_file` (glossário, saída 3, Plano Mestre, template HTML) | `04-curriculo-final-ats.md` e `curriculo-pedro-vinicius-fortaleza-ats.html` | Documento formatado/auditado ou parada por termo ausente no glossário |

---

## Respostas do Candidato (`OPEN QUESTIONS` da Fase 1B)

> Espaço reservado para o Prof. Pedro Vinicius preencher lacunas identificadas pelo Agente 2 (`01b-auditoria-evidencias.md`) antes da execução da Fase 2 — por exemplo: e-mail profissional, URLs de LinkedIn/GitHub, quantidade aproximada de turmas/alunos atendidos, esclarecimento de sobreposição de datas e status atualizado de conclusão de cursos.

- **E-mail profissional:** `[a confirmar após Fase 1B]`
- **LinkedIn / GitHub:** `[a confirmar após Fase 1B]`
- **Esclarecimentos de trajetória / métricas:** `[a preencher após Fase 1B]`

---

## Guia Curto de Orquestração

1. **Disparar Fase 1 (paralela):** invocar `cv-analista-mercado` e `cv-auditor-evidencias` em paralelo. O Agente 1 não lê os arquivos pessoais do candidato; o Agente 2 não acessa a web nem a pesquisa do Agente 1.
2. **Checkpoint opcional com o candidato:** revisar as `OPEN QUESTIONS` registradas em `01b-auditoria-evidencias.md` e registrar eventuais respostas na seção acima.
3. **Disparar Fase 2 (sequencial):** após `[x] Fase 1A` e `[x] Fase 1B`, executar `cv-estrategista-arquitetura`.
4. **Disparar Fase 3 (sequencial):** após `[x] Fase 2`, executar `cv-editor-precisao` para auditar o rascunho sem alterar fatos nem editar `02-arquitetura-e-rascunho.md`.
5. **Disparar Fase 4 (sequencial):** após `[x] Fase 3`, executar `cv-formatador-ats`. Se faltar qualquer termo obrigatório no glossário, o Agente 5 interrompe e lista o termo para inclusão em `glossario-historia-fortaleza.md`.
