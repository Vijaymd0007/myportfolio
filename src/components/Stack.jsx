import { useCallback, useRef } from 'react'
import useScrollFrame from '../hooks/useScrollFrame'
import Reveal from './Reveal'
import { STACK } from '../data'
import { REDUCED } from '../env'

const Row = ({ words, rowRef }) => (
  <div className="srow" ref={rowRef} aria-hidden="true">
    {Array.from({ length: 5 }).flatMap((_, k) => words.map((w) => <span className="chip" key={k + w}>{w}</span>))}
  </div>
)

export default function Stack() {
  const sec = useRef(null), r1 = useRef(null), r2 = useRef(null)
  const frame = useCallback(() => {
    if (REDUCED) return
    const off = (sec.current.getBoundingClientRect().top - innerHeight / 2) * 0.4
    r1.current.style.transform = `translate3d(${-300 + off}px,0,0)`
    r2.current.style.transform = `translate3d(${-900 - off}px,0,0)`
  }, [])
  useScrollFrame(frame)
  return (
    <section className="stack" id="stack" ref={sec} aria-label="Skills">
      <div className="pad" style={{ marginBottom: 32 }}><Reveal as="span" className="mono">Stack</Reveal></div>
      <Row words={STACK[0]} rowRef={r1} />
      <Row words={STACK[1]} rowRef={r2} />
      <p className="pad sr">{STACK.flat().join(', ')}.</p>
    </section>
  )
}
