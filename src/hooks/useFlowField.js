import { useEffect } from 'react'
import { REDUCED } from '../env'

const COL = ['rgba(243,239,230,.5)', 'rgba(108,123,255,.7)', 'rgba(229,101,31,.8)']

// Streams of light follow a slow flow field and swirl around the pointer.
export default function useFlowField(ref) {
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d')
    let W = 0, H = 0, P = [], raf = 0, vis = true, mx = -9999, my = -9999, t = 0
    const spawn = () => ({ x: Math.random() * W, y: Math.random() * H, c: (Math.random() * 3) | 0, life: 80 + Math.random() * 220 })
    function reset() {
      const r = cv.getBoundingClientRect(); W = r.width; H = r.height
      const d = Math.min(devicePixelRatio || 1, 2)
      cv.width = Math.floor(W * d); cv.height = Math.floor(H * d)
      cx.setTransform(d, 0, 0, d, 0, 0)
      cx.fillStyle = '#0B0B14'; cx.fillRect(0, 0, W, H)
      const n = W < 600 ? 90 : W < 1100 ? 150 : 230
      P = Array.from({ length: n }, spawn)
    }
    function step() {
      cx.fillStyle = 'rgba(11,11,20,.07)'; cx.fillRect(0, 0, W, H)
      cx.lineWidth = 1.3; cx.lineCap = 'round'
      for (const p of P) {
        let a = (Math.sin(p.x * 0.004 + t * 0.0006) + Math.cos(p.y * 0.005 - t * 0.0005)) * Math.PI * 0.9
        let sp = 1.7
        const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy)
        if (d < 190) { a = Math.atan2(dy, dx) + 1.35; sp = 1.7 + (1 - d / 190) * 3 }
        const nx = p.x + Math.cos(a) * sp, ny = p.y + Math.sin(a) * sp
        cx.strokeStyle = COL[p.c]; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(nx, ny); cx.stroke()
        p.x = nx; p.y = ny
        if (--p.life < 0 || nx < -10 || ny < -10 || nx > W + 10 || ny > H + 10) Object.assign(p, spawn())
      }
    }
    const loop = (ts) => { raf = requestAnimationFrame(loop); t = ts; if (vis) step() }
    const setPt = (x, y) => { const r = cv.getBoundingClientRect(); mx = x - r.left; my = y - r.top }
    const onMove = (e) => setPt(e.clientX, e.clientY)
    const onTouch = (e) => setPt(e.touches[0].clientX, e.touches[0].clientY)
    const clear = () => { mx = my = -9999 }
    const onResize = () => reset()

    reset()
    if (REDUCED) { for (let i = 0; i < 220; i++) { t += 16; step() } }
    else raf = requestAnimationFrame(loop)

    addEventListener('pointermove', onMove)
    addEventListener('touchstart', onTouch, { passive: true }); addEventListener('touchmove', onTouch, { passive: true })
    addEventListener('touchend', clear); addEventListener('touchcancel', clear)
    document.addEventListener('pointerleave', clear); addEventListener('resize', onResize)
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((e) => { vis = e[0].isIntersecting }) : null
    io && io.observe(cv)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove); removeEventListener('touchstart', onTouch); removeEventListener('touchmove', onTouch)
      removeEventListener('touchend', clear); removeEventListener('touchcancel', clear)
      document.removeEventListener('pointerleave', clear); removeEventListener('resize', onResize)
      io && io.disconnect()
    }
  }, [ref])
}
