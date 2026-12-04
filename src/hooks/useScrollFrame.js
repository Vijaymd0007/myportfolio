import { useEffect } from 'react'
// Runs cb once per animation frame while scrolling or resizing. cb must be stable (useCallback).
export default function useScrollFrame(cb) {
  useEffect(() => {
    let queued = false
    const run = () => { queued = false; cb() }
    const req = () => { if (!queued) { queued = true; requestAnimationFrame(run) } }
    addEventListener('scroll', req, { passive: true })
    addEventListener('resize', req)
    run()
    return () => { removeEventListener('scroll', req); removeEventListener('resize', req) }
  }, [cb])
}
