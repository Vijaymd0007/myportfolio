import { useEffect, useState } from 'react'
import { REDUCED, clamp } from '../env'

export default function Loader() {
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(REDUCED)
  useEffect(() => {
    if (REDUCED) return
    let raf, t1, t2
    const t0 = performance.now()
    const end = () => { setDone(true); t2 = setTimeout(() => setGone(true), 1000) }
    const step = (t) => {
      const p = clamp((t - t0) / 1100, 0, 1)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(step); else t1 = setTimeout(end, 150)
    }
    raf = requestAnimationFrame(step)
    const failsafe = setTimeout(end, 2600)
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); clearTimeout(failsafe) }
  }, [])
  if (gone) return null
  return (
    <div className={`loader${done ? ' done' : ''}`} aria-hidden="true">
      <span className="mono">booting vijay.dev</span>
      <b>{n}</b>
    </div>
  )
}
