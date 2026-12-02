import { useMemo, useState } from 'react'
import { professorConfig } from '../config/professor.js'
import { EIXOS_POR_ID } from '../data/eixos.js'
import { buildDiagnosticMeta, buildMindMapData } from '../utils/studyDossier.js'
import {
  buildDiagnosticSummaryText,
  buildWhatsAppUrl,
} from '../utils/whatsappBuilder.js'
import { BonusNotification } from './BonusNotification.jsx'
import { CopyIcon, PrinterIcon, RefreshIcon, WhatsAppIcon } from './Icons.jsx'
import { PrintableStudyDossier } from './PrintableStudyDossier.jsx'
import { ReviewAccordion } from './ReviewAccordion.jsx'
import { StudyMindMapSvg } from './StudyMindMapSvg.jsx'
import '../styles/result.css'

export function ResultDashboard({
  diagnostic,
  studentName,
  audienceRole,
  serieId,
  incluirIF,
  incluirUECE,
  trackSummary,
  completedAt,
  focusMode,
  reducedMotion,
  onRestart,
}) {
  const [copied, setCopied] = useState(false)

  const nomeLimpo = studentName.trim()
  const diagnosticMeta = useMemo(
    () =>
      buildDiagnosticMeta({
        serieId,
        incluirIF,
        incluirUECE,
        percentualGeral: diagnostic.percentualGeral,
        completedAt,
      }),
    [serieId, incluirIF, incluirUECE, diagnostic.percentualGeral, completedAt],
  )
  const mindMapBranches = useMemo(
    () => buildMindMapData(diagnostic),
    [diagnostic],
  )

  const whatsappMessage = buildDiagnosticSummaryText({
    studentName: nomeLimpo,
    audienceRole,
    trackSummary,
    diagnostic,
    professorName: professorConfig.nome,
    diagnosticCode: diagnosticMeta.code,
  })
  const whatsappUrl = buildWhatsAppUrl({
    whatsappNumero: professorConfig.whatsappNumero,
    message: whatsappMessage,
  })

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(whatsappMessage)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <section className="result result-screen-only" aria-labelledby="result-heading">
        <article className="editorial-card result-summary">
        <div className="result-summary__top">
          <span className="eyebrow">
            {nomeLimpo
              ? `Diagnóstico concluído · ${nomeLimpo}`
              : 'Diagnóstico concluído'}
          </span>
          {trackSummary && (
            <p className="result-summary__track">{trackSummary}</p>
          )}
          <div className="result-score">
            <strong id="result-heading" className="result-score__fraction">
              {diagnostic.acertos}/{diagnostic.totalQuestoes}
            </strong>
            <span className="result-score__percent">
              ({diagnostic.percentualGeral}% de aproveitamento)
            </span>
          </div>
          <h1 className="result-summary__band">
            {diagnostic.faixaDesempenho.titulo}
          </h1>
          <p className="result-summary__desc">
            {diagnostic.faixaDesempenho.resumo}
          </p>
        </div>

        <div className="highlights-grid">
          <div className="highlight-card highlight-card--strength">
            <span className="highlight-card__label">Ponto forte</span>
            <h2 className="highlight-card__title">
              {diagnostic.pontoForte.titulo}
            </h2>
            <p className="highlight-card__text">
              {diagnostic.pontoForte.detalhe}
            </p>
          </div>

          <div className="highlight-card highlight-card--bottleneck">
            <span className="highlight-card__label">Gargalo prioritário</span>
            <h2 className="highlight-card__title">
              {diagnostic.gargaloPrioritario.titulo}
            </h2>
            <p className="highlight-card__text">
              {diagnostic.gargaloPrioritario.detalhe}
            </p>
          </div>
        </div>
      </article>

      <article
        className="editorial-card"
        aria-labelledby="axes-breakdown-heading"
      >
        <h2 id="axes-breakdown-heading" className="section-heading">
          Desempenho por eixo cognitivo
        </h2>

        <div className="axes-breakdown">
          {diagnostic.desempenhoPorEixo.map((eixo) => (
            <div key={eixo.id} className="axis-row">
              <div className="axis-row__header">
                <h3 className="axis-row__name">{eixo.nome}</h3>
                <div className="axis-row__metrics">
                  <span className="axis-row__score">
                    {eixo.acertos}/{eixo.total} · {eixo.percentual}%
                  </span>
                  <span className={`axis-status axis-status--${eixo.nivel}`}>
                    {eixo.rotuloNivel}
                  </span>
                </div>
              </div>

              <div
                className="axis-bar"
                role="meter"
                aria-label={`${eixo.nome}: ${eixo.acertos} de ${eixo.total} acertos (${eixo.percentual}%)`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={eixo.percentual}
              >
                <div
                  className={`axis-bar__fill axis-bar__fill--${eixo.nivel}`}
                  style={{ width: `${eixo.percentual}%` }}
                />
              </div>

              <p className="axis-row__tip">{eixo.focoDeEstudo}</p>
            </div>
          ))}
        </div>
      </article>

      {diagnostic.padroesDeErro.length > 0 && (
        <article
          className="editorial-card error-patterns-card"
          aria-labelledby="error-patterns-heading"
        >
          <div>
            <h2 id="error-patterns-heading" className="section-heading">
              Padrões de erro identificados
            </h2>
            <p className="result-summary__desc">
              Além do conteúdo, os distratores marcados indicam onde ajustar a
              estratégia de leitura na prova.
            </p>
          </div>

          <ul className="error-patterns-list">
            {diagnostic.padroesDeErro.map((padrao) => (
              <li key={padrao.tipo} className="error-pattern-item">
                <div className="error-pattern-item__header">
                  <strong className="error-pattern-item__type">
                    {padrao.tipo}
                  </strong>
                  <span className="error-pattern-item__count">
                    {padrao.contagem}{' '}
                    {padrao.contagem === 1 ? 'ocorrência' : 'ocorrências'}
                  </span>
                </div>
                <p className="error-pattern-item__tip">{padrao.orientacao}</p>
              </li>
            ))}
          </ul>
        </article>
      )}

      <article
        className="editorial-card dossier-preview-card"
        aria-labelledby="dossier-preview-heading"
      >
        <div className="dossier-preview-card__header">
          <span className="eyebrow">Material impresso e PDF A4</span>
          <h2 id="dossier-preview-heading" className="section-heading">
            Caderno de Revisão Personalizado (Mapa Mental + Sínteses)
          </h2>
          <p className="result-summary__desc">
            Ao clicar em Imprimir / Salvar PDF, você gera um caderno A4
            exclusivo desta trilha com o mapa mental abaixo, linha do tempo
            BNCC, resumos priorizados pelos seus erros, prática a lápis e
            roteiro semanal em 3 passos.
          </p>
        </div>

        <div className="mindmap-preview-scroll">
          <StudyMindMapSvg
            branches={mindMapBranches}
            shortTrack={diagnosticMeta.shortTrack}
            acertos={diagnostic.acertos}
            totalQuestoes={diagnostic.totalQuestoes}
          />
        </div>

        <ul className="dossier-preview-card__includes">
          <li>✓ Mapa mental visual por eixo e tema</li>
          <li>✓ Linha do tempo ordenada cronologicamente</li>
          <li>✓ Resumos com armadilhas a evitar e fontes</li>
          <li>✓ Bloco metacognitivo a lápis + roteiro em 3 passos</li>
        </ul>

        <div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            <PrinterIcon />
            Imprimir Caderno de Revisão / Salvar PDF
          </button>
        </div>
      </article>

      <article className="editorial-card cta-card" aria-labelledby="cta-heading">
        <span className="eyebrow">
          Bônus desbloqueado · Código {diagnosticMeta.code}
        </span>
        <h2 id="cta-heading" className="cta-card__title">
          {professorConfig.ofertaDevolutiva.titulo}
        </h2>
        <p className="cta-card__desc">
          {professorConfig.ofertaDevolutiva.descricao} Envios até{' '}
          <strong>{diagnosticMeta.validUntilLabel}</strong> têm prioridade de
          encaixe na agenda semanal da devolutiva.
        </p>

        <div className="cta-card__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <WhatsAppIcon />
            {professorConfig.ofertaDevolutiva.textoBotao}
          </a>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCopySummary}
          >
            <CopyIcon />
            {copied ? 'Resumo copiado!' : 'Copiar resumo'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            <PrinterIcon />
            Imprimir Caderno / Salvar PDF
          </button>
        </div>

        <p className="cta-card__professor">
          Atendimento com <strong>{professorConfig.nome}</strong> · WhatsApp{' '}
          {professorConfig.whatsappExibicao}
        </p>

        <details className="message-preview">
          <summary className="message-preview__summary">
            Ver mensagem pré-preenchida do WhatsApp
          </summary>
          <pre className="message-preview__body">{whatsappMessage}</pre>
        </details>
      </article>

      <ReviewAccordion
        detalhesQuestoes={diagnostic.detalhesQuestoes}
        eixosPorId={EIXOS_POR_ID}
      />

      <div className="result-restart">
        <button type="button" className="btn btn-secondary" onClick={onRestart}>
          <RefreshIcon />
          Refazer diagnóstico
        </button>
      </div>
      </section>

      <PrintableStudyDossier
        diagnostic={diagnostic}
        studentName={studentName}
        audienceRole={audienceRole}
        trackSummary={trackSummary}
        diagnosticMeta={diagnosticMeta}
      />

      <BonusNotification
        diagnostic={diagnostic}
        audienceRole={audienceRole}
        diagnosticMeta={diagnosticMeta}
        whatsappUrl={whatsappUrl}
        focusMode={focusMode}
        reducedMotion={reducedMotion}
      />
    </>
  )
}
