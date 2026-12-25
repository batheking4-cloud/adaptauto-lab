'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MENU, PERSO, type Perso } from '@/lib/cms/admin'
import { sauver } from './actions'
export default function Form({ init }: { init: Perso }) {
  const [p, set] = useState(init), [msg, setMsg] = useState(''), router = useRouter()
  const ordre = [...p.ordre, ...PERSO.ordre.filter(h => !p.ordre.includes(h))]
  const bouge = (i: number, d: number) => { const o = [...ordre]; [o[i], o[i + d]] = [o[i + d], o[i]]; set({ ...p, ordre: o }) }
  const save = async (v: Perso) => { set(v); setMsg(await sauver(v).catch(() => 'Échec, réessayez.')); router.refresh() }
  return <><h1>Personnaliser l’administration</h1>
    <div className="card" style={{ padding: 16 }}><b>Menu</b>{ordre.map((h, i) => <div key={h} style={{ display: 'flex', gap: 8, padding: 4 }}>
      <label style={{ flex: 1 }}><input type="checkbox" checked={!p.caches.includes(h)} onChange={e => set({ ...p, caches: e.target.checked ? p.caches.filter(x => x !== h) : [...p.caches, h] })} /> {MENU.find(m => m[0] === h)?.[1]}</label>
      <button disabled={!i} aria-label="Monter" onClick={() => bouge(i, -1)}>↑</button><button disabled={i === ordre.length - 1} aria-label="Descendre" onClick={() => bouge(i, 1)}>↓</button></div>)}</div>
    <div className="card" style={{ padding: 16, display: 'grid', gap: 8 }}>
      <label>Fond <input type="color" value={p.fond || '#111111'} onChange={e => set({ ...p, fond: e.target.value })} /></label>
      <label>Couleur des titres <input type="color" value={p.texte || '#ffffff'} onChange={e => set({ ...p, texte: e.target.value })} /></label>
      <label>Arrondi des cartes et boutons <input type="range" min={0} max={40} value={Math.max(0, p.arrondi)} onChange={e => set({ ...p, arrondi: +e.target.value })} /></label></div>
    <button className="btn" onClick={() => save(p)}>Enregistrer</button><button onClick={() => save(PERSO)}>Revenir à l’apparence d’origine</button><p role="status">{msg}</p></>
}
