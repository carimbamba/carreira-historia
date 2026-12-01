import { professorConfig } from '../config/professor.js'
import { EIXOS } from '../data/eixos.js'
import { ArrowRightIcon, BookIcon, ClockIcon } from './Icons.jsx'
import '../styles/landing.css'

export function LandingScreen({ studentName, onStudentNameChange, onStart }) {
  function handleSubmit(event) {
    event.preventDefault()
    onStart()
  }

  return (
    <section className="landing" aria-labelledby="landing-title">
      <div className="landing-hero">
        <span className="eyebrow">Avaliação diagnóstica · ENEM</span>
        <h1 id="landing-title" className="landing-hero__title">
          Descubra em 5 minutos onde você perde pontos em História e Humanas no ENEM
        </h1>
        <p className="landing-hero__lead">
          Responda a 8 questões autorais com fontes históricas reais, receba um
          mapeamento imediato por eixo cognitivo e revise cada alternativa comentada.
        </p>

        <ul className="landing-meta" aria-label="Características do diagnóstico">
          <li className="landing-meta__chip">
            <BookIcon />8 questões autorais
          </li>
          <li className="landing-meta__chip">
            <ClockIcon />
            ~5 minutos
          </li>
          <li className="landing-meta__chip">4 eixos do ENEM</li>
          <li className="landing-meta__chip">Revisão comentada</li>
        </ul>
      </div>

      <form className="editorial-card landing-start-card" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="student-name" className="field-group__label">
            Seu nome <span className="field-group__hint">(opcional)</span>
          </label>
          <input
            id="student-name"
            type="text"
            className="text-input"
            value={studentName}
            onChange={(event) => onStudentNameChange(event.target.value)}
            placeholder="Ex.: Mariana Souza"
            maxLength={60}
            autoComplete="name"
          />
        </div>

        <button type="submit" className="btn btn-primary btn--full">
          Iniciar diagnóstico
          <ArrowRightIcon />
        </button>

        <p className="landing-start-card__note">
          Sem cadastro obrigatório e sem custo. Ao final, você pode enviar seu
          relatório para agendar uma devolutiva gratuita de 15 minutos.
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
          Bastidores pedagógicos e técnicos (para escolas, famílias e recrutadores)
        </summary>
        <div className="methodology-details__body">
          <p>
            <strong>Matriz ENEM e rigor documental:</strong> as 8 questões
            foram estruturadas sobre as Competências C1, C3, C4 e C5 da Matriz
            de Referência de Ciências Humanas do ENEM, separando explicitamente{' '}
            <em>Fonte primária</em>, <em>Historiografia</em> e{' '}
            <em>Síntese didática</em>.
          </p>
          <p>
            <strong>Diagnóstico de padrão de erro:</strong> além da pontuação por
            eixo cognitivo, cada distrator mapeia o tipo de equívoco cometido
            (<em>Anacronismo</em>, <em>Leitura parcial da fonte</em>,{' '}
            <em>Inversão de processo histórico</em> ou{' '}
            <em>Senso comum / distorção conceitual</em>).
          </p>
          <p>
            <strong>Leitura inclusiva:</strong> o botão no topo ativa tipografia
            ampliada, entrelinha confortável e destaque visual no comando da
            questão, inspirado na prática de acompanhamento individualizado de
            estudantes neurodivergentes.
          </p>
          <p>
            <strong>Arquitetura:</strong> aplicação web em React + Vite + CSS
            puro, cálculo 100% no cliente (zero backend), responsiva a partir de
            360px e preparada para exportação em PDF A4.
          </p>
        </div>
      </details>
    </section>
  )
}
