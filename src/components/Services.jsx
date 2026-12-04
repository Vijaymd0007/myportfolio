import Reveal from './Reveal'
import useMagnet from '../hooks/useMagnet'
import { SERVICES, STEPS } from '../data'
import { go } from './go'

export default function Services() {
  const mag = useMagnet()
  return (
    <section className="svc pad" id="services">
      <Reveal as="span" className="mono">What I do</Reveal>
      <Reveal as="h2" className="disp svc-h">Want your business online?<br /><em>One tap away.</em></Reveal>
      <Reveal as="p" className="svc-lead">I build websites, online stores and booking platforms for businesses, so customers can find you, choose and order from their phone.</Reveal>
      <div className="svc-grid">
        {SERVICES.map((s, i) => (
          <Reveal className="svc-card" key={s.title} delay={i * 70}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
      <ol className="steps">
        {STEPS.map((s, i) => <li key={s}><b>{i + 1}</b><span>{s}</span></li>)}
      </ol>
      <a className="btn hot" href="#contact" data-cursor="Talk" onClick={(e) => { e.preventDefault(); go('contact') }} {...mag}>Get your business online →</a>
    </section>
  )
}
