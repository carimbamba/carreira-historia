import { useEffect, useMemo, useState } from 'react'
import { AccessibilityPanel } from './components/AccessibilityPanel.jsx'
import { BackToTop } from './components/BackToTop.jsx'
import { MoonIcon, SlidersIcon, SunIcon } from './components/Icons.jsx'
import { LandingScreen } from './components/LandingScreen.jsx'
import { QuizScreen } from './components/QuizScreen.jsx'
import { ReadingRuler } from './components/ReadingRuler.jsx'
import { ResultDashboard } from './components/ResultDashboard.jsx'
import { professorConfig } from './config/professor.js'
import { buildQuestionSet, getTrackSummary } from './data/questoes.js'
import {
  countActiveNeuroPrefs,
  getInitialA11yPrefs,
  saveA11yPrefs,
} from './utils/accessibilityPrefs.js'
import { computeDiagnostic } from './utils/diagnosticEngine.js'

function App() {
  const [screen, setScreen] = useState('landing')
  const [studentName, setStudentName] = useState('')
  const [audienceRole, setAudienceRole] = useState('estudante')
  const [serieId, setSerieId] = useState('3-em')
  const [incluirIF, setIncluirIF] = useState(false)
  const [incluirUECE, setIncluirUECE] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [completedAt, setCompletedAt] = useState(null)
  const [a11yPrefs, setA11yPrefs] = useState(getInitialA11yPrefs)
  const [a11yOpen, setA11yOpen] = useState(false)

  useEffect(() => {
    saveA11yPrefs(a11yPrefs)
    const root = document.documentElement
    root.setAttribute('data-theme', a11yPrefs.theme)
    root.setAttribute('data-text-scale', a11yPrefs.textScale)
    root.setAttribute('data-dyslexia-font', String(a11yPrefs.dyslexiaFont))
    root.setAttribute('data-warm-paper', String(a11yPrefs.warmPaper))
    root.setAttribute('data-focus-mode', String(a11yPrefs.focusMode))
    root.setAttribute('data-reduced-motion', String(a11yPrefs.reducedMotion))
  }, [a11yPrefs])

  const questoes = useMemo(
    () => buildQuestionSet({ serieId, incluirIF, incluirUECE }),
    [serieId, incluirIF, incluirUECE],
  )

  const trackSummary = useMemo(
    () => getTrackSummary({ serieId, incluirIF, incluirUECE }),
    [serieId, incluirIF, incluirUECE],
  )

  const diagnostic = useMemo(() => {
    if (screen !== 'result') return null
    return computeDiagnostic(questoes, answers)
  }, [screen, questoes, answers])

  const activeNeuroCount = countActiveNeuroPrefs(a11yPrefs)

  function scrollTopSmooth() {
    window.scrollTo({
      top: 0,
      behavior: a11yPrefs.reducedMotion ? 'auto' : 'smooth',
    })
  }

  function handleChangeSerie(nextSerieId) {
    setSerieId(nextSerieId)
    if (nextSerieId !== '9-ano') setIncluirIF(false)
    if (!['1-em', '2-em', '3-em'].includes(nextSerieId)) setIncluirUECE(false)
  }

  function handleStartQuiz() {
    setAnswers({})
    setCompletedAt(null)
    setCurrentIndex(0)
    setScreen('quiz')
    setA11yOpen(false)
    scrollTopSmooth()
  }

  function handleSelectOption(questaoId, letra) {
    setAnswers((prev) => ({
      ...prev,
      [questaoId]: letra,
    }))
  }

  function handlePrevQuestion() {
    if (currentIndex === 0) {
      setScreen('landing')
      scrollTopSmooth()
      return
    }
    setCurrentIndex((prev) => prev - 1)
    scrollTopSmooth()
  }

  function handleNextQuestion() {
    if (currentIndex >= questoes.length - 1) {
      setCompletedAt(new Date())
      setScreen('result')
      scrollTopSmooth()
      return
    }
    setCurrentIndex((prev) => prev + 1)
    scrollTopSmooth()
  }

  function handleRestart() {
    setAnswers({})
    setCompletedAt(null)
    setCurrentIndex(0)
    setScreen('landing')
    scrollTopSmooth()
  }

  const currentQuestion = questoes[currentIndex]

  return (
    <div
      className={`app-root ${
        a11yPrefs.focusMode ? 'app-root--focus' : ''
      } ${a11yPrefs.dyslexiaFont ? 'app-root--dyslexia' : ''}`}
    >
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <ReadingRuler enabled={a11yPrefs.readingRuler} />

      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-brand">
            <span className="app-brand__mark" aria-hidden="true">
              DH
            </span>
            <div className="app-brand__text">
              <span className="app-brand__title">
                Diagnóstico de Ciências Humanas
              </span>
              <span className="app-brand__subtitle">
                História &amp; Humanas · BNCC, IF, UECE &amp; ENEM
              </span>
            </div>
          </div>

          <div className="app-header__actions">
            <button
              type="button"
              className="btn btn-ghost btn-icon-toggle"
              aria-label={
                a11yPrefs.theme === 'dark'
                  ? 'Alternar para modo claro'
                  : 'Alternar para modo escuro'
              }
              aria-pressed={a11yPrefs.theme === 'dark'}
              onClick={() =>
                setA11yPrefs((prev) => ({
                  ...prev,
                  theme: prev.theme === 'dark' ? 'light' : 'dark',
                }))
              }
              title={
                a11yPrefs.theme === 'dark' ? 'Modo claro' : 'Modo escuro'
              }
            >
              {a11yPrefs.theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              <span className="btn-label-desktop">
                {a11yPrefs.theme === 'dark' ? 'Claro' : 'Escuro'}
              </span>
            </button>

            <button
              type="button"
              data-a11y-trigger="true"
              className={`btn btn-ghost btn-inclusive ${
                activeNeuroCount > 0 ? 'btn-inclusive--active' : ''
              }`}
              aria-expanded={a11yOpen}
              onClick={() => setA11yOpen((prev) => !prev)}
            >
              <SlidersIcon />
              <span>Acessibilidade</span>
              {activeNeuroCount > 0 && (
                <span className="a11y-badge-count">{activeNeuroCount}</span>
              )}
            </button>

            {screen === 'quiz' && (
              <>
                <span className="app-header__counter">
                  {String(currentIndex + 1).padStart(2, '0')}/
                  {String(questoes.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setScreen('landing')
                    scrollTopSmooth()
                  }}
                >
                  Sair
                </button>
              </>
            )}

            {screen === 'result' && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleRestart}
              >
                Refazer
              </button>
            )}
          </div>
        </div>

        <div className="app-header__panel-anchor">
          <AccessibilityPanel
            isOpen={a11yOpen}
            prefs={a11yPrefs}
            onUpdatePrefs={setA11yPrefs}
            onClose={() => setA11yOpen(false)}
          />
        </div>
      </header>

      <div className="sr-only" aria-live="polite">
        {screen === 'quiz' && currentQuestion
          ? `Questão ${currentIndex + 1} de ${questoes.length}: ${currentQuestion.tema}`
          : screen === 'result' && diagnostic
            ? `Diagnóstico concluído: ${diagnostic.acertos} de ${diagnostic.totalQuestoes} acertos.`
            : ''}
      </div>

      <main id="main-content" className="app-shell" tabIndex={-1}>
        {screen === 'landing' && (
          <LandingScreen
            studentName={studentName}
            onStudentNameChange={setStudentName}
            audienceRole={audienceRole}
            onAudienceRoleChange={setAudienceRole}
            serieId={serieId}
            onSerieChange={handleChangeSerie}
            incluirIF={incluirIF}
            onToggleIF={setIncluirIF}
            incluirUECE={incluirUECE}
            onToggleUECE={setIncluirUECE}
            onStart={handleStartQuiz}
          />
        )}

        {screen === 'quiz' && currentQuestion && (
          <QuizScreen
            questao={currentQuestion}
            currentIndex={currentIndex}
            totalQuestoes={questoes.length}
            selectedOption={answers[currentQuestion.id] ?? null}
            focusMode={a11yPrefs.focusMode}
            onSelectOption={handleSelectOption}
            onPrev={handlePrevQuestion}
            onNext={handleNextQuestion}
          />
        )}

        {screen === 'result' && diagnostic && (
          <ResultDashboard
            diagnostic={diagnostic}
            studentName={studentName}
            audienceRole={audienceRole}
            serieId={serieId}
            incluirIF={incluirIF}
            incluirUECE={incluirUECE}
            trackSummary={trackSummary}
            completedAt={completedAt}
            focusMode={a11yPrefs.focusMode}
            reducedMotion={a11yPrefs.reducedMotion}
            onRestart={handleRestart}
          />
        )}
      </main>

      <BackToTop reducedMotion={a11yPrefs.reducedMotion} />

      <footer className="app-footer">
        <span>
          {professorConfig.nome} · WhatsApp {professorConfig.whatsappExibicao}
        </span>
        <span>BNCC, Institutos Federais, UECE &amp; ENEM</span>
      </footer>
    </div>
  )
}

export default App
