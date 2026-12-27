'use client'
import './showroom.css'
import { createElement as h, useEffect, useRef, useState } from 'react'
import { decorer } from '@/lib/decor'
import { VUES, type Item, type Showroom as D } from '@/lib/showroom'
export async function loadViewer() {
  const { ModelViewerElement: M } = await import('@google/model-viewer')
  ;(M as any).meshoptDecoderLocation = '/3d/meshopt_decoder.js'
}
// Orientation approximative : suffit à estomper les points situés de l’autre côté
const normale = (s = '0 1 0') => { const [x, y, z] = s.split(' ').map(Number); return Math.abs(x) > 0.6 ? `${Math.sign(x)} 0 0` : Math.abs(z) > 1.8 ? `0 0 ${Math.sign(z)}` : '0 1 0' }
export default function Showroom({ d }: { d: D }) {
  const mv = useRef<any>(null), box = useRef<HTMLDialogElement>(null)
  const [ready, setReady] = useState(false), [pct, setPct] = useState(0), [vue, setVue] = useState('trois'), [hover, setHover] = useState(''), [open, setOpen] = useState<Item | null>(null)
  useEffect(() => { loadViewer().then(() => setReady(true)) }, [])
  useEffect(() => {
    const el = mv.current; if (!el) return
    const f = (e: any) => setPct(Math.round(e.detail.totalProgress * 100))
    el.addEventListener('progress', f); return () => el.removeEventListener('progress', f)
  }, [ready])
  useEffect(() => {
    const el = mv.current; if (!el) return
    const f = () => { decorer(el, d.deco) }
    // Animation d’entrée : la caméra tourne vers la vue de trois quarts, sauf si les animations sont réduites
    const entree = () => {
      if (el.dataset.entree || matchMedia('(prefers-reduced-motion:reduce)').matches) return
      el.dataset.entree = '1'; el.cameraOrbit = '-150deg 62deg 160%'; el.jumpCameraToGoal()
      el.interpolationDecay = 450; requestAnimationFrame(() => requestAnimationFrame(() => { el.cameraOrbit = VUES.trois[1] })); setTimeout(() => { el.interpolationDecay = 140 }, 2600)
    }
    el.addEventListener('load', entree); if (el.loaded) entree()
    if (el.loaded) f()
    el.addEventListener('load', f); return () => { el.removeEventListener('load', f); el.removeEventListener('load', entree) }
  }, [ready, d.deco])
  useEffect(() => { if (open) box.current?.showModal() }, [open])
  const go = (k: string) => { setVue(k); const el = mv.current, [, o, t, fov] = VUES[k] ?? VUES.trois; if (el) { el.cameraOrbit = o; el.cameraTarget = t; el.fieldOfView = fov } }
  return <main className="sr">
    <header><a href="/">{d.ui.retour}</a><h1>{d.title}</h1><p>{d.text}</p></header>
    <section className="sr-stage">
      {ready && h('model-viewer', { ref: mv, src: '/3d/jetta.glb', alt: d.title + ' en 3D', 'camera-controls': true, 'touch-action': 'pan-y', 'camera-orbit': VUES.trois[1], 'field-of-view': '30deg', 'min-camera-orbit': 'auto 20deg 0.1m', 'max-camera-orbit': 'auto 95deg 160%', 'min-field-of-view': '12deg', 'max-field-of-view': '85deg', 'interpolation-decay': '140', 'shadow-intensity': '1.4', 'shadow-softness': '0.8', 'environment-image': 'neutral', exposure: '1', 'interaction-prompt': 'none' },
        d.points.map(p => h('button', { key: p.id, slot: 'hotspot-' + p.id, 'data-position': p.pos, 'data-normal': normale(p.pos), 'data-visibility-attribute': 'visible', className: 'sr-dot', 'aria-label': p.titre, onPointerEnter: (e: any) => e.pointerType === 'mouse' && setHover(p.id), onPointerLeave: () => setHover(''), onFocus: () => setHover(p.id), onBlur: () => setHover(''), onClick: () => { go(p.vue || 'trois'); setHover(''); setOpen(p) } },
          hover === p.id ? h('span', { className: 'sr-tip' }, p.photos?.[0] && h('img', { src: p.photos[0], alt: '' }), h('b', null, p.titre), p.texte) : null)))}
      {pct < 100 && <p className="sr-load" role="status">{d.ui.chargement} : {pct} %</p>}
    </section>
    <nav className="sr-views" aria-label="Vues">{Object.entries(VUES).map(([k, v]) => <button key={k} aria-pressed={k === vue} onClick={() => go(k)}>{d.ui['v_' + k]}</button>)}</nav>
    <aside className="sr-panels">{d.panels.filter(p => p.on).map(p => <button key={p.id} onClick={() => setOpen(p)}><b>{p.titre}</b><span>{p.texte}</span></button>)}</aside>
    <section className="sr-sec"><h2>{d.ui.fiche}</h2><dl>{d.specs.map(s => <div key={s.id}><dt>{s.titre}</dt><dd>{s.v || d.ui.vide}</dd></div>)}</dl><small>{d.ui.note}</small></section>
    <section className="sr-sec"><h2>{d.ui.galerie}</h2><div className="sr-gal">{d.gallery.map(g => <button key={g.id} disabled={!g.photos?.[0]} onClick={() => setOpen(g)}>{g.photos?.[0] ? <img src={g.photos[0]} alt={g.titre} loading="lazy" /> : <i>{d.ui.photo}</i>}<span>{g.titre}</span></button>)}</div></section>
    <p className="sr-credit">{d.ui.credit}</p>
    <dialog ref={box} onClose={() => setOpen(null)} onClick={e => e.target === box.current && box.current?.close()}>{open && <div><h2>{open.titre}</h2><p>{open.texte}</p>{open.photos?.map(u => <img key={u} src={u} alt={open.titre} />)}<button onClick={() => box.current?.close()}>{d.ui.fermer}</button></div>}</dialog>
  </main>
}
