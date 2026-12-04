import { useCallback, useRef, useState } from 'react'
import useScrollFrame from '../hooks/useScrollFrame'
import Reveal from './Reveal'
import { ABOUT, ABOUT_PLACEHOLDER } from '../data'
import { clamp } from '../env'

const real = ABOUT.split(/\s+/), holder = ABOUT_PLACEHOLDER.split(/\s+/)
const ALL = [...real.map((w) => ({ w })), ...holder.map((w) => ({ w, hl: true }))]

// Words light up one by one as the paragraph scrolls through the screen.
export default function About() {
  const sec = useRef(null)
  const [lit, setLit] = useState(0)
  const frame = useCallback(() => {
    const r = sec.current.getBoundingClientRect(), t = clamp((innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.1), 0, 1)
    setLit(Math.ceil(t * ALL.length * 1.15))
  }, [])
  useScrollFrame(frame)
  return (
    <section className="about pad" id="about" ref={sec}>
      <Reveal as="span" className="mono">About</Reveal>
      <p className="big">
        {ALL.map((o, i) => <span key={i}><span className={`w${o.hl ? ' hl' : ''}${i < lit ? ' on' : ''}`}>{o.w}</span>{' '}</span>)}
      </p>
    </section>
  )
}
