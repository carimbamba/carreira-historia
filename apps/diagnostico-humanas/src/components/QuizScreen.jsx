import { useEffect, useState } from 'react'
import { EIXOS_POR_ID } from '../data/eixos.js'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  StopIcon,
  VolumeIcon,
} from './Icons.jsx'
import { QuestionStimulus } from './QuestionStimulus.jsx'
import '../styles/quiz.css'

function buildSpeechScript(questao) {
  const partes = [
    `Questão ${questao.numero}. ${questao.tema}.`,
    questao.midia?.descricaoAcessivel
      ? `Descrição da imagem: ${questao.midia.descricaoAcessivel}`
      : null,
    questao.textoBase ? `Texto base: ${questao.textoBase}` : null,
    questao.comparacao
      ? `${questao.comparacao.titulo}. ${questao.comparacao.textoA.rotulo}: ${questao.comparacao.textoA.conteudo}. ${questao.comparacao.textoB.rotulo}: ${questao.comparacao.textoB.conteudo}.`
      : null,
    questao.linhaDoTempo
      ? `Linha do tempo: ${questao.linhaDoTempo
          .map((item) => `${item.marco}: ${item.descricao}`)
          .join('. ')}`
      : null,
    questao.tabela
      ? `Tabela ${questao.tabela.titulo}: ${questao.tabela.linhas
          .map((linha) => linha.join(', '))
          .join('. ')}`
      : null,
    `Pergunta: ${questao.enunciado}`,
    ...questao.alternativas.map(
      (alt) => `Alternativa ${alt.letra}: ${alt.texto}`,
    ),
  ]
  return partes.filter(Boolean).join(' ')
}

export function QuizScreen({
  questao,
  currentIndex,
  totalQuestoes,
  selectedOption,
  focusMode,
  onSelectOption,
  onPrev,
  onNext,
}) {
  const [speakingQuestionId, setSpeakingQuestionId] = useState(null)
  const [eliminatedMap, setEliminatedMap] = useState({})

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window
  const isSpeaking = speakingQuestionId === questao.id

  const eixoInfo = EIXOS_POR_ID[questao.eixo]
  const progresso = Math.round(((currentIndex + 1) / totalQuestoes) * 100)
  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalQuestoes - 1
  const isHistoriography =
    questao.tipoTextoBase &&
    questao.tipoTextoBase.toLowerCase().includes('historiografia')
  const eliminatedSet = eliminatedMap[questao.id] ?? []

  useEffect(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel()
    }
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel()
      }
    }
  }, [questao.id, speechSupported])

  function handleToggleSpeech() {
    if (!speechSupported) return
    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setSpeakingQuestionId(null)
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(buildSpeechScript(questao))
    utterance.lang = 'pt-BR'
    utterance.rate = 0.98
    utterance.onend = () => setSpeakingQuestionId(null)
    utterance.onerror = () => setSpeakingQuestionId(null)
    setSpeakingQuestionId(questao.id)
    window.speechSynthesis.speak(utterance)
  }

  function handleToggleEliminate(letra) {
    setEliminatedMap((prev) => {
      const current = prev[questao.id] ?? []
      const exists = current.includes(letra)
      const next = exists
        ? current.filter((item) => item !== letra)
        : [...current, letra]
      return {
        ...prev,
        [questao.id]: next,
      }
    })
  }

  return (
    <section className="quiz" aria-labelledby="quiz-question-stem">
      <div className="quiz-progress">
        <div className="quiz-progress__top">
          <span className="quiz-progress__step">
            Questão {String(currentIndex + 1).padStart(2, '0')} de{' '}
            {String(totalQuestoes).padStart(2, '0')}
          </span>
          <span className="quiz-progress__axis">
            {eixoInfo?.nomeCurto ?? questao.eixo}
          </span>
        </div>
        <div
          className="quiz-progress__track"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestoes}
          aria-label={`Progresso: questão ${currentIndex + 1} de ${totalQuestoes}`}
        >
          <div
            className="quiz-progress__fill"
            style={{ width: `${progresso}%` }}
          />
        </div>
      </div>

      <article className="editorial-card quiz-card">
        <div className="quiz-header-row">
          <div className="quiz-meta">
            {questao.origemTag && (
              <span className="source-badge source-badge--track">
                {questao.origemTag}
              </span>
            )}
            <span
              className={`source-badge ${
                isHistoriography
                  ? 'source-badge--historiography'
                  : 'source-badge--primary'
              }`}
            >
              {questao.tipoTextoBase}
            </span>
            <span className="quiz-meta__topic">
              {questao.tema} · {questao.periodo}
            </span>
          </div>

          {speechSupported && (
            <button
              type="button"
              className={`btn btn-ghost btn-speech ${
                isSpeaking ? 'btn-speech--active' : ''
              }`}
              aria-pressed={isSpeaking}
              onClick={handleToggleSpeech}
            >
              {isSpeaking ? <StopIcon /> : <VolumeIcon />}
              <span>{isSpeaking ? 'Parar leitura' : 'Ouvir questão'}</span>
            </button>
          )}
        </div>

        <QuestionStimulus questao={questao} />

        <div className="quiz-stem-wrapper">
          {focusMode && (
            <span className="quiz-stem-focus-tag">O que a questão pede</span>
          )}
          <p id="quiz-question-stem" className="quiz-question__stem">
            {questao.enunciado}
          </p>
        </div>

        <div
          className="quiz-options"
          role="radiogroup"
          aria-labelledby="quiz-question-stem"
        >
          {questao.alternativas.map((alt) => {
            const isSelected = selectedOption === alt.letra
            const isEliminated = eliminatedSet.includes(alt.letra) && !isSelected

            return (
              <div
                key={alt.letra}
                className={`quiz-option-row ${
                  isEliminated ? 'quiz-option-row--eliminated' : ''
                }`}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`quiz-option ${
                    isSelected ? 'quiz-option--selected' : ''
                  }`}
                  onClick={() => onSelectOption(questao.id, alt.letra)}
                >
                  <span className="quiz-option__letter" aria-hidden="true">
                    {alt.letra}
                  </span>
                  <span className="quiz-option__text">{alt.texto}</span>
                </button>

                <button
                  type="button"
                  className={`quiz-eliminate-btn ${
                    isEliminated ? 'quiz-eliminate-btn--active' : ''
                  }`}
                  aria-pressed={isEliminated}
                  aria-label={
                    isEliminated
                      ? `Restaurar alternativa ${alt.letra}`
                      : `Riscar alternativa ${alt.letra} para eliminar distrator`
                  }
                  onClick={() => handleToggleEliminate(alt.letra)}
                  title="Riscar alternativa para eliminar distrator"
                >
                  {isEliminated ? 'Restaurar' : 'Riscar'}
                </button>
              </div>
            )
          })}
        </div>
      </article>

      <div className="quiz-nav">
        <button type="button" className="btn btn-secondary" onClick={onPrev}>
          <ArrowLeftIcon />
          {isFirst ? 'Início' : 'Anterior'}
        </button>

        {!selectedOption && (
          <span className="quiz-nav__helper">
            Selecione uma alternativa para avançar
          </span>
        )}

        <button
          type="button"
          className="btn btn-primary"
          disabled={!selectedOption}
          onClick={onNext}
        >
          {isLast ? 'Ver diagnóstico' : 'Próxima questão'}
          <ArrowRightIcon />
        </button>
      </div>
    </section>
  )
}
