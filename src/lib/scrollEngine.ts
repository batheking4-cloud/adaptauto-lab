// Moteur d'animation piloté par le défilement : chaque scène reçoit --p (0→1) selon la position RÉELLE de la page ; les éléments [data-reveal] reçoivent --r.
// Aller et retour, doigt ou molette : tout suit la position, rien n'est déclenché « une fois pour toutes ».
export function startScroll(root: HTMLElement): () => void {
  const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
  const scenes = [...root.querySelectorAll<HTMLElement>('[data-scene]')], reveals = [...root.querySelectorAll<HTMLElement>('[data-reveal]')], tracks = [...root.querySelectorAll<HTMLElement>('[data-track]')]
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { scenes.forEach(s => s.style.setProperty('--p', '0.5')); reveals.forEach(e => e.style.setProperty('--r', '1')); return () => {} }
  let vh = innerHeight, tick = false
  const measure = () => { vh = innerHeight; tracks.forEach(t => { const sc = t.closest<HTMLElement>('[data-scene]'); if (sc) sc.style.setProperty('--track', Math.max(0, t.scrollWidth - (t.parentElement?.clientWidth ?? innerWidth)) + 'px') }) }
  const frame = () => {
    tick = false
    for (const s of scenes) { const r = s.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) continue; const total = r.height - vh; s.style.setProperty('--p', (total > 0 ? clamp(-r.top / total) : clamp((vh - r.top) / (vh + r.height))).toFixed(4)) }
    for (const e of reveals) { const r = e.getBoundingClientRect(); if (r.bottom < -vh * .5 || r.top > vh * 1.5) continue; e.style.setProperty('--r', clamp((vh * 0.94 - r.top) / (vh * 0.32)).toFixed(3)) }
  }
  const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(frame) } }
  const onResize = () => { measure(); onScroll() }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize); addEventListener('load', onResize); measure(); frame()
  return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); removeEventListener('load', onResize) }
}
