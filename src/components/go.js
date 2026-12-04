import { REDUCED } from '../env'
export const go = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const behavior = REDUCED ? 'auto' : 'smooth'
  // The footer is a fixed "curtain" layer on large screens, so scroll to the very bottom to reveal it.
  if (getComputedStyle(el).position === 'fixed') window.scrollTo({ top: document.documentElement.scrollHeight, behavior })
  else el.scrollIntoView({ behavior, block: 'start' })
}
