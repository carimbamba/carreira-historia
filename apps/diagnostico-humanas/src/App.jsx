import { useEffect, useMemo, useState } from 'react'
import { TextSizeIcon } from './components/Icons.jsx'
import { LandingScreen } from './components/LandingScreen.jsx'
import { QuizScreen } from './components/QuizScreen.jsx'
import { ResultDashboard } from './components/ResultDashboard.jsx'
import { professorConfig } from './config/professor.js'
import { QUESTOES } from './data/questoes.js'
import { computeDiagnostic } from './utils/diagnosticEngine.js'

const INCLUSIVE_MODE_STORAGE_KEY = 'diagnostico-humanas:inclusive-mode'

function readInitialInclusiveMode() {
  try {
    return window.localStorage.getItem(INCLUSIVE_MODE_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function scrollTopSmooth() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function App() {
  const [screen, setScreen] = useState('landing')
  const [studentName, setStudentName] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [inclusiveMode, setInclusiveMode] = useState(readInitialInclusiveMode)

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INCLUSIVE_MODE_STORAGE_KEY,
        String(inclusiveMode),
      )
    } catch {
      // Ignora indisponibilidade de storage em navegação privada restrita
    }
  }, [inclusiveMode])

  const diagnostic = useMemo(() => {
    if (screen !== 'result') return null
    return computeDiagnostic(QUESTOES, answers)
  }, [screen, answers])

  function handleStartQuiz() {
    setCurrentIndex(0)
    setScreen('quiz')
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
    if (currentIndex >= QUESTOES.length - 1) {
      setScreen('result')
      scrollTopSmooth()
      return
    }
    setCurrentIndex((prev) => prev + 1)
    scrollTopSmooth()
  }

  function handleRestart() {
    setAnswers({})
    setCurrentIndex(0)
    setScreen('landing')
    scrollTopSmooth()
  }

  const currentQuestion = QUESTOES[currentIndex]

  return (
    <div className={`app-root ${inclusiveMode ? 'app-root--inclusive' : ''}`}>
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
                História &amp; Humanas · ENEM
              </span>
            </div>
          </div>

          <div className="app-header__actions">
            <button
              type="button"
              className={`btn btn-ghost btn-inclusive ${
                inclusiveMode ? 'btn-inclusive--active' : ''
              }`}
              aria-pressed={inclusiveMode}
              onClick={() => setInclusiveMode((prev) => !prev)}
              title="Ajustar espaçamento, fonte e destaque do comando para leitura inclusiva"
            >
              <TextSizeIcon />
              <span>Leitura inclusiva</span>
            </button>

            {screen === 'quiz' && (
              <>
                <span className="app-header__counter">
                  {String(currentIndex + 1).padStart(2, '0')}/
                  {String(QUESTOES.length).padStart(2, '0')}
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
      </header>

      <main className="app-shell">
        {screen === 'landing' && (
          <LandingScreen
            studentName={studentName}
            onStudentNameChange={setStudentName}
            onStart={handleStartQuiz}
          />
        )}

        {screen === 'quiz' && currentQuestion && (
          <QuizScreen
            questao={currentQuestion}
            currentIndex={currentIndex}
            totalQuestoes={QUESTOES.length}
            selectedOption={answers[currentQuestion.id] ?? null}
            onSelectOption={handleSelectOption}
            onPrev={handlePrevQuestion}
            onNext={handleNextQuestion}
          />
        )}

        {screen === 'result' && diagnostic && (
          <ResultDashboard
            diagnostic={diagnostic}
            studentName={studentName}
            onRestart={handleRestart}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>
          {professorConfig.nome} · WhatsApp {professorConfig.whatsappExibicao}
        </span>
        <span>Matriz de Referência de Ciências Humanas · ENEM</span>
      </footer>
    </div>
  )
}

export default App
