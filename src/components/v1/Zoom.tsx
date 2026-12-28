'use client'
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import './zoom.css'
// Zoom des photos de présentation : la photo grandit depuis sa place puis y retourne. Logos, portraits et carte exclus.
const HORS = 'a,button,nav,footer,figcaption,.pa,.z-vue,[class*="maplibre"],[class*="leaflet"]'
type Vue = { liste: HTMLImageElement[]; n: number }
const photos = (r: HTMLElement) => [...r.querySelectorAll('img')].filter(i => !i.closest(HORS) && !i.hidden && i.complete && i.naturalWidth > 80)
const reduit = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Zoom({ zone }: { zone: RefObject<HTMLDivElement | null> }) {
  const [vue, setVue] = useState<Vue | null>(null)
  useEffect(() => {
    const r = zone.current; if (!r) return
    const marquer = () => photos(r).forEach(i => { if (i.dataset.zoom) return; i.dataset.zoom = '1'; i.tabIndex = 0; i.setAttribute('role', 'button'); i.setAttribute('aria-label', `Agrandir la photo${i.alt ? ' : ' + i.alt : ''}`) })
    const ouvrir = (img: HTMLImageElement) => { const boite = img.closest('dialog'), liste = photos(boite ?? r).filter(i => boite || !i.closest('dialog')), n = liste.indexOf(img); if (n >= 0) setVue({ liste, n }) }
    const clic = (e: Event) => {
      const t = e.target as HTMLElement
      // La bannière est recouverte d’un dégradé : un clic sur son fond vise la photo
      const img = t.tagName === 'IMG' ? t as HTMLImageElement : t.classList.contains('v-hero') ? t.querySelector<HTMLImageElement>(':scope>img') : null
      if (img && !img.closest(HORS)) ouvrir(img)
    }
    const touche = (e: KeyboardEvent) => { const t = e.target as HTMLImageElement; if (t.dataset?.zoom && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ouvrir(t) } }
    r.addEventListener('click', clic); r.addEventListener('keydown', touche); r.addEventListener('load', marquer, true)
    const mo = new MutationObserver(marquer); mo.observe(r, { childList: true, subtree: true }); marquer()
    return () => { r.removeEventListener('click', clic); r.removeEventListener('keydown', touche); r.removeEventListener('load', marquer, true); mo.disconnect() }
  }, [zone])
  return vue ? <Visionneuse {...vue} fin={() => setVue(null)} /> : null
}

function Visionneuse({ liste, n: debut, fin }: Vue & { fin: () => void }) {
  const [n, setN] = useState(debut), [loupe, setLoupe] = useState(false)
  const boite = useRef<HTMLDialogElement>(null), photo = useRef<HTMLImageElement>(null), ferme = useRef(false), depart = useRef<{ x: number } | null>(null), glisse = useRef(false), sens = useRef(0)
  const origine = liste[n], src = origine.currentSrc || origine.src, ratio = origine.naturalWidth / origine.naturalHeight || 1.5
  // Image de départ : même centre et même découpe que la vignette
  const depuis = () => {
    const a = origine.getBoundingClientRect(), b = photo.current!.getBoundingClientRect()
    if (!a.width || a.bottom < 0 || a.top > innerHeight) return { opacity: 0, transform: 'scale(.85)', clipPath: 'inset(0% 0% round 22px)' }
    const s = Math.max(a.width / b.width, a.height / b.height), cx = Math.max(0, (1 - a.width / (b.width * s)) * 50), cy = Math.max(0, (1 - a.height / (b.height * s)) * 50)
    return { opacity: 1, transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${s})`, clipPath: `inset(${cy}% ${cx}% round ${16 / s}px)` }
  }
  const final = { opacity: 1, transform: 'none', clipPath: 'inset(0% 0% round 22px)' }
  useLayoutEffect(() => {
    const d = boite.current!; d.showModal(); document.documentElement.style.overflow = 'hidden'
    if (!reduit()) photo.current!.animate([depuis(), final], { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1.05)' })
    return () => { document.documentElement.style.overflow = ''; if (d.open) d.close() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (sens.current && !reduit()) photo.current!.animate([{ opacity: 0, transform: `translateX(${sens.current * 60}px) scale(.97)` }, final], { duration: 320, easing: 'ease-out' }) }, [n]) // eslint-disable-line react-hooks/exhaustive-deps
  const aller = (i: number, s: number) => { sens.current = s; setLoupe(false); setN((i + liste.length) % liste.length) }
  const fermer = () => {
    if (ferme.current) return; ferme.current = true; setLoupe(false)
    let rendu = false
    const rendre = () => { if (rendu) return; rendu = true; fin(); requestAnimationFrame(() => origine.focus({ preventScroll: true })) }
    if (reduit()) return rendre()
    boite.current!.classList.add('sort')
    photo.current!.animate([final, depuis()], { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = rendre
    setTimeout(rendre, 600) // secours si l’appareil est trop lent pour signaler la fin
  }
  const viser = (e: React.PointerEvent) => { if (!loupe) return; const r = photo.current!.parentElement!.getBoundingClientRect(); photo.current!.style.transformOrigin = `${100 * (e.clientX - r.x) / r.width}% ${100 * (e.clientY - r.y) / r.height}%` }
  return (<dialog ref={boite} className="z-vue" aria-label="Photo agrandie" style={{ '--r': ratio } as React.CSSProperties}
    onCancel={e => { e.preventDefault(); fermer() }} onClose={e => e.stopPropagation()} onKeyDown={e => { e.stopPropagation(); if (e.key === 'ArrowRight') aller(n + 1, 1); if (e.key === 'ArrowLeft') aller(n - 1, -1) }}
    onClick={e => { e.stopPropagation(); if (!(e.target as HTMLElement).closest('.z-cadre,button')) fermer() }}>
    <img className="z-halo" src={src} alt="" aria-hidden="true" />
    <button type="button" className="z-x" onClick={fermer} aria-label="Fermer la photo">✕</button>
    <figure>
      <div className={loupe ? 'z-cadre loupe' : 'z-cadre'} onPointerMove={viser}
        onPointerDown={e => { depart.current = { x: e.clientX }; glisse.current = false }}
        onPointerUp={e => { const dx = e.clientX - (depart.current?.x ?? e.clientX); if (!loupe && liste.length > 1 && Math.abs(dx) > 50) { glisse.current = true; aller(n + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1) } }}
        onClick={e => { if (glisse.current) return; viser(e as unknown as React.PointerEvent); setLoupe(!loupe) }}>
        <img ref={photo} src={src} alt={origine.alt} draggable={false} />
      </div>
      {origine.alt && <figcaption>{origine.alt}</figcaption>}
    </figure>
    {liste.length > 1 && <div className="z-barre">
      <button type="button" onClick={() => aller(n - 1, -1)} aria-label="Photo précédente">←</button>
      <div className="z-mini">{liste.map((i, k) => <button type="button" key={k} aria-label={`Photo ${k + 1} sur ${liste.length}`} aria-current={k === n} onClick={() => aller(k, k > n ? 1 : -1)} ref={el => { if (el && k === n) el.parentElement!.scrollLeft = el.offsetLeft - el.parentElement!.clientWidth / 2 + el.clientWidth / 2 }}><img src={i.currentSrc || i.src} alt="" /></button>)}</div>
      <button type="button" onClick={() => aller(n + 1, 1)} aria-label="Photo suivante">→</button>
    </div>}
  </dialog>)
}
