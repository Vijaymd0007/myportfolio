import { useCallback, useRef } from 'react'
import useScrollFrame from '../hooks/useScrollFrame'
import { clamp } from '../env'

export default function ProgressBar() {
  const ref = useRef(null)
  const frame = useCallback(() => {
    const d = document.documentElement
    ref.current.style.transform = `scaleX(${clamp(scrollY / (d.scrollHeight - innerHeight), 0, 1)})`
  }, [])
  useScrollFrame(frame)
  return <div className="bar" ref={ref} />
}
