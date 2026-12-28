'use client'
import { useEffect, useRef, useState } from 'react'
import type { Row } from '@/lib/v1'
import './partenaires.css'
// Le fond blanc (ou uni très clair) des logos est effacé à l’affichage seulement : le fichier envoyé n’est pas modifié.
type Rendu = { src: string; mode: 'logo' | 'photo'; sombre: boolean }
function detourer(img: HTMLImageElement): Rendu {
  const k = Math.min(1, 800 / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k))
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0, w, h)
  const d = x.getImageData(0, 0, w, h), p = d.data
  const clair = (i: number) => p[i + 3] < 24 || (Math.min(p[i], p[i + 1], p[i + 2]) > 228 && Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2]) < 20)
  const bord: number[] = []
  for (let a = 0; a < w; a++) bord.push(a, (h - 1) * w + a)
  for (let a = 0; a < h; a++) bord.push(a * w, a * w + w - 1)
  const fond = bord.filter(n => clair(n * 4)).length / bord.length
  // Bords colorés : c’est une photo, on la garde entière
  if (fond < .6) return { src: img.src, mode: 'photo', sombre: false }
  // Seul le clair relié au bord est effacé : les blancs à l’intérieur du logo restent
  const vu = new Uint8Array(w * h), pile = bord.slice()
  while (pile.length) {
    const n = pile.pop()!; if (vu[n] || !clair(n * 4)) continue
    vu[n] = 1; p[n * 4 + 3] = 0
    if (n % w) pile.push(n - 1); if (n % w < w - 1) pile.push(n + 1); if (n >= w) pile.push(n - w); if (n < w * (h - 1)) pile.push(n + w)
  }
  // Liseré : les pixels pâles au bord de la zone effacée deviennent translucides
  for (let n = 0; n < w * h; n++) {
    if (vu[n] && !p[n * 4 + 3]) continue
    if (!((n % w && !p[(n - 1) * 4 + 3]) || (n % w < w - 1 && !p[(n + 1) * 4 + 3]) || (n >= w && !p[(n - w) * 4 + 3]) || (n < w * (h - 1) && !p[(n + w) * 4 + 3]))) continue
    const m = Math.min(p[n * 4], p[n * 4 + 1], p[n * 4 + 2])
    if (m > 150) p[n * 4 + 3] = Math.round(p[n * 4 + 3] * Math.max(0, (245 - m) / 95))
  }
  let x0 = w, y0 = h, x1 = -1, y1 = -1, lum = 0, nb = 0
  for (let n = 0; n < w * h; n++) {
    if (p[n * 4 + 3] < 24) continue
    const a = n % w, b = (n / w) | 0; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b)
    lum += .2126 * p[n * 4] + .7152 * p[n * 4 + 1] + .0722 * p[n * 4 + 2]; nb++
  }
  if (!nb) return { src: img.src, mode: 'logo', sombre: false }
  x.putImageData(d, 0, 0)
  const r = document.createElement('canvas'); r.width = x1 - x0 + 1; r.height = y1 - y0 + 1
  r.getContext('2d')!.drawImage(c, x0, y0, r.width, r.height, 0, 0, r.width, r.height)
  return { src: r.toDataURL('image/png'), mode: 'logo', sombre: lum / nb < 95 }
}
function Logo({ src, nom }: { src: string; nom: string }) {
  const [r, setR] = useState<Rendu | null>(null)
  useEffect(() => {
    let actif = true; const img = new Image(); img.crossOrigin = 'anonymous'
    img.onload = () => { try { const v = detourer(img); if (actif) setR(v) } catch { if (actif) setR({ src, mode: 'logo', sombre: false }) } }
    // Site d’origine qui refuse la lecture : l’image s’affiche telle quelle
    img.onerror = () => { if (actif) setR({ src, mode: 'logo', sombre: false }) }
    img.src = src
    return () => { actif = false }
  }, [src])
  if (!r) return <span className="pa-visuel" aria-hidden="true" />
  return <>
    {r.mode === 'logo' && <img className="pa-ombre" src={r.src} alt="" aria-hidden="true" />}
    <span className={`pa-visuel ${r.mode}${r.sombre ? ' sombre' : ''}`}><img src={r.src} alt={`Logo ${nom}`} /></span>
  </>
}
export default function Partenaires({ liste }: { liste: Row[] }) {
  const zone = useRef<HTMLDivElement>(null)
  // Fond de carte sombre (thème) : un logo foncé reçoit un liseré clair pour rester lisible
  useEffect(() => {
    const el = zone.current!, carte = el.querySelector('article'); if (!carte) return
    const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d')!
    x.fillStyle = getComputedStyle(carte).backgroundColor; x.fillRect(0, 0, 1, 1)
    const [a, b, d] = x.getImageData(0, 0, 1, 1).data
    el.classList.toggle('nuit', .2126 * a + .7152 * b + .0722 * d < 110)
  }, [liste])
  const bouger = (e: React.PointerEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.x}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.y}px`) }
  return (<div className="pa" ref={zone}>{liste.map((p, i) => <article key={i} onPointerMove={bouger}>
    {p.logo ? <Logo src={p.logo} nom={p.nom} /> : <span className="pa-visuel pa-initiale" aria-hidden="true">{String(p.nom).slice(0, 1)}</span>}
    {p.type && <small>{p.type}</small>}<h3>{p.nom}</h3>{p.description && <p>{p.description}</p>}
    {/^https?:\/\//.test(p.lien) && <a href={p.lien} target="_blank" rel="noopener noreferrer">Visiter le site <span aria-hidden="true">↗</span></a>}
  </article>)}</div>)
}
