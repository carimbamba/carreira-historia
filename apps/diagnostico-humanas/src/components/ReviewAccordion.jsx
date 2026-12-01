import { useState } from 'react'
import { CheckIcon, ChevronDownIcon, CloseIcon } from './Icons.jsx'
import { QuestionStimulus } from './QuestionStimulus.jsx'

export function ReviewAccordion({ detalhesQuestoes, eixosPorId }) {
  const [filter, setFilter] = useState('all')
  const [openIds, setOpenIds] = useState(() => new Set())

  const totalErros = detalhesQuestoes.filter((item) => !item.acertou).length
  const totalAcertos = detalhesQuestoes.length - totalErros

  const filteredQuestions = detalhesQuestoes.filter((item) => {
    if (filter === 'wrong') return !item.acertou
    if (filter === 'correct') return item.acertou
    return true
  })

  const allVisibleOpen =
    filteredQuestions.length > 0 &&
    filteredQuestions.every((item) => openIds.has(item.id))

  function toggleQuestion(id) {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  function toggleAllVisible() {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (allVisibleOpen) {
        filteredQuestions.forEach((item) => next.delete(item.id))
      } else {
        filteredQuestions.forEach((item) => next.add(item.id))
      }
      return next
    })
  }

  return (
    <section
      className="editorial-card review-section"
      aria-labelledby="review-heading"
    >
      <div>
        <h2 id="review-heading" className="section-heading">
          Revisão comentada por questão
        </h2>
        <p className="result-summary__desc">
          Compare o documento ou imagem histórica, a habilidade da BNCC/ENEM, o
          comentário de cada alternativa e a síntese didática.
        </p>
      </div>

      <div className="review-controls">
        <div className="review-filters" role="group" aria-label="Filtrar questões">
          <button
            type="button"
            className={`filter-chip ${
              filter === 'all' ? 'filter-chip--active' : ''
            }`}
            onClick={() => setFilter('all')}
          >
            Todas ({detalhesQuestoes.length})
          </button>
          <button
            type="button"
            className={`filter-chip ${
              filter === 'wrong' ? 'filter-chip--active' : ''
            }`}
            onClick={() => setFilter('wrong')}
          >
            Para revisar ({totalErros})
          </button>
          <button
            type="button"
            className={`filter-chip ${
              filter === 'correct' ? 'filter-chip--active' : ''
            }`}
            onClick={() => setFilter('correct')}
          >
            Acertos ({totalAcertos})
          </button>
        </div>

        {filteredQuestions.length > 0 && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={toggleAllVisible}
          >
            {allVisibleOpen ? 'Recolher todas' : 'Expandir todas'}
          </button>
        )}
      </div>

      {filteredQuestions.length === 0 ? (
        <p className="result-summary__desc">
          Nenhuma questão nesta categoria de filtro.
        </p>
      ) : (
        <div className="review-list">
          {filteredQuestions.map((item) => {
            const isOpen = openIds.has(item.id)
            const eixo = eixosPorId[item.eixo]
            const isHistoriography =
              item.tipoTextoBase &&
              item.tipoTextoBase.toLowerCase().includes('historiografia')
            const panelId = `review-panel-${item.id}`

            return (
              <article key={item.id} className="review-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleQuestion(item.id)}
                >
                  <div className="accordion-trigger__main">
                    <div className="accordion-trigger__top">
                      <span className="accordion-trigger__number">
                        Questão {String(item.numero).padStart(2, '0')}
                      </span>
                      <span
                        className={`accordion-trigger__status ${
                          item.acertou
                            ? 'accordion-trigger__status--correct'
                            : 'accordion-trigger__status--wrong'
                        }`}
                      >
                        {item.acertou ? (
                          <CheckIcon size={13} />
                        ) : (
                          <CloseIcon size={13} />
                        )}
                        {item.acertou ? 'Acertou' : 'Revisar'}
                      </span>
                      <span className="accordion-trigger__axis">
                        {eixo?.nomeCurto ?? item.eixo}
                      </span>
                    </div>
                    <span className="accordion-trigger__title">
                      {item.tema} · {item.periodo}
                    </span>
                  </div>

                  <ChevronDownIcon
                    className={`accordion-trigger__chevron ${
                      isOpen ? 'accordion-trigger__chevron--open' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div id={panelId} className="review-item__panel">
                    <div className="review-item__codes">
                      {item.habilidadeBncc && (
                        <div className="review-item__enem">
                          <strong>BNCC:</strong> {item.habilidadeBncc}
                        </div>
                      )}
                      {item.competenciaEnem && (
                        <div className="review-item__enem">
                          <strong>ENEM:</strong> {item.competenciaEnem}
                        </div>
                      )}
                    </div>

                    <div className="quiz-meta">
                      {item.origemTag && (
                        <span className="source-badge source-badge--track">
                          {item.origemTag}
                        </span>
                      )}
                      <span
                        className={`source-badge ${
                          isHistoriography
                            ? 'source-badge--historiography'
                            : 'source-badge--primary'
                        }`}
                      >
                        {item.tipoTextoBase}
                      </span>
                    </div>

                    <QuestionStimulus questao={item} compact />

                    <p className="review-item__stem">{item.enunciado}</p>

                    <ul className="review-alternatives">
                      {item.alternativas.map((alt) => {
                        const isCorrect = alt.letra === item.gabarito
                        const isPicked = alt.letra === item.respostaAluno
                        const isWrongPicked = isPicked && !isCorrect

                        return (
                          <li
                            key={alt.letra}
                            className={`review-alt ${
                              isCorrect ? 'review-alt--correct' : ''
                            } ${
                              isWrongPicked ? 'review-alt--wrong-picked' : ''
                            }`}
                          >
                            <div className="review-alt__header">
                              <span className="review-alt__letter">
                                ({alt.letra})
                              </span>
                              <span className="review-alt__text">{alt.texto}</span>
                            </div>

                            {(isCorrect || isPicked) && (
                              <div className="review-alt__tags">
                                {isCorrect && (
                                  <span className="review-alt__tag review-alt__tag--correct">
                                    Gabarito
                                  </span>
                                )}
                                {isPicked && (
                                  <span
                                    className={`review-alt__tag ${
                                      isCorrect
                                        ? 'review-alt__tag--picked-ok'
                                        : 'review-alt__tag--picked'
                                    }`}
                                  >
                                    Sua escolha
                                  </span>
                                )}
                                {isWrongPicked && item.padraoErroIdentificado && (
                                  <span className="review-alt__tag review-alt__tag--pattern">
                                    Padrão de erro: {item.padraoErroIdentificado}
                                  </span>
                                )}
                              </div>
                            )}

                            <p className="review-alt__comment">
                              {alt.comentario}
                            </p>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="synthesis-box">
                      <div>
                        <span className="source-badge source-badge--synthesis">
                          Síntese didática
                        </span>
                      </div>
                      <p className="synthesis-box__text">
                        {item.sinteseDidatica}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
