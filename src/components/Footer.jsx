import { useEffect, useRef, useState } from 'react'
import { EMAIL, PHONE, PHONE_TEL, WHATSAPP, LINKS } from '../data'
import { go } from './go'

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })

function useClock() {
  const [t, setT] = useState(() => fmt.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setT(fmt.format(new Date())), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Footer({ onHeight }) {
  const box = useRef(null)
  const time = useClock()
  useEffect(() => {
    const el = box.current
    const send = () => onHeight(el.offsetHeight)
    send()
    if (!('ResizeObserver' in window)) return
    const ro = new ResizeObserver(send)
    ro.observe(el)
    return () => ro.disconnect()
  }, [onHeight])
  return (
    <footer className="fc" id="contact" ref={box}>
      <div className="fc-top">
        <div>
          <p className="mono" style={{ margin: 0 }}>Say hello</p>
          <h2 className="disp">Let's put your business online.</h2>
        </div>
        <a className="fc-go" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp" data-cursor="Chat">→</a>
      </div>
      <div className="fc-cards">
        <a className="fc-card" href={`mailto:${EMAIL}`}><span className="mono">Email</span><b>{EMAIL}</b></a>
        <a className="fc-card" href={WHATSAPP} target="_blank" rel="noopener noreferrer"><span className="mono">WhatsApp</span><b>{PHONE}</b></a>
        <a className="fc-card" href={`tel:${PHONE_TEL}`}><span className="mono">Call</span><b>{PHONE}</b></a>
      </div>
      <div className="fc-bar mono">
        <span>© {new Date().getFullYear()} Vijay</span>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <span>IST {time}</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top') }}>Back to top ↑</a>
      </div>
    </footer>
  )
}
