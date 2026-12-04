export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches
export const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
