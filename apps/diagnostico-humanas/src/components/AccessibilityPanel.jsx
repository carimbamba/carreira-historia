import { useEffect, useRef } from 'react'
import {
  DEFAULT_A11Y_PREFS,
  NEURODIVERGENT_PRESET,
} from '../utils/accessibilityPrefs.js'
import { CloseIcon } from './Icons.jsx'
import '../styles/accessibility.css'

export function AccessibilityPanel({ isOpen, prefs, onUpdatePrefs, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    function handleClickOutside(event) {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        const trigger = event.target.closest('[data-a11y-trigger="true"]')
        if (!trigger) onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  function toggleBool(key) {
    onUpdatePrefs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  function applyNeuroPreset() {
    onUpdatePrefs((prev) => ({
      ...prev,
      ...NEURODIVERGENT_PRESET,
    }))
  }

  function resetDefaults() {
    onUpdatePrefs((prev) => ({
      ...DEFAULT_A11Y_PREFS,
      theme: prev.theme,
    }))
  }

  return (
    <div
      ref={panelRef}
      className="a11y-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="a11y-panel-title"
    >
      <div className="a11y-panel__header">
        <div>
          <h2 id="a11y-panel-title" className="a11y-panel__title">
            Acessibilidade e leitura neurodivergente
          </h2>
          <p className="a11y-panel__subtitle">
            Ajustes pensados para TDAH, dislexia, TEA e conforto visual.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost a11y-panel__close"
          onClick={onClose}
          aria-label="Fechar painel de acessibilidade"
        >
          <CloseIcon size={18} />
        </button>
      </div>

      <div className="a11y-panel__preset">
        <button
          type="button"
          className="btn btn-primary btn--full"
          onClick={applyNeuroPreset}
        >
          Ativar perfil neurodivergente (1 clique)
        </button>
      </div>

      <div className="a11y-group">
        <span className="a11y-group__label">Tamanho e ritmo de leitura</span>
        <div className="a11y-segmented" role="group" aria-label="Tamanho do texto">
          {[
            { id: 'normal', label: 'Normal' },
            { id: 'large', label: 'Grande' },
            { id: 'xlarge', label: 'Extra' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`a11y-segmented__btn ${
                prefs.textScale === opt.id ? 'a11y-segmented__btn--active' : ''
              }`}
              aria-pressed={prefs.textScale === opt.id}
              onClick={() =>
                onUpdatePrefs((prev) => ({ ...prev, textScale: opt.id }))
              }
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="a11y-toggles">
        <li>
          <button
            type="button"
            className={`a11y-toggle ${
              prefs.dyslexiaFont ? 'a11y-toggle--active' : ''
            }`}
            aria-pressed={prefs.dyslexiaFont}
            onClick={() => toggleBool('dyslexiaFont')}
          >
            <span className="a11y-toggle__text">
              <strong>Tipografia de alta legibilidade</strong>
              <small>Espaçamento entre letras, sem itálico em blocos longos</small>
            </span>
            <span className="a11y-toggle__pill">
              {prefs.dyslexiaFont ? 'Ativo' : 'Off'}
            </span>
          </button>
        </li>

        <li>
          <button
            type="button"
            className={`a11y-toggle ${
              prefs.focusMode ? 'a11y-toggle--active' : ''
            }`}
            aria-pressed={prefs.focusMode}
            onClick={() => toggleBool('focusMode')}
          >
            <span className="a11y-toggle__text">
              <strong>Modo Foco no comando (TDAH)</strong>
              <small>Destaca o que a questão pede e reduz estímulos extras</small>
            </span>
            <span className="a11y-toggle__pill">
              {prefs.focusMode ? 'Ativo' : 'Off'}
            </span>
          </button>
        </li>

        <li>
          <button
            type="button"
            className={`a11y-toggle ${
              prefs.warmPaper ? 'a11y-toggle--active' : ''
            }`}
            aria-pressed={prefs.warmPaper}
            onClick={() => toggleBool('warmPaper')}
          >
            <span className="a11y-toggle__text">
              <strong>Papel creme anti-ofuscamento</strong>
              <small>Suaviza o brilho no modo claro para leitura prolongada</small>
            </span>
            <span className="a11y-toggle__pill">
              {prefs.warmPaper ? 'Ativo' : 'Off'}
            </span>
          </button>
        </li>

        <li>
          <button
            type="button"
            className={`a11y-toggle ${
              prefs.readingRuler ? 'a11y-toggle--active' : ''
            }`}
            aria-pressed={prefs.readingRuler}
            onClick={() => toggleBool('readingRuler')}
          >
            <span className="a11y-toggle__text">
              <strong>Régua guia de leitura</strong>
              <small>Faixa sutil que acompanha a linha sob o cursor/toque</small>
            </span>
            <span className="a11y-toggle__pill">
              {prefs.readingRuler ? 'Ativo' : 'Off'}
            </span>
          </button>
        </li>

        <li>
          <button
            type="button"
            className={`a11y-toggle ${
              prefs.reducedMotion ? 'a11y-toggle--active' : ''
            }`}
            aria-pressed={prefs.reducedMotion}
            onClick={() => toggleBool('reducedMotion')}
          >
            <span className="a11y-toggle__text">
              <strong>Reduzir animações</strong>
              <small>Desliga transições visuais para menor sobrecarga sensorial</small>
            </span>
            <span className="a11y-toggle__pill">
              {prefs.reducedMotion ? 'Ativo' : 'Off'}
            </span>
          </button>
        </li>
      </ul>

      <div className="a11y-panel__footer">
        <button type="button" className="btn btn-ghost" onClick={resetDefaults}>
          Restaurar padrão
        </button>
      </div>
    </div>
  )
}
