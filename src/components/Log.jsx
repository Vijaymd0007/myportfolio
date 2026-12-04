import { useCallback, useRef } from 'react'
import useScrollFrame from '../hooks/useScrollFrame'
import Reveal from './Reveal'
import { LOG } from '../data'
import { clamp } from '../env'

export default function Log() {
  const tl = useRef(null), ln = useRef(null)
  const frame = useCallback(() => {
    const r = tl.current.getBoundingClientRect()
    ln.current.style.transform = `scaleY(${clamp((innerHeight * 0.65 - r.top) / r.height, 0, 1)})`
  }, [])
  useScrollFrame(frame)
  return (
    <section className="log pad" id="log">
      <Reveal as="h2" className="disp">Career log</Reveal>
      <div className="tl" ref={tl}>
        <div className="ln" ref={ln} />
        {LOG.map((l, i) => (
          <Reveal className="it" key={i}><span className="mono y">{l.year}</span><h3>{l.title}</h3><p>{l.text}</p></Reveal>
        ))}
      </div>
    </section>
  )
}
