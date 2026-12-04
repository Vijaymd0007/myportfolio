import { FINE, REDUCED } from '../env'
export default function useMagnet() {
  if (!FINE || REDUCED) return {}
  return {
    onPointerMove: (e) => { const el = e.currentTarget, r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)` },
    onPointerLeave: (e) => { e.currentTarget.style.transform = '' },
  }
}
