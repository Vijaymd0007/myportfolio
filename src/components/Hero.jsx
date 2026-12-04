import { useRef } from 'react'
import useFlowField from '../hooks/useFlowField'
import useMagnet from '../hooks/useMagnet'
import CodeWindow from './CodeWindow'
import { ROLL } from '../data'
import { go } from './go'

export default function Hero() {
  const flow = useRef(null)
  useFlowField(flow)
  const mag = useMagnet()
  const words = [...ROLL, ROLL[0]] // first word repeats so the roll loops without a jump
  const jump = (id) => (e) => { e.preventDefault(); go(id) }
  return (
    <section className="hero" aria-label="Introduction">
      <canvas id="flow" ref={flow} aria-hidden="true" />
      <div className="hero-in">
        <div>
          <p className="mono up" style={{ margin: 0 }}>Vijay · web developer · 4+ years</p>
          <h1 className="hl">
            <span className="sr">I build websites, online stores, booking apps and web apps for businesses.</span>
            <span className="ln" aria-hidden="true"><span style={{ '--d': 0 }}>I build</span></span>
            <span className="ln" aria-hidden="true"><span className="roll" style={{ '--d': 1 }}><span className="roll-in">{words.map((w, i) => <span key={i}>{w}</span>)}</span></span></span>
            <span className="ln" aria-hidden="true"><span style={{ '--d': 2 }}>for businesses.</span></span>
          </h1>
          <p className="hero-sub up">Fast websites, online stores and booking platforms that put your business one tap away from customers.</p>
          <div className="cta up">
            <a className="btn hot" href="#contact" data-cursor="Talk" onClick={jump('contact')} {...mag}>Get your business online →</a>
            <a className="btn ghost" href="#work" data-cursor="View" onClick={jump('work')} {...mag}>See the work</a>
          </div>
        </div>
        <div className="up"><CodeWindow /></div>
      </div>
      <div className="scroll mono up"><i />Scroll</div>
    </section>
  )
}
