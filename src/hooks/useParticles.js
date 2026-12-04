import { useEffect, useRef } from 'react'
import { REDUCED } from '../env'

const COL = ['#F3EFE6', '#6C7BFF', '#FF4D2E']

// Particles form each word, flee from the pointer, and morph to the next word.
export default function useParticles(canvasRef, words) {
  const api = useRef({ next: () => {} })
  useEffect(() => {
    const cv = canvasRef.current
    const cx = cv.getContext('2d')
    let W = 0, H = 0, gap = 6, wi = 0, mx = -9999, my = -9999, vis = true
    let P = [], T = [], raf = 0, timer = 0, rt = 0, dead = false

    function sample(word) {
      const Wi = Math.floor(W), Hi = Math.floor(H)
      const o = document.createElement('canvas'); o.width = Wi; o.height = Hi
      const c = o.getContext('2d')
      c.font = '800 100px Unbounded,system-ui,sans-serif'
      const m = c.measureText(word).width || 300
      const fs = Math.min((100 * Wi * 0.94) / m, Hi * 0.66)
      c.font = `800 ${fs}px Unbounded,system-ui,sans-serif`
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'
      c.fillText(word, Wi / 2, Hi / 2 + fs * 0.04)
      const d = c.getImageData(0, 0, Wi, Hi).data, pts = []
      for (let y = 0; y < Hi; y += gap) for (let x = 0; x < Wi; x += gap) if (d[(y * Wi + x) * 4 + 3] > 128) pts.push([x, y])
      for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]] }
      return pts
    }
    function setWord(i) {
      wi = i
      const a = T[i]; if (!a) return
      for (let k = 0; k < P.length; k++) { P[k].tx = a[k][0]; P[k].ty = a[k][1] }
    }
    function draw(t) {
      cx.clearRect(0, 0, W, H)
      const B = [[], [], []], R = W < 600 ? 70 : 120, R2 = R * R
      for (const p of P) {
        let ax = (p.tx - p.x) * 0.05, ay = (p.ty - p.y) * 0.05
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy
        let b = p.c
        if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 3.4; ax += (dx / d) * f; ay += (dy / d) * f; b = 2 }
        if (!REDUCED) {
          p.vx = (p.vx + ax) * 0.86; p.vy = (p.vy + ay) * 0.86
          p.x += p.vx + Math.sin(t * 0.002 + p.ph) * 0.1
          p.y += p.vy + Math.cos(t * 0.0017 + p.ph) * 0.1
        }
        B[b].push(p)
      }
      const s = gap >= 6 ? 2.6 : gap >= 5 ? 2.2 : 1.9
      for (let q = 0; q < 3; q++) { cx.fillStyle = COL[q]; for (const p of B[q]) cx.fillRect(p.x, p.y, s, s) }
    }
    function build() {
      const r = cv.getBoundingClientRect(); W = r.width; H = r.height
      if (!W || !H) return
      const dpr = Math.min(devicePixelRatio || 1, 2)
      cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr)
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gap = W < 520 ? 4 : W < 1000 ? 5 : 6
      T = words.map(sample)
      const N = Math.max(...T.map((a) => a.length))
      T.forEach((a) => { const n = a.length; while (a.length < N) a.push(a[(Math.random() * n) | 0]) })
      while (P.length < N) P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0, c: Math.random() < 0.2 ? 1 : 0, ph: Math.random() * 6.28 })
      P.length = N
      setWord(wi)
      if (REDUCED) P.forEach((p) => { p.x = p.tx; p.y = p.ty })
      draw(0)
    }
    const next = () => setWord((wi + 1) % words.length)
    function cycle() { clearTimeout(timer); if (REDUCED) return; timer = setTimeout(() => { next(); cycle() }, wi === 0 ? 5200 : 3200) }
    function loop(t) { raf = requestAnimationFrame(loop); if (vis && !REDUCED) draw(t) }
    api.current.next = () => { next(); cycle() }

    const setPt = (x, y) => { const r = cv.getBoundingClientRect(); mx = x - r.left; my = y - r.top }
    const onMove = (e) => setPt(e.clientX, e.clientY)
    const onTouch = (e) => setPt(e.touches[0].clientX, e.touches[0].clientY)
    const clearPt = () => { mx = my = -9999 }
    const onResize = () => { clearTimeout(rt); rt = setTimeout(build, 250) }
    addEventListener('pointermove', onMove)
    addEventListener('touchstart', onTouch, { passive: true })
    addEventListener('touchmove', onTouch, { passive: true })
    addEventListener('touchend', clearPt); addEventListener('touchcancel', clearPt)
    document.addEventListener('pointerleave', clearPt)
    addEventListener('resize', onResize)
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((e) => { vis = e[0].isIntersecting }) : null
    io && io.observe(cv)

    const fontsReady = document.fonts && document.fonts.load ? document.fonts.load('800 100px Unbounded') : Promise.resolve()
    fontsReady.catch(() => {}).then(() => { if (dead) return; build(); if (!REDUCED) raf = requestAnimationFrame(loop); cycle() })

    return () => {
      dead = true; cancelAnimationFrame(raf); clearTimeout(timer); clearTimeout(rt)
      removeEventListener('pointermove', onMove); removeEventListener('touchstart', onTouch); removeEventListener('touchmove', onTouch)
      removeEventListener('touchend', clearPt); removeEventListener('touchcancel', clearPt)
      document.removeEventListener('pointerleave', clearPt); removeEventListener('resize', onResize)
      io && io.disconnect()
    }
  }, [canvasRef, words])
  return api
}
