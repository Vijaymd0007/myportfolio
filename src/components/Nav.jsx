import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../data'
import { go } from './go'

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState(() => fmt.format(new Date()))
  const [installEvt, setInstallEvt] = useState(null)
  const openBtn = useRef(null), closeBtn = useRef(null), first = useRef(true)

  useEffect(() => { const id = setInterval(() => setTime(fmt.format(new Date())), 15000); return () => clearInterval(id) }, [])
  useEffect(() => {
    const before = (e) => { e.preventDefault(); setInstallEvt(e) }
    const done = () => setInstallEvt(null)
    addEventListener('beforeinstallprompt', before); addEventListener('appinstalled', done)
    return () => { removeEventListener('beforeinstallprompt', before); removeEventListener('appinstalled', done) }
  }, [])
  const install = async () => { try { installEvt.prompt(); await installEvt.userChoice } catch {} setInstallEvt(null) }
  useEffect(() => {
    if (first.current) { first.current = false; return }
    open ? closeBtn.current.focus() : openBtn.current.focus()
  }, [open])
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])

  const jump = (id) => (e) => { e.preventDefault(); setOpen(false); go(id) }
  return (
    <>
      <header className="nav">
        <a className="logo" href="#top" onClick={jump('top')} aria-label="Vijay, back to top">VIJAY</a>
        <div className="nav-r">
          <span className="clock" aria-label="Local time in India">IST {time}</span>
          {installEvt && <button className="mbtn" onClick={install}>Install app</button>}
          <button className="mbtn" ref={openBtn} onClick={() => setOpen(true)} aria-expanded={open} aria-controls="menu">Menu</button>
        </div>
      </header>
      <nav className={`menu${open ? ' open' : ''}`} id="menu" aria-label="Sections" aria-hidden={!open}>
        <button className="mclose" ref={closeBtn} onClick={() => setOpen(false)}>Close</button>
        {SECTIONS.map(([id, name], i) => (
          <a key={id} href={`#${id}`} onClick={jump(id)} style={{ '--i': i }} tabIndex={open ? 0 : -1}><span>{name}</span></a>
        ))}
      </nav>
    </>
  )
}
