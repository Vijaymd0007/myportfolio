import { useEffect, useRef, useState } from 'react'
import { REDUCED } from '../env'

// Fades and lifts into view once. Children stay visible if IntersectionObserver is missing.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const [on, setOn] = useState(REDUCED || !('IntersectionObserver' in window))
  useEffect(() => {
    if (on) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [on])
  return <Tag ref={ref} className={`rv${on ? ' in' : ''} ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}
