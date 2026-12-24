'use client'
import { useEffect, useRef, useState } from 'react'
const VUES: [string, string][] = [['side', 'profil'], ['front34', 'trois quarts avant'], ['front', 'face'], ['rear34', 'trois quarts arrière'], ['rear', 'arrière']]
export function Carrousel() {
  const r = useRef<HTMLDivElement>(null), x = useRef<number | null>(null)
  const go = (d: number) => r.current?.scrollBy({ left: d * r.current.clientWidth, behavior: 'smooth' })
  return (<div className="gx-car"><div ref={r} className="gx-slides"
    onPointerDown={e => { if (e.pointerType === 'mouse') x.current = e.clientX }} onPointerUp={e => { if (x.current !== null && Math.abs(e.clientX - x.current) > 40) go(e.clientX < x.current ? 1 : -1); x.current = null }}>
    {VUES.map(([f, l]) => <figure key={f}><div><img src={`/eos/${f}.webp`} alt={`Volkswagen EOS, ${l}`} draggable={false} />{f === 'side' && <img className="gx-logo" src="/logo.png" alt="Logo AUTO’NOMIE" />}</div></figure>)}
  </div><p><button type="button" className="gx-btn" aria-label="Photo précédente" onClick={() => go(-1)}>‹</button> <button type="button" className="gx-btn" aria-label="Photo suivante" onClick={() => go(1)}>›</button></p></div>)
}
export function Ecrans({ base }: { base: string }) {
  const [ok, setOk] = useState<string[]>([])
  useEffect(() => { [1, 2, 3, 4].forEach(n => { const i = new Image(), u = `${base}/slots/ecran-${n}`; i.onload = () => setOk(a => a.includes(u) ? a : [...a, u].sort()); i.src = u }) }, [base])
  if (!ok.length) return null
  return (<section className="sx-block"><header className="sx-sechead"><h2>L’espace élève</h2></header><div className="gx-shots">{ok.map(u => <img key={u} src={u} alt="Capture de l’espace élève" />)}</div></section>)
}
export function Route() {
  return (<div className="gx-road" aria-hidden="true">
    <div className="gx-feu"><i /><i /><i /></div><b className="gx-stop">STOP</b><b className="gx-l">L</b>
    <svg className="gx-voiture" viewBox="0 0 64 32" width="72"><path d="M4 22v-7l10-2 8-8h18l10 9 10 2v6z" fill="#424245" /><circle cx="17" cy="24" r="6" /><circle cx="49" cy="24" r="6" /></svg>
    {[0, 1, 2, 3].map(i => <svg key={i} className="gx-plot" viewBox="0 0 30 36" width="30"><path d="M12 2h6l7 28H5z" fill="#f26a1b" /><path d="M10 12h10l2 7H8z" fill="#fff" /><rect y="30" width="30" height="5" rx="2" fill="#c94f0c" /></svg>)}
  </div>)
}
