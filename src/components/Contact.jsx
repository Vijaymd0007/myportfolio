import { useRef, useState } from 'react'
import useMagnet from '../hooks/useMagnet'
import { EMAIL, PHONE, PHONE_TEL, WHATSAPP, LINKS } from '../data'

const Letters = ({ text }) => text.split('').map((c, i) => (c === ' ' ? ' ' : <span className="ch" aria-hidden="true" key={i}>{c}</span>))

export default function Contact() {
  const mag = useMagnet()
  const [label, setLabel] = useState(`${EMAIL} · copy`)
  const timer = useRef(0)
  const copy = async () => {
    const orig = `${EMAIL} · copy`
    try { await navigator.clipboard.writeText(EMAIL); setLabel('Copied ✓') } catch { setLabel('Select and copy manually') }
    clearTimeout(timer.current); timer.current = setTimeout(() => setLabel(orig), 1800)
  }
  return (
    <section className="contact" id="contact">
      <span className="mono" style={{ color: 'var(--ink)' }}>Say hello</span>
      <h2 className="disp" aria-label="Let's build something."><Letters text="Let's build" /><br /><Letters text="something." /></h2>
      <p className="clead">Ready to take your business online? Send me a message and tell me what you need.</p>
      <div className="cta">
        <button className="btn" data-cursor="Copy" onClick={copy} {...mag}>{label}</button>
        <a className="btn o" href={WHATSAPP} target="_blank" rel="noopener noreferrer" data-cursor="Chat" {...mag}>WhatsApp</a>
        <a className="btn o" href={`tel:${PHONE_TEL}`} data-cursor="Call" {...mag}>Call {PHONE}</a>
        <a className="btn o" href={LINKS.github} target="_blank" rel="noopener noreferrer" data-cursor="Open" {...mag}>GitHub</a>
      </div>
    </section>
  )
}
