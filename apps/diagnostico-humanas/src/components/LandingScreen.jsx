import { professorConfig } from '../config/professor.js'
import { EIXOS } from '../data/eixos.js'
import { getTrackSummary } from '../data/questoes.js'
import { SERIES, SERIES_POR_ID } from '../data/series.js'
import { ArrowRightIcon, BookIcon, ClockIcon } from './Icons.jsx'
import '../styles/landing.css'

export function LandingScreen({
  studentName,
  onStudentNameChange,
  audienceRole,
  onAudienceRoleChange,
  serieId,
  onSerieChange,
  incluirIF,
  onToggleIF,
  incluirUECE,
  onToggleUECE,
  onStart,
}) {
  const serieAtual = SERIES_POR_ID[serieId] ?? SERIES_POR_ID['3-em']
  const trackSummary = getTrackSummary({ serieId, incluirIF, incluirUECE })
  const seriesFundamental = SERIES.filter((s) => s.nivel === 'fundamental')
  const seriesMedio = SERIES.filter((s) => s.nivel === 'medio')

  function handleSubmit(event) {
    event.preventDefault()
    onStart()
  }

  return (
    <section className="landing" aria-labelledby="landing-title">
      <div className="landing-hero">
        <span className="eyebrow">
          Avaliação diagnóstica · {serieAtual.bnccLabel}
        </span>
        <h1 id="landing-title" className="landing-hero__title">
          Descubra em 5 minutos onde você perde pontos em História e Ciências
          Humanas
        </h1>
        <p className="landing-hero__lead">
          Escolha a série escolar do estudante (do 6º ano ao 3º ano / ENEM),
          resolva 8 questões com fontes históricas, imagens e tabelas
          alinhadas à BNCC e receba o mapa de competências com revisão
          comentada.
        </p>

        <ul className="landing-meta" aria-label="Características do diagnóstico">
          <li className="landing-meta__chip">
            <BookIcon />8 questões multimodais
          </li>
          <li className="landing-meta__chip">
            <ClockIcon />
            ~5 minutos
          </li>
          <li className="landing-meta__chip">BNCC + IF + UECE + ENEM</li>
          <li className="landing-meta__chip">Leitura acessível</li>
        </ul>
      </div>

      <form className="editorial-card landing-start-card" onSubmit={handleSubmit}>
        <div className="field-group">
          <span className="field-group__label">Quem está realizando?</span>
          <div
            className="role-toggle"
            role="group"
            aria-label="Quem está acessando o diagnóstico"
          >
            <button
              type="button"
              className={`role-toggle__btn ${
                audienceRole === 'estudante' ? 'role-toggle__btn--active' : ''
              }`}
              aria-pressed={audienceRole === 'estudante'}
              onClick={() => onAudienceRoleChange('estudante')}
            >
              Sou estudante
            </button>
            <button
              type="button"
              className={`role-toggle__btn ${
                audienceRole === 'responsavel' ? 'role-toggle__btn--active' : ''
              }`}
              aria-pressed={audienceRole === 'responsavel'}
              onClick={() => onAudienceRoleChange('responsavel')}
            >
              Sou pai / mãe / responsável
            </button>
          </div>
        </div>

        <div className="field-group">
          <span className="field-group__label">
            Série escolar {audienceRole === 'responsavel' ? 'do estudante' : ''}
          </span>

          <div className="grade-groups">
            <div className="grade-group">
              <span className="grade-group__title">
                Ensino Fundamental II (BNCC)
              </span>
              <div
                className="grade-pills"
                role="radiogroup"
                aria-label="Séries do Ensino Fundamental II"
              >
                {seriesFundamental.map((serie) => {
                  const selected = serie.id === serieId
                  return (
                    <button
                      key={serie.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`grade-pill ${
                        selected ? 'grade-pill--active' : ''
                      }`}
                      onClick={() => onSerieChange(serie.id)}
                    >
                      {serie.rotulo}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grade-group">
              <span className="grade-group__title">
                Ensino Médio e Vestibulares (BNCC / ENEM)
              </span>
              <div
                className="grade-pills"
                role="radiogroup"
                aria-label="Séries do Ensino Médio"
              >
                {seriesMedio.map((serie) => {
                  const selected = serie.id === serieId
                  return (
                    <button
                      key={serie.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`grade-pill ${
                        selected ? 'grade-pill--active' : ''
                      }`}
                      onClick={() => onSerieChange(serie.id)}
                    >
                      {serie.rotulo}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <p className="grade-selected-summary">
            <strong>Trilha selecionada:</strong> {trackSummary} —{' '}
            {serieAtual.resumo}
          </p>
        </div>

        {serieAtual.permiteIF && (
          <label className="track-option-box">
            <input
              type="checkbox"
              className="track-option-box__checkbox"
              checked={incluirIF}
              onChange={(event) => onToggleIF(event.target.checked)}
            />
            <span className="track-option-box__content">
              <strong>
                Incluir questões de Institutos Federais (IFCE e outros IFs)
              </strong>
              <small>
                Substitui 4 questões por itens no estilo das seleções de Ensino
                Médio Integrado dos IFs (incluindo Ceará e Rede Federal), caso a
                prova do instituto escolhido cobre Ciências Humanas.
              </small>
            </span>
          </label>
        )}

        {serieAtual.permiteUECE && (
          <label className="track-option-box">
            <input
              type="checkbox"
              className="track-option-box__checkbox"
              checked={incluirUECE}
              onChange={(event) => onToggleUECE(event.target.checked)}
            />
            <span className="track-option-box__content">
              <strong>
                Incluir questões no padrão UECE (Vestibular Estadual do Ceará)
              </strong>
              <small>
                Integra 4 questões autorais no estilo UECE (com História do
                Ceará, historiografia crítica e análise documental) às 4 questões
                da série selecionada.
              </small>
            </span>
          </label>
        )}

        <div className="field-group">
          <label htmlFor="student-name" className="field-group__label">
            {audienceRole === 'responsavel'
              ? 'Nome do responsável ou do estudante'
              : 'Seu nome'}{' '}
            <span className="field-group__hint">(opcional)</span>
          </label>
          <input
            id="student-name"
            type="text"
            className="text-input"
            value={studentName}
            onChange={(event) => onStudentNameChange(event.target.value)}
            placeholder={
              audienceRole === 'responsavel'
                ? 'Ex.: Ana Paula (mãe do Lucas)'
                : 'Ex.: Mariana Souza'
            }
            maxLength={60}
            autoComplete="name"
          />
        </div>

        <button type="submit" className="btn btn-primary btn--full">
          Iniciar diagnóstico ({serieAtual.rotulo})
          <ArrowRightIcon />
        </button>

        <p className="landing-start-card__note">
          Gratuito e sem cadastro obrigatório. Ao concluir, você libera o
          Caderno de Revisão em PDF A4 (com mapa mental e linha do tempo) e
          pode enviar seu resultado pelo WhatsApp para agendar uma devolutiva
          gratuita de 15 minutos.
        </p>
      </form>

      <div>
        <h2 className="section-heading">O que o diagnóstico avalia</h2>
        <div className="axes-grid">
          {EIXOS.map((eixo, index) => (
            <article key={eixo.id} className="axis-preview-card">
              <span className="axis-preview-card__index">
                Eixo 0{index + 1} · 2 questões
              </span>
              <h3 className="axis-preview-card__title">{eixo.nome}</h3>
              <p className="axis-preview-card__desc">{eixo.descricao}</p>
            </article>
          ))}
        </div>
      </div>

      <aside className="professor-card" aria-label="Apresentação do professor">
        <div className="professor-card__header">
          <div className="professor-card__avatar" aria-hidden="true">
            {professorConfig.iniciais}
          </div>
          <div className="professor-card__identity">
            <strong className="professor-card__name">
              {professorConfig.nome}
            </strong>
            <span className="professor-card__role">
              {professorConfig.titulo}
            </span>
            <span className="professor-card__specialty">
              {professorConfig.especialidade}
            </span>
          </div>
        </div>
        <p className="professor-card__bio">{professorConfig.miniBio}</p>
      </aside>

      <details className="methodology-details">
        <summary className="methodology-details__summary">
          Bastidores pedagógicos, acessibilidade e arquitetura (para escolas,
          famílias e recrutadores)
        </summary>
        <div className="methodology-details__body">
          <p>
            <strong>Cobertura BNCC, IFs, UECE e ENEM:</strong> banco autoral
            segmentado do 6º ano do Fundamental II ao 3º ano do Ensino Médio,
            com trilhas opcionais para seleções de Institutos Federais (IFCE e
            Rede Federal) no 9º ano e vestibular da UECE no Ensino Médio.
          </p>
          <p>
            <strong>Multimodalidade e rigor histórico:</strong> combina pinturas
            e fotografias históricas verificadas em domínio público (com
            descrição acessível em texto), linhas do tempo, tabelas, comparação
            de narrativas e fontes primárias oficiais.
          </p>
          <p>
            <strong>Acessibilidade neurodivergente real:</strong> painel
            dedicado com perfil de 1 clique (TDAH, Dislexia e TEA), leitura em
            voz alta via Web Speech API, opção de riscar distratores, régua guia
            de leitura, papel anti-ofuscamento, modo escuro e redução de
            animações.
          </p>
          <p>
            <strong>Arquitetura:</strong> aplicação React + Vite + CSS puro,
            cálculo 100% client-side, responsiva (360px+) e pronta para
            impressão/PDF A4.
          </p>
        </div>
      </details>
    </section>
  )
}
