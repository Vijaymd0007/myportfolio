import { useEffect, useRef } from 'react'
import { FINE, REDUCED } from '../env'

export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null)
  const on = FINE && !REDUCED
  useEffect(() => {
    if (!on) return
    let cx = 0, cy = 0, rx = 0, ry = 0, raf
    const move = (e) => { cx = e.clientX; cy = e.clientY; dot.current.style.transform = `translate3d(${cx}px,${cy}px,0)` }
    const tick = () => { rx += (cx - rx) * 0.18; ry += (cy - ry) * 0.18; ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`; raf = requestAnimationFrame(tick) }
    const over = (e) => {
      const t = e.target.closest('[data-cursor]'), r = ring.current.classList
      if (t) { label.current.textContent = t.getAttribute('data-cursor'); r.add('big'); r.remove('sm') }
      else { r.remove('big'); r.toggle('sm', !!e.target.closest('a,button')) }
    }
    addEventListener('pointermove', move); document.addEventListener('pointerover', over); raf = requestAnimationFrame(tick)
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerover', over); cancelAnimationFrame(raf) }
  }, [on])
  if (!on) return null
  return (
    <div className="cur" aria-hidden="true">
      <div className="dot" ref={dot} />
      <div className="ring" ref={ring}><span ref={label} /></div>
    </div>
  )
}
