import { professorConfig } from '../config/professor.js'
import { EIXOS_POR_ID } from '../data/eixos.js'
import {
  buildChronologicalTimeline,
  buildMetacognitivePrompts,
  buildMindMapData,
  buildThreeStepStudyPlan,
  extractBnccSkillsSummary,
} from '../utils/studyDossier.js'
import { StudyMindMapSvg } from './StudyMindMapSvg.jsx'
import '../styles/print-dossier.css'

const METACOGNITION_CHECKLIST = [
  'Li rápido demais o enunciado ou o texto-base e deixei escapar um detalhe decisivo.',
  'Apliquei valores ou instituições atuais a um período antigo (anacronismo).',
  'Fiquei entre duas alternativas por dúvida entre conceitos próximos.',
  'Preciso revisar a sequência cronológica e os antecedentes desse processo histórico.',
]

export function PrintableStudyDossier({
  diagnostic,
  studentName,
  audienceRole,
  trackSummary,
  diagnosticMeta,
}) {
  const nomeLimpo = studentName.trim()
  const mindMapBranches = buildMindMapData(diagnostic)
  const timelineItems = buildChronologicalTimeline(diagnostic.detalhesQuestoes)
  const studyPlan = buildThreeStepStudyPlan(diagnostic, trackSummary)
  const prompts = buildMetacognitivePrompts(diagnostic)
  const bnccSkills = extractBnccSkillsSummary(
    diagnostic.detalhesQuestoes,
    EIXOS_POR_ID,
  )

  const erradas = diagnostic.detalhesQuestoes.filter((item) => !item.acertou)
  const acertadas = diagnostic.detalhesQuestoes.filter((item) => item.acertou)

  return (
    <article className="print-dossier" aria-label="Caderno de revisão impresso A4">
      {/* 1. Cabeçalho Pedagógico de Identificação */}
      <header className="dossier-header">
        <div className="dossier-header__brand">
          <span className="dossier-header__mark">DH</span>
          <div>
            <p className="dossier-header__eyebrow">
              Caderno de Revisão Personalizado · História e Ciências Humanas
            </p>
            <h1 className="dossier-header__title">
              {trackSummary || diagnosticMeta.shortTrack}
            </h1>
          </div>
        </div>
        <div className="dossier-header__meta">
          <span>
            <strong>Código:</strong> {diagnosticMeta.code}
          </span>
          <span>
            <strong>Data:</strong> {diagnosticMeta.dateLabel}
          </span>
          <span>
            <strong>Desempenho:</strong> {diagnostic.acertos}/
            {diagnostic.totalQuestoes} ({diagnostic.percentualGeral}%)
          </span>
        </div>
      </header>

      <div className="dossier-student-bar">
        <span>
          <strong>
            {audienceRole === 'responsavel' ? 'Acompanhamento:' : 'Estudante:'}
          </strong>{' '}
          {nomeLimpo || 'Estudante sem identificação'}
        </span>
        <span>
          <strong>Faixa diagnóstica:</strong> {diagnostic.faixaDesempenho.titulo}
        </span>
        <span>
          <strong>Professor:</strong> {professorConfig.nome} ·{' '}
          {professorConfig.whatsappExibicao}
        </span>
      </div>

      {/* 2. Raio-X Formativo (Avaliação Formativa + ZDP de Vygotsky) */}
      <section className="dossier-section dossier-avoid-break">
        <h2 className="dossier-section__title">
          1. Raio-X Formativo (Onde já domina e onde atuar com mediação)
        </h2>

        <div className="dossier-zdp-grid">
          <div className="dossier-box dossier-box--strength">
            <span className="dossier-box__tag">Base consolidada (Ponto forte)</span>
            <strong>{diagnostic.pontoForte.titulo}</strong>
            <p>{diagnostic.pontoForte.detalhe}</p>
          </div>
          <div className="dossier-box dossier-box--priority">
            <span className="dossier-box__tag">
              Foco prioritário com mediação (ZDP)
            </span>
            <strong>{diagnostic.gargaloPrioritario.titulo}</strong>
            <p>{diagnostic.gargaloPrioritario.detalhe}</p>
          </div>
        </div>

        <div className="dossier-axes-grid">
          {diagnostic.desempenhoPorEixo.map((eixo) => (
            <div key={eixo.id} className="dossier-axis-chip">
              <div className="dossier-axis-chip__top">
                <span>{eixo.nomeCurto}</span>
                <strong>
                  {eixo.acertos}/{eixo.total} ({eixo.percentual}%)
                </strong>
              </div>
              <small>{eixo.rotuloNivel}</small>
            </div>
          ))}
        </div>

        {diagnostic.padroesDeErro.length > 0 && (
          <div className="dossier-error-strip">
            <strong>Padrões de erro na leitura:</strong>{' '}
            {diagnostic.padroesDeErro
              .map((p) => `${p.tipo} (${p.contagem}x)`)
              .join(' · ')}
          </div>
        )}
      </section>

      {/* 3. Mapa Mental da Trilha em SVG */}
      <section className="dossier-section dossier-avoid-break">
        <h2 className="dossier-section__title">
          2. Mapa Mental da Trilha (Organizador Prévio · Ausubel)
        </h2>
        <div className="dossier-mindmap-frame">
          <StudyMindMapSvg
            branches={mindMapBranches}
            shortTrack={diagnosticMeta.shortTrack}
            acertos={diagnostic.acertos}
            totalQuestoes={diagnostic.totalQuestoes}
          />
        </div>
      </section>

      {/* 4. Linha do Tempo da Trilha (Temporalidade BNCC) */}
      <section className="dossier-section dossier-avoid-break">
        <h2 className="dossier-section__title">
          3. Linha do Tempo da Trilha (Temporalidade, Permanências e Rupturas)
        </h2>
        <ol className="dossier-timeline">
          {timelineItems.map((item) => (
            <li
              key={item.id}
              className={`dossier-timeline__item ${
                item.acertou
                  ? 'dossier-timeline__item--ok'
                  : 'dossier-timeline__item--review'
              }`}
            >
              <div className="dossier-timeline__top">
                <span className="dossier-timeline__period">{item.periodo}</span>
                <span className="dossier-timeline__mark">
                  {item.acertou ? '✓' : '★'} Q{item.numero}
                </span>
              </div>
              <strong className="dossier-timeline__theme">{item.tema}</strong>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Mini-Resumo Priorizado para Reler */}
      <section className="dossier-section dossier-page-break-before">
        <h2 className="dossier-section__title">
          4. Resumo Dirigido para Reler em 5 Minutos
        </h2>

        {erradas.length > 0 && (
          <div className="dossier-review-block">
            <h3 className="dossier-subtitle">
              ★ Revisão prioritária (questões para consolidar primeiro)
            </h3>
            <div className="dossier-summary-list">
              {erradas.map((item) => {
                const escolhida = item.alternativas.find(
                  (alt) => alt.letra === item.respostaAluno,
                )
                const correta = item.alternativas.find(
                  (alt) => alt.letra === item.gabarito,
                )
                return (
                  <div
                    key={item.id}
                    className="dossier-summary-card dossier-summary-card--priority dossier-avoid-break"
                  >
                    <div className="dossier-summary-card__header">
                      <strong>
                        Q{item.numero} · {item.tema}
                      </strong>
                      <span className="dossier-badge">{item.tipoTextoBase}</span>
                    </div>
                    <p className="dossier-summary-card__meta">
                      {item.periodo} ·{' '}
                      {EIXOS_POR_ID[item.eixo]?.nomeCurto ?? item.eixo}
                    </p>
                    <p className="dossier-summary-card__synthesis">
                      <strong>Síntese para lembrar:</strong>{' '}
                      {item.sinteseDidatica}
                    </p>
                    <p className="dossier-summary-card__trap">
                      <strong>
                        Armadilha a evitar
                        {item.padraoErroIdentificado
                          ? ` (${item.padraoErroIdentificado})`
                          : ''}
                        :
                      </strong>{' '}
                      {escolhida
                        ? `Você marcou ${escolhida.letra}: ${escolhida.comentario} `
                        : 'Questão não respondida. '}
                      {correta
                        ? `Gabarito ${correta.letra}: ${correta.comentario}`
                        : ''}
                    </p>
                    {item.referencia && (
                      <p className="dossier-summary-card__ref">
                        Fonte/Referência: {item.referencia}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {acertadas.length > 0 && (
          <div className="dossier-review-block">
            <h3 className="dossier-subtitle">
              {erradas.length === 0
                ? '✓ Síntese de consolidação da trilha (8/8 dominadas)'
                : '✓ Reforço rápido (questões já dominadas)'}
            </h3>
            <ul className="dossier-quick-list">
              {acertadas.map((item) => (
                <li key={item.id} className="dossier-quick-list__item dossier-avoid-break">
                  <strong>
                    Q{item.numero} · {item.tema}
                  </strong>{' '}
                  <span className="dossier-inline-tag">
                    ({item.periodo} · {item.tipoTextoBase})
                  </span>
                  : {item.sinteseDidatica}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 6. Metacognição e Prática de Recuperação a Lápis */}
      <section className="dossier-section dossier-avoid-break">
        <h2 className="dossier-section__title">
          5. Agora é com você — Metacognição e Prática Ativa a Lápis
        </h2>

        <div className="dossier-metacog-checklist">
          <strong>Autoanálise da leitura (marque o que aconteceu hoje):</strong>
          <ul>
            {METACOGNITION_CHECKLIST.map((texto) => (
              <li key={texto}>☐ {texto}</li>
            ))}
          </ul>
        </div>

        <div className="dossier-prompts-grid">
          {prompts.map((prompt) => (
            <div key={prompt.id} className="dossier-prompt-box">
              <strong>{prompt.titulo}</strong>
              <p>{prompt.pergunta}</p>
              <div className="dossier-ruled-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Mini-Roteiro de Estudo em 3 Passos (Funções Executivas / DUA) */}
      <section className="dossier-section dossier-avoid-break">
        <h2 className="dossier-section__title">
          6. Roteiro Prático em 3 Passos para esta Semana (DUA)
        </h2>
        <ol className="dossier-plan-list">
          {studyPlan.map((step) => (
            <li key={step.titulo} className="dossier-plan-item">
              <strong>☐ {step.titulo}</strong>
              <p>{step.descricao}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 8. Quadro de Habilidades BNCC / ENEM + Rodapé de Conversão Natural */}
      <section className="dossier-section dossier-avoid-break">
        <h2 className="dossier-section__title">
          7. Mapa de Habilidades Trabalhadas (BNCC / Matriz ENEM)
        </h2>
        <table className="dossier-bncc-table">
          <thead>
            <tr>
              <th>Q</th>
              <th>Eixo</th>
              <th>Habilidade / Competência Oficial</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bnccSkills.map((row) => (
              <tr key={row.numero}>
                <td>Q{row.numero}</td>
                <td>{row.eixoCurto}</td>
                <td>
                  {[row.habilidadeBncc, row.competenciaEnem]
                    .filter(Boolean)
                    .join(' · ')}
                </td>
                <td>
                  {row.consolidada ? '✓ Consolidada' : '★ Em desenvolvimento'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer className="dossier-footer dossier-avoid-break">
        <div>
          <strong>Quer comentar esse caderno ao vivo em 15 minutos (gratuito)?</strong>
          <p>
            Envie o código <strong>{diagnosticMeta.code}</strong> pelo WhatsApp{' '}
            <strong>{professorConfig.whatsappExibicao}</strong> ou acesse{' '}
            <span>https://diagnostico-humanas.netlify.app</span> para receber
            orientações específicas para o próximo passo.
          </p>
        </div>
        <div className="dossier-footer__sig">
          <strong>{professorConfig.nome}</strong>
          <span>História, Ciências Humanas &amp; Educação Inclusiva</span>
        </div>
      </footer>
    </article>
  )
}
