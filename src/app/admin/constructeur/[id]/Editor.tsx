'use client'
import '@puckeditor/core/puck.css'
import { useRef, useState } from 'react'
import { Puck } from '@puckeditor/core'
import { config } from '@/lib/cms/blocks'
import Media from '@/lib/cms/Media'
import { MODELES, creer } from '@/lib/cms/modeles'
import { Donnees } from '@/lib/cms/contexte'
import type { HomeData } from '@/components/v1/Home'
import { brouillon, publier, reglages } from '../actions'
export default function Editor({ donnees, id, meta, initial, versions }: { donnees: HomeData; id: string; meta: any; initial: any; versions: { id: number; created_at: string; data: any }[] }) {
  const [m, setM] = useState(meta), [msg, setMsg] = useState(''), [panneau, setPanneau] = useState(false), [base, setBase] = useState({ n: 0, data: initial })
  const data = useRef(initial), timer = useRef<any>(null), file = useRef<Promise<any>>(Promise.resolve())
  // Les écritures passent l’une après l’autre pour qu’une ancienne ne remplace pas une récente
  const enfile = (f: () => Promise<string>, ok: string) => { setMsg('Enregistrement…'); file.current = file.current.then(f).then(e => setMsg(e || ok), () => setMsg('Échec de l’enregistrement')) }
  const sauver = () => { clearTimeout(timer.current); enfile(() => brouillon(id, data.current), 'Brouillon enregistré') }
  return <Donnees.Provider value={donnees}><div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#fff', color: '#111', overflow: 'auto' }}>
    <Puck key={base.n} config={config} data={base.data} headerTitle={m.title} viewports={[{ width: 390, label: 'Téléphone', icon: 'Smartphone' }, { width: 768, label: 'Tablette', icon: 'Tablet' }, { width: 1280, label: 'Ordinateur', icon: 'Monitor' }]}
      onChange={d => { if (JSON.stringify(d) === JSON.stringify(data.current)) return; data.current = d; setMsg('Modifié'); clearTimeout(timer.current); timer.current = setTimeout(sauver, 1500) }}
      renderHeaderActions={() => <><a href="/admin/constructeur">Pages</a><small role="status">{msg}</small><button onClick={sauver}>Enregistrer</button><button onClick={() => setPanneau(!panneau)}>Modèles, page et versions</button><button style={{ background: "#0158ad", color: "#fff", padding: "8px 14px", borderRadius: 4 }} onClick={() => { clearTimeout(timer.current); enfile(() => publier(id, data.current), "Publié") }}>Publier</button></>} />
    {panneau && <aside style={{ position: 'fixed', top: 60, right: 8, bottom: 8, width: 320, maxWidth: '92vw', overflow: 'auto', background: '#fff', border: '1px solid #ccc', borderRadius: 12, padding: 14, display: 'grid', gap: 8, alignContent: 'start', zIndex: 1001 }}>
      <button onClick={() => setPanneau(false)}>Fermer</button>
      <b>Ajouter un modèle de section</b><small>Il s’ajoute au bas du brouillon. Le site ne change qu’après « Publier ».</small>
      {MODELES.map(([nom, blocs]) => <button key={nom} style={{ border: '1px solid #ccc', borderRadius: 6, padding: 8, textAlign: 'left' }} onClick={() => { const d = { ...data.current, content: [...(data.current?.content ?? []), ...creer(blocs)] }; data.current = d; setBase({ n: base.n + 1, data: d }); setPanneau(false); sauver() }}>+ {nom}</button>)}
      {([['title', 'Titre SEO'], ['slug', 'Adresse (après /p/)'], ['description', 'Description SEO']] as const).map(([k, l]) => <label key={k}>{l}<input style={{ width: '100%', border: '1px solid #ccc', padding: 6 }} value={m[k]} onChange={e => setM({ ...m, [k]: e.target.value })} /></label>)}
      <label><input type="checkbox" checked={!!m.in_menu} onChange={e => setM({ ...m, in_menu: e.target.checked })} /> Afficher dans le menu de l’accueil</label>
      <b>Image de partage</b><Media value={m.share_image} onChange={v => setM({ ...m, share_image: v })} />
      <button onClick={() => enfile(() => reglages(id, m), 'Réglages enregistrés')}>Enregistrer les réglages</button>
      <b>Versions publiées</b>
      {versions.map(v => <button key={v.id} onClick={() => { if (!confirm('Remplacer le brouillon par cette version ?')) return; data.current = v.data; setBase({ n: base.n + 1, data: v.data }); sauver() }}>Reprendre celle du {new Date(v.created_at).toLocaleString('fr-FR', { timeZone: 'Africa/Dakar' })}</button>)}
    </aside>}
  </div></Donnees.Provider>
}
