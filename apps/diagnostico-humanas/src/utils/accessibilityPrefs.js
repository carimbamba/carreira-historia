/**
 * Gerenciamento de preferências visuais, de leitura e neurodivergência
 * persistidas localmente no navegador (sem rastreamento externo).
 */
export const A11Y_STORAGE_KEY = 'diagnostico-humanas:a11y-v2'

export const DEFAULT_A11Y_PREFS = {
  theme: 'light',
  textScale: 'normal',
  dyslexiaFont: false,
  warmPaper: false,
  focusMode: false,
  readingRuler: false,
  reducedMotion: false,
}

export const NEURODIVERGENT_PRESET = {
  textScale: 'large',
  dyslexiaFont: true,
  warmPaper: true,
  focusMode: true,
  readingRuler: false,
  reducedMotion: true,
}

export function getInitialA11yPrefs() {
  const prefersDark =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const base = {
    ...DEFAULT_A11Y_PREFS,
    theme: prefersDark ? 'dark' : 'light',
    reducedMotion: prefersReducedMotion,
  }

  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY)
    if (!raw) return base
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return base

    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      textScale: ['normal', 'large', 'xlarge'].includes(parsed.textScale)
        ? parsed.textScale
        : 'normal',
      dyslexiaFont: Boolean(parsed.dyslexiaFont),
      warmPaper: Boolean(parsed.warmPaper),
      focusMode: Boolean(parsed.focusMode),
      readingRuler: Boolean(parsed.readingRuler),
      reducedMotion: Boolean(parsed.reducedMotion),
    }
  } catch {
    return base
  }
}

export function saveA11yPrefs(prefs) {
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // Ignora bloqueio de localStorage em navegação privada restrita
  }
}

export function countActiveNeuroPrefs(prefs) {
  let count = 0
  if (prefs.textScale !== 'normal') count += 1
  if (prefs.dyslexiaFont) count += 1
  if (prefs.warmPaper) count += 1
  if (prefs.focusMode) count += 1
  if (prefs.readingRuler) count += 1
  if (prefs.reducedMotion) count += 1
  return count
}
