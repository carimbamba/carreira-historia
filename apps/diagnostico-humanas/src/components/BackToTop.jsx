import { useEffect, useState } from 'react'
import { ArrowUpIcon } from './Icons.jsx'

export function BackToTop({ reducedMotion }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 260)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Voltar para o topo da página"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? 'auto' : 'smooth',
        })
      }
    >
      <ArrowUpIcon size={18} />
      <span className="back-to-top__label">Topo</span>
    </button>
  )
}
