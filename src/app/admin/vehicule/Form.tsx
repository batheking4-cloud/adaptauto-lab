'use client'
import { createElement as h, useEffect, useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { VUES, type Item, type Showroom } from '@/lib/showroom'
import { loadViewer } from '@/app/vehicule/Showroom'
import { saveShowroom } from './actions'
type K = 'points' | 'panels' | 'specs' | 'gallery'
const TITRES: [K, string][] = [['points', 'Points interactifs'], ['panels', 'Panneaux'], ['specs', 'Fiche technique'], ['gallery', 'Galerie et vues']]
export default function Form({ init }: { init: Showroom }) {
  const [d, set] = useState(init), [msg, setMsg] = useState(''), [sel, setSel] = useState(''), [ready, setReady] = useState(false), mv = useRef<any>(null)
  useEffect(() => { loadViewer().then(() => setReady(true)) }, [])
  const maj = (f: (x: Showroom) => Showroom) => { set(f); setMsg('Non enregistré') }
  const up = (k: K, id: string, v: Partial<Item>) => maj(x => ({ ...x, [k]: x[k].map(r => r.id === id ? { ...r, ...v } : r) }))
  async function photo(k: K, r: Item, f?: File) {
    if (!f) return; setMsg('Envoi…')
    const sb = createClient(), path = `site/v1/${crypto.randomUUID()}.${f.name.split('.').pop()}`
    const { error } = await sb.storage.from('media').upload(path, f, { contentType: f.type })
    if (error) return setMsg('Envoi refusé : ' + error.message)
    const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl
    up(k, r.id, { photos: k === 'gallery' ? [url] : [...(r.photos ?? []), url] })
  }
  function placer(e: any) {
    const hit = sel && mv.current?.positionAndNormalFromPoint(e.clientX, e.clientY)
    if (hit) up('points', sel, { pos: `${hit.position.x.toFixed(3)} ${hit.position.y.toFixed(3)} ${hit.position.z.toFixed(3)}` })
  }
  return <><h1>Showroom véhicule</h1>
    <label>Titre<input className="input" value={d.title} onChange={e => maj(x => ({ ...x, title: e.target.value }))} /></label>
    <label>Description<textarea className="input" value={d.text} onChange={e => maj(x => ({ ...x, text: e.target.value }))} /></label>
    <p>Pour placer un point : choisissez « Placer » dans sa fiche, tournez la voiture, puis cliquez sur la carrosserie.</p>
    {ready && h('model-viewer', { ref: mv, src: '/3d/jetta.glb', 'camera-controls': true, onClick: placer, style: { width: '100%', height: 360, background: '#0a1630' } },
      d.points.filter(p => p.id === sel).map(p => h('span', { key: p.id + p.pos, slot: 'hotspot-sel', 'data-position': p.pos, style: { width: 16, height: 16, borderRadius: 8, background: '#f33' } })))}
    {TITRES.map(([k, t]) => <details key={k} className="card" style={{ padding: 16 }}><summary><b>{t}</b></summary>
      {d[k].map(r => <fieldset key={r.id} style={{ display: 'grid', gap: 8, padding: 12, margin: '12px 0' }}>
        <input className="input" aria-label="Titre" placeholder="Titre" value={r.titre} onChange={e => up(k, r.id, { titre: e.target.value })} />
        {k === 'specs' ? <input className="input" aria-label="Valeur" placeholder="Valeur" value={r.v ?? ''} onChange={e => up(k, r.id, { v: e.target.value })} />
          : <textarea className="input" aria-label="Explication" placeholder="Explication" value={r.texte} onChange={e => up(k, r.id, { texte: e.target.value })} />}
        {k === 'points' && <><button type="button" onClick={() => setSel(r.id)}>{sel === r.id ? 'Cliquez sur la voiture en haut' : 'Placer'}</button><select aria-label="Vue au clic" value={r.vue} onChange={e => up(k, r.id, { vue: e.target.value })}>{Object.entries(VUES).map(([v, l]) => <option key={v} value={v}>{l[0]}</option>)}</select></>}
        {k === 'panels' && <label><input type="checkbox" checked={!!r.on} onChange={e => up(k, r.id, { on: e.target.checked })} /> Afficher</label>}
        {k !== 'specs' && <>{r.photos?.map(u => <span key={u}><img src={u} alt="" width={90} /><button type="button" onClick={() => up(k, r.id, { photos: r.photos!.filter(x => x !== u) })}>Retirer</button></span>)}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => { photo(k, r, e.target.files?.[0]); e.target.value = '' }} /></>}
        <button type="button" onClick={() => confirm('Supprimer ?') && maj(x => ({ ...x, [k]: x[k].filter(y => y.id !== r.id) }))}>Supprimer</button>
      </fieldset>)}
      <button type="button" className="btn" onClick={() => maj(x => ({ ...x, [k]: [...x[k], { id: crypto.randomUUID(), titre: '', texte: '', photos: [], on: true, pos: '0 1.5 0', vue: 'trois' }] }))}>Ajouter</button>
    </details>)}
    <button type="button" className="btn" onClick={async () => { setMsg('Enregistrement…'); setMsg(await saveShowroom(d).catch(() => 'Échec, réessayez.')) }}>Enregistrer</button><p role="status">{msg}</p></>
}
