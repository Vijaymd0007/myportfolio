import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import useScrollFrame from '../hooks/useScrollFrame'
import { PROJECTS } from '../data'
import { FINE, REDUCED, clamp } from '../env'

function Art({ kind }) {
  const bars = useMemo(() => Array.from({ length: 12 }, () => ({ animationDelay: `${(-Math.random() * 2.2).toFixed(2)}s`, animationDuration: `${(1.4 + Math.random() * 1.6).toFixed(2)}s` })), [])
  if (kind === 'rings') return <div className="art rings"><i /><i /><i /></div>
  if (kind === 'bars') return <div className="art bars">{bars.map((s, i) => <i key={i} style={s} />)}</div>
  if (kind === 'dots') return <div className="art dots"><i /></div>
  return <div className="art orbit"><i /><i /></div>
}

function Card({ p, n }) {
  const tilt = FINE && !REDUCED ? {
    onPointerMove: (e) => {
      const c = e.currentTarget, r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%')
      c.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`
    },
    onPointerLeave: (e) => { e.currentTarget.style.transform = '' },
  } : {}
  return (
    <a className="card" href="#work" data-cursor="View" {...tilt}>
      <Art kind={p.art} />
      <div>
        <div className="cmeta"><span className="mono">{String(n).padStart(2, '0')}</span><span className={`pill${p.on ? ' on' : ''}`}>{p.status}</span></div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <div className="tags">{p.tags.map((t, i) => <span className="pill" key={i}>{t}</span>)}</div>
      </div>
    </a>
  )
}

export default function Work() {
  const hs = useRef(null), track = useRef(null), rail = useRef(null)
  const [idx, setIdx] = useState(1)

  const size = useCallback(() => {
    if (REDUCED) return
    const dist = Math.max(0, track.current.scrollWidth - innerWidth)
    hs.current.style.height = dist + innerHeight + 'px'
  }, [])
  useEffect(() => {
    size(); addEventListener('resize', size); addEventListener('load', size)
    return () => { removeEventListener('resize', size); removeEventListener('load', size) }
  }, [size])

  const frame = useCallback(() => {
    if (REDUCED) return
    const r = hs.current.getBoundingClientRect(), total = hs.current.offsetHeight - innerHeight
    const p = total > 0 ? clamp(-r.top / total, 0, 1) : 0
    const dist = Math.max(0, track.current.scrollWidth - innerWidth)
    track.current.style.transform = `translate3d(${-p * dist}px,0,0)`
    rail.current.style.transform = `scaleX(${p})`
    setIdx(Math.round(p * (PROJECTS.length - 1)) + 1)
  }, [])
  useScrollFrame(frame)

  return (
    <section className="hs" id="work" ref={hs} aria-label="Selected work">
      <div className="pin">
        <div className="hs-head pad"><h2 className="disp">Selected work</h2><span className="mono">Scroll to move sideways</span></div>
        <div className="track" ref={track}>{PROJECTS.map((p, i) => <Card key={i} p={p} n={i + 1} />)}</div>
        <div className="hs-foot pad"><span className="mono">{String(idx).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span><div className="rail"><b ref={rail} /></div></div>
      </div>
    </section>
  )
}
