import { EIXOS_POR_ID } from '../data/eixos.js'
import { ArrowLeftIcon, ArrowRightIcon } from './Icons.jsx'
import '../styles/quiz.css'

export function QuizScreen({
  questao,
  currentIndex,
  totalQuestoes,
  selectedOption,
  onSelectOption,
  onPrev,
  onNext,
}) {
  const eixoInfo = EIXOS_POR_ID[questao.eixo]
  const progresso = Math.round(((currentIndex + 1) / totalQuestoes) * 100)
  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalQuestoes - 1
  const isHistoriography = questao.tipoTextoBase === 'Historiografia'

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
        <div className="quiz-meta">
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

        <figure
          className={`source-block ${
            isHistoriography ? 'source-block--historiography' : ''
          }`}
        >
          <blockquote className="source-block__quote">
            “{questao.textoBase}”
          </blockquote>
          <figcaption className="source-block__citation">
            <cite>{questao.referencia}</cite>
          </figcaption>
        </figure>

        <p id="quiz-question-stem" className="quiz-question__stem">
          {questao.enunciado}
        </p>

        <div
          className="quiz-options"
          role="radiogroup"
          aria-labelledby="quiz-question-stem"
        >
          {questao.alternativas.map((alt) => {
            const isSelected = selectedOption === alt.letra
            return (
              <button
                key={alt.letra}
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
