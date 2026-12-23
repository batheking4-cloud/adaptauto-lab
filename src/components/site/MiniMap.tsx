'use client'
import { useEffect, useRef, useState } from 'react'
// Carte interactive légère (aucune bibliothèque) : fond CARTO/OpenStreetMap, déplacement, zoom molette / pincement / boutons, marqueurs personnalisés, itinéraire.
export type MMarker = { id: string; lat: number; lng: number; label?: string; sub?: string; kind?: 'agency' | 'place'; n?: number }
const T = 256, MINZ = 3, MAXZ = 18, clampZ = (z: number) => Math.max(MINZ, Math.min(MAXZ, z))
const proj = (lat: number, lng: number, z: number) => { const s = T * 2 ** z, sin = Math.sin(lat * Math.PI / 180); return [(lng + 180) / 360 * s, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * s] }
const unproj = (x: number, y: number, z: number) => { const s = T * 2 ** z, n = Math.PI - 2 * Math.PI * y / s; return [180 / Math.PI * Math.atan(Math.sinh(n)), x / s * 360 - 180] }
function fit(ms: { lat: number; lng: number }[], w: number, h: number) {
  if (!ms.length) return { lat: 14.7167, lng: -17.4677, zoom: 11 }
  if (ms.length === 1) return { lat: ms[0].lat, lng: ms[0].lng, zoom: 16 }
  const lats = ms.map(m => m.lat), lngs = ms.map(m => m.lng), la = (Math.min(...lats) + Math.max(...lats)) / 2, ln = (Math.min(...lngs) + Math.max(...lngs)) / 2
  for (let z = MAXZ; z >= MINZ; z--) { const a = proj(Math.max(...lats), Math.min(...lngs), z), b = proj(Math.min(...lats), Math.max(...lngs), z); if (Math.abs(b[0] - a[0]) < w - 110 && Math.abs(b[1] - a[1]) < h - 130) return { lat: la, lng: ln, zoom: z } }
  return { lat: la, lng: ln, zoom: MINZ }
}
export default function MiniMap({ markers, selected, onSelect, onPick, pick, height = 380, dark = true, logo = '/logo-rond.png', label = 'Carte' }: { markers: MMarker[]; selected?: string | null; onSelect?: (id: string) => void; onPick?: (lat: number, lng: number) => void; pick?: { lat: number; lng: number } | null; height?: number | string; dark?: boolean; logo?: string; label?: string }) {
  const box = useRef<HTMLDivElement>(null), [size, setSize] = useState({ w: 600, h: 380 }), [view, setView] = useState(() => fit(markers, 600, 380)), [active, setActive] = useState(true), [coarse, setCoarse] = useState(false), fitted = useRef(false)
  const ptrs = useRef(new Map<number, { x: number; y: number }>()), moved = useRef(0), pinId = useRef<string | null>(null), vref = useRef(view); vref.current = view
  useEffect(() => { const e = box.current; if (!e) return; const ro = new ResizeObserver(() => { const r = e.getBoundingClientRect(); setSize({ w: r.width, h: r.height }) }); ro.observe(e); const c = matchMedia('(pointer: coarse)').matches; setCoarse(c); setActive(!c); return () => ro.disconnect() }, [])
  useEffect(() => { const m = markers.find(x => x.id === selected); if (m) setView(v => ({ lat: m.lat, lng: m.lng, zoom: Math.max(v.zoom, 15) })) }, [selected])
  const key = markers.map(m => m.id + m.lat + m.lng).join('|')
  useEffect(() => { if (size.w < 50) return; if (!fitted.current || true) { setView(fit(markers, size.w, size.h)); fitted.current = true } }, [key, size.w > 50])
  const zoomAt = (px: number, py: number, nz: number) => {
    const v = vref.current, z = clampZ(nz), c = proj(v.lat, v.lng, v.zoom), g = unproj(c[0] + px - size.w / 2, c[1] + py - size.h / 2, v.zoom), n = proj(g[0], g[1], z), cc = unproj(n[0] - (px - size.w / 2), n[1] - (py - size.h / 2), z)
    setView({ lat: cc[0], lng: cc[1], zoom: z })
  }
  useEffect(() => { const e = box.current; if (!e) return; const f = (ev: WheelEvent) => { if (!active) return; ev.preventDefault(); const r = e.getBoundingClientRect(); zoomAt(ev.clientX - r.left, ev.clientY - r.top, vref.current.zoom - ev.deltaY * (ev.ctrlKey ? .01 : .0018)) }; e.addEventListener('wheel', f, { passive: false }); return () => e.removeEventListener('wheel', f) })
  const panBy = (dx: number, dy: number) => { const v = vref.current, c = proj(v.lat, v.lng, v.zoom), n = unproj(c[0] - dx, c[1] - dy, v.zoom); setView({ lat: n[0], lng: n[1], zoom: v.zoom }) }
  const down = (e: React.PointerEvent) => { const t = e.target as HTMLElement; if (!active || t.closest('.mm-ctl,.mm-card,.mm-act,.mm-done')) return; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved.current = 0; pinId.current = t.closest<HTMLElement>('.mm-pin')?.dataset.id ?? null }
  const move = (e: React.PointerEvent) => {
    const p = ptrs.current.get(e.pointerId); if (!p) return; const r = box.current!.getBoundingClientRect()
    if (ptrs.current.size === 1) { const dx = e.clientX - p.x, dy = e.clientY - p.y; moved.current += Math.abs(dx) + Math.abs(dy); panBy(dx, dy) }
    else if (ptrs.current.size === 2) { const o = [...ptrs.current.entries()].find(([id]) => id !== e.pointerId)![1], d0 = Math.hypot(p.x - o.x, p.y - o.y), d1 = Math.hypot(e.clientX - o.x, e.clientY - o.y); moved.current += 10; if (d0 > 0 && d1 > 0) zoomAt((e.clientX + o.x) / 2 - r.left, (e.clientY + o.y) / 2 - r.top, vref.current.zoom + Math.log2(d1 / d0)) }
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  const up = (e: React.PointerEvent) => {
    const had = ptrs.current.has(e.pointerId), single = ptrs.current.size === 1; ptrs.current.delete(e.pointerId)
    if (had && single && moved.current < 6 && pinId.current) { onSelect?.(pinId.current) } else if (had && single && moved.current < 6 && onPick) { const r = box.current!.getBoundingClientRect(), v = vref.current, c = proj(v.lat, v.lng, v.zoom), g = unproj(c[0] + e.clientX - r.left - size.w / 2, c[1] + e.clientY - r.top - size.h / 2, v.zoom); onPick(+g[0].toFixed(6), +g[1].toFixed(6)) }
  }
  const [fail, setFail] = useState(0)
  // contrôle régulier : voit aussi les tuiles en échec avant le chargement de React, et les requêtes qui restent en attente
  useEffect(() => { let waits = 0; const t = setInterval(() => { const im = Array.from(box.current?.querySelectorAll<HTMLImageElement>('img.mm-tile') ?? []); const loaded = im.some(i => i.naturalWidth > 0), broken = im.filter(i => i.complete && !i.naturalWidth).length; waits = loaded ? 0 : waits + 1; setFail(!loaded && (broken >= 3 || waits >= 7) ? 3 : 0) }, 1000); return () => clearInterval(t) }, [])
  const key2 = (e: React.KeyboardEvent) => { const s = 60; if (e.key === 'ArrowLeft') panBy(s, 0); else if (e.key === 'ArrowRight') panBy(-s, 0); else if (e.key === 'ArrowUp') panBy(0, s); else if (e.key === 'ArrowDown') panBy(0, -s); else if (e.key === '+' || e.key === '=') zoomAt(size.w / 2, size.h / 2, vref.current.zoom + 1); else if (e.key === '-') zoomAt(size.w / 2, size.h / 2, vref.current.zoom - 1); else return; e.preventDefault() }
  // tuiles OpenStreetMap
  const z0 = Math.floor(view.zoom), sc = 2 ** (view.zoom - z0), c0 = proj(view.lat, view.lng, z0), left = c0[0] - size.w / 2 / sc, top = c0[1] - size.h / 2 / sc, n = 2 ** z0, dpr = typeof devicePixelRatio === 'number' && devicePixelRatio > 1 ? '@2x' : ''
  const tiles: React.ReactNode[] = []
  for (let ty = Math.max(0, Math.floor(top / T)); ty <= Math.min(n - 1, Math.floor((top + size.h / sc) / T)); ty++) for (let tx = Math.floor(left / T); tx <= Math.floor((left + size.w / sc) / T); tx++) { const wx = ((tx % n) + n) % n; tiles.push(<img key={`${z0}/${tx}/${ty}`} className="mm-tile" alt="" draggable={false} src={`https://tile.openstreetmap.org/${z0}/${wx}/${ty}.png`} style={{ left: (tx * T - left) * sc, top: (ty * T - top) * sc, width: T * sc + .6, height: T * sc + .6 }} />) }
  const cv = proj(view.lat, view.lng, view.zoom), at = (lat: number, lng: number) => { const p = proj(lat, lng, view.zoom); return { x: p[0] - cv[0] + size.w / 2, y: p[1] - cv[1] + size.h / 2 } }
  const sel = markers.find(m => m.id === selected)
  return (<div ref={box} className={`mm${dark ? ' dark' : ''}`} style={{ height, touchAction: active ? 'none' : 'auto' }} role="application" aria-label={label} tabIndex={0} onKeyDown={key2} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={e => { if (!active) return; const r = box.current!.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, vref.current.zoom + 1) }}>
    <div className="mm-tiles">{tiles}</div>
    {fail >= 3 && <p className="mm-off" role="status">Carte indisponible. {markers.map(k => <a key={k.id} href={`https://www.openstreetmap.org/?mlat=${k.lat}&mlon=${k.lng}#map=17/${k.lat}/${k.lng}`} target="_blank" rel="noreferrer">{k.label || 'Voir le lieu'} ({k.lat.toFixed(5)}, {k.lng.toFixed(5)})</a>)}</p>}
    {markers.map(m => { const p = at(m.lat, m.lng); return <button key={m.id} type="button" className={`mm-pin ${m.kind ?? 'place'}${m.id === selected ? ' sel' : ''}`} style={{ left: p.x, top: p.y }} aria-label={m.label || 'Lieu'} data-id={m.id} onClick={e => { e.stopPropagation(); if (e.detail === 0) onSelect?.(m.id) }}>{m.kind === 'agency' ? <img src={logo} alt="" draggable={false} /> : <b>{m.n ?? ''}</b>}</button> })}
    {pick && (() => { const p = at(pick.lat, pick.lng); return <i className="mm-pick" style={{ left: p.x, top: p.y }} aria-label="Position choisie" /> })()}
    {sel && (() => { const p = at(sel.lat, sel.lng); return <div className="mm-card" style={{ left: Math.max(130, Math.min(size.w - 130, p.x)), ...(p.y > 190 ? { top: p.y - 66, transform: 'translate(-50%,-100%)' } : { top: p.y + 12 }) }} onPointerDown={e => e.stopPropagation()}><b>{sel.label}</b>{sel.sub && <span>{sel.sub}</span>}<div><a href={`https://www.google.com/maps/dir/?api=1&destination=${sel.lat},${sel.lng}`} target="_blank" rel="noopener noreferrer">Itinéraire</a><a href={`https://waze.com/ul?ll=${sel.lat},${sel.lng}&navigate=yes`} target="_blank" rel="noopener noreferrer">Waze</a></div></div> })()}
    <div className="mm-ctl"><button type="button" aria-label="Zoom avant" onClick={() => zoomAt(size.w / 2, size.h / 2, view.zoom + 1)}>+</button><button type="button" aria-label="Zoom arrière" onClick={() => zoomAt(size.w / 2, size.h / 2, view.zoom - 1)}>−</button><button type="button" aria-label="Recentrer" onClick={() => setView(fit(markers, size.w, size.h))}>◎</button></div>
    {coarse && !active && <button type="button" className="mm-act" onClick={() => setActive(true)}>Toucher pour déplacer la carte</button>}
    {coarse && active && <button type="button" className="mm-done" onClick={() => setActive(false)}>Terminer</button>}
    <p className="mm-attr">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">contributeurs OpenStreetMap</a></p></div>)
}
