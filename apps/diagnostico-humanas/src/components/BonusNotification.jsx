import { useEffect, useState } from 'react'
import { CloseIcon, WhatsAppIcon } from './Icons.jsx'
import '../styles/notification.css'

export function BonusNotification({
  diagnostic,
  audienceRole,
  diagnosticMeta,
  whatsappUrl,
  focusMode,
  reducedMotion,
}) {
  const [triggered, setTriggered] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (focusMode || triggered || dismissed) return undefined

    const timerId = window.setTimeout(() => {
      setTriggered(true)
    }, 14000)

    function handleScroll() {
      if (window.scrollY > 340) {
        setTriggered(true)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.clearTimeout(timerId)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [focusMode, triggered, dismissed])

  if (focusMode || dismissed || !triggered) {
    return null
  }

  const allMastered = diagnostic.acertos === diagnostic.totalQuestoes
  const message =
    audienceRole === 'responsavel'
      ? `Receba pelo WhatsApp a devolutiva gratuita de 15 min + orientação prática de rotina semanal para ${diagnosticMeta.shortTrack}.`
      : allMastered
        ? `Desbloqueado: envie seu diagnóstico no WhatsApp e receba a devolutiva gratuita de 15 min + dicas para elevar o ritmo em questões avançadas.`
        : `Desbloqueado: envie seu diagnóstico no WhatsApp e receba a devolutiva gratuita de 15 min + 3 questões comentadas para destravar ${diagnostic.gargaloPrioritario.titulo}.`

  return (
    <aside
      className={`bonus-notification ${
        reducedMotion ? 'bonus-notification--static' : ''
      }`.trim()}
      role="complementary"
      aria-label="Bônus desbloqueado do diagnóstico"
    >
      <div className="bonus-notification__header">
        <span className="bonus-notification__badge">
          Bônus desbloqueado · {diagnosticMeta.code}
        </span>
        <button
          type="button"
          className="bonus-notification__close"
          onClick={() => setDismissed(true)}
          aria-label="Fechar notificação de bônus"
          title="Fechar"
        >
          <CloseIcon size={15} />
        </button>
      </div>

      <p className="bonus-notification__body">{message}</p>

      <p className="bonus-notification__validity">
        Envie até <strong>{diagnosticMeta.validUntilLabel}</strong> · sujeito à
        agenda semanal da devolutiva
      </p>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp btn--full bonus-notification__cta"
      >
        <WhatsAppIcon size={16} />
        Resgatar devolutiva no WhatsApp
      </a>
    </aside>
  )
}
