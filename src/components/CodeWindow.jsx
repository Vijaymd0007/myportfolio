import { useEffect, useState } from 'react'
import { CODE } from '../data'
import { FINE, REDUCED } from '../env'

const TOTAL = CODE.reduce((a, l) => a + l.reduce((b, s) => b + s[0].length, 0) + 1, 0)
const FULL = CODE.map((l) => l.map((s) => s[0]).join('')).join('\n')

// A code editor that types out a short profile, pauses, then types it again.
export default function CodeWindow() {
  const [n, setN] = useState(REDUCED ? TOTAL : 0)
  useEffect(() => {
    if (REDUCED) return
    let i = 0, id
    const start = setTimeout(() => {
      id = setInterval(() => { i = i > TOTAL + 90 ? 0 : i + 1; setN(Math.min(i, TOTAL)) }, 34)
    }, 1500)
    return () => { clearTimeout(start); clearInterval(id) }
  }, [])

  let left = n, lastWithText = 0
  const lines = CODE.map((line, li) => {
    const segs = []
    for (const [t, c] of line) {
      if (left <= 0) break
      const part = t.slice(0, left); left -= part.length
      segs.push(<span key={segs.length} className={c}>{part}</span>)
    }
    left -= 1
    if (segs.length) lastWithText = li
    return segs
  })

  const tilt = FINE && !REDUCED ? {
    onPointerMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      e.currentTarget.firstChild.style.transform = `rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`
    },
    onPointerLeave: (e) => { e.currentTarget.firstChild.style.transform = '' },
  } : {}

  return (
    <div className="cw-wrap" {...tilt}>
      <div className="cw">
        <div className="cw-bar"><i /><i /><i /><span>vijay.js</span></div>
        <pre aria-label={FULL}>
          {lines.map((segs, li) => <div className="cl" key={li} aria-hidden="true">{segs}{li === lastWithText && <b className="caret" />}</div>)}
        </pre>
      </div>
      <span className="badge b1" aria-hidden="true">React</span>
      <span className="badge b2" aria-hidden="true">Node.js</span>
      <span className="badge b3" aria-hidden="true">MongoDB</span>
    </div>
  )
}
