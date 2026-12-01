import { useEffect, useState } from 'react'

export function ReadingRuler({ enabled }) {
  const [y, setY] = useState(220)

  useEffect(() => {
    if (!enabled) return undefined

    function handleMove(event) {
      if (typeof event.clientY === 'number') {
        setY(event.clientY)
      }
    }

    function handleTouch(event) {
      const touch = event.touches?.[0]
      if (touch && typeof touch.clientY === 'number') {
        setY(touch.clientY)
      }
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('touchmove', handleTouch, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('touchmove', handleTouch)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      className="reading-ruler"
      style={{ top: `${Math.max(16, y - 22)}px` }}
      aria-hidden="true"
    />
  )
}
