import { useEffect, useRef, useState } from 'react'
import useParticles from '../hooks/useParticles'
import { WORDS, PHRASES } from '../data'
import { REDUCED } from '../env'

const GLYPHS = '!<>-_/[]{}=+*^?#'

export default function Hero() {
  const canvas = useRef(null)
  const api = useParticles(canvas, WORDS)
  const [text, setText] = useState(PHRASES[0])

  useEffect(() => {
    if (REDUCED) return
    let i = 0, raf
    const scramble = (txt) => {
      let f = 0; const n = 24
      const step = () => {
        let o = ''
        for (let k = 0; k < txt.length; k++) o += k < (f / n) * txt.length || txt[k] === ' ' ? txt[k] : GLYPHS[(Math.random() * GLYPHS.length) | 0]
        setText(o)
        if (f++ < n) raf = requestAnimationFrame(step); else setText(txt)
      }
      step()
    }
    const id = setInterval(() => { i = (i + 1) % PHRASES.length; scramble(PHRASES[i]) }, 3800)
    return () => { clearInterval(id); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="hero">
      <div className="stage">
        <canvas id="field" ref={canvas} onClick={() => api.current.next()} role="img" aria-label="Particles that form the name Vijay and react to your cursor or finger" />
      </div>
      <h1 className="sr">Vijay, software developer</h1>
      <div className="hfoot pad">
        <p className="say up">{text}</p>
        <button className="morph up" data-cursor="Morph" onClick={() => api.current.next()}>Morph the name ↻</button>
      </div>
    </section>
  )
}
