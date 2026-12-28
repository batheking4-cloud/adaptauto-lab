'use client'
import '@puckeditor/core/puck.css'
import { useEffect, useRef, useState } from 'react'
import { Puck } from '@puckeditor/core'
import { config } from '@/lib/cms/blocks'
import Media from '@/lib/cms/Media'
import { MODELES, creer } from '@/lib/cms/modeles'
import { Donnees } from '@/lib/cms/contexte'
import type { HomeData } from '@/components/v1/Home'
import { brouillon, publier, reglages, ajouterModele, supprimerModele, type Modele } from '../actions'
// Puck n’a pas de réglage de langue : ses libellés visibles sont traduits ici
const FR: Record<string, string> = { Blocks: 'Blocs', Outline: 'Plan', Fields: 'Réglages', Components: 'Blocs', 'No items': 'Aucun élément', 'No results': 'Aucun résultat', Duplicate: 'Dupliquer', Delete: 'Supprimer', 'Select parent': 'Sélectionner le bloc parent', undo: 'Annuler', redo: 'Rétablir', 'Toggle left sidebar': 'Afficher le panneau de gauche', 'Toggle right sidebar': 'Afficher le panneau de droite', 'Zoom viewport in': 'Agrandir l’aperçu', 'Zoom viewport out': 'Réduire l’aperçu' }
function useFrancais(zone: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const r = zone.current!
    const traduire = () => {
      const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT)
      for (let n = w.nextNode(); n; n = w.nextNode()) { const t = FR[n.nodeValue ?? '']; if (t && !n.parentElement?.closest('input,textarea,[contenteditable],aside')) n.nodeValue = t }
      r.querySelectorAll('[title],[aria-label]').forEach(e => ['title', 'aria-label'].forEach(a => { const t = FR[e.getAttribute(a) ?? '']; if (t) e.setAttribute(a, t) }))
    }
    const mo = new MutationObserver(traduire); mo.observe(r, { childList: true, subtree: true, characterData: true }); traduire()
    return () => mo.disconnect()
  }, [zone])
}
export default function Editor({ donnees, id, meta, initial, versions, modeles }: { modeles: Modele[]; donnees: HomeData; id: string; meta: any; initial: any; versions: { id: number; created_at: string; data: any }[] }) {
  const [m, setM] = useState(meta), [msg, setMsg] = useState(''), [panneau, setPanneau] = useState(false), [base, setBase] = useState({ n: 0, data: initial })
  const data = useRef(initial), timer = useRef<any>(null), file = useRef<Promise<any>>(Promise.resolve())
  // Les écritures passent l’une après l’autre pour qu’une ancienne ne remplace pas une récente
  const enfile = (f: () => Promise<string>, ok: string) => { setMsg('Enregistrement…'); file.current = file.current.then(f).then(e => setMsg(e || ok), () => setMsg('Échec de l’enregistrement')) }
  const sauver = () => { clearTimeout(timer.current); enfile(() => brouillon(id, data.current), 'Brouillon enregistré') }
  const zone = useRef<HTMLDivElement>(null), [miens, setMiens] = useState(modeles), [nom, setNom] = useState(''), [quoi, setQuoi] = useState('')
  useFrancais(zone)
  const ajouter = (blocs: any[]) => { const d = { ...data.current, content: [...(data.current?.content ?? []), ...blocs] }; data.current = d; setBase({ n: base.n + 1, data: d }); setPanneau(false); sauver() }
  const gerer = async (f: () => Promise<{ erreur: string; liste: Modele[] }>, ok: string) => { setMsg('Enregistrement…'); try { const r = await f(); if (!r.erreur) { setMiens(r.liste); setNom('') } setMsg(r.erreur || ok) } catch { setMsg('Échec de l’enregistrement') } }
  // Chaque copie reçoit de nouveaux identifiants, pour pouvoir ajouter deux fois le même modèle
  const copie = (blocs: any[]) => blocs.map(b => ({ ...structuredClone(b), props: { ...structuredClone(b.props), id: `${b.type}-${crypto.randomUUID()}` } }))
  return <Donnees.Provider value={donnees}><div ref={zone} style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#fff', color: '#111', overflow: 'auto' }}>
    <Puck key={base.n} config={config} data={base.data} headerTitle={m.title} viewports={[{ width: 390, label: 'Téléphone', icon: 'Smartphone' }, { width: 768, label: 'Tablette', icon: 'Tablet' }, { width: 1280, label: 'Ordinateur', icon: 'Monitor' }]}
      onChange={d => { if (JSON.stringify(d) === JSON.stringify(data.current)) return; data.current = d; setMsg('Modifié'); clearTimeout(timer.current); timer.current = setTimeout(sauver, 1500) }}
      renderHeaderActions={() => <><a href="/admin/constructeur">Pages</a><small role="status">{msg}</small><button onClick={sauver}>Enregistrer</button><button onClick={() => setPanneau(!panneau)}>Modèles, page et versions</button><button style={{ background: "#0158ad", color: "#fff", padding: "8px 14px", borderRadius: 4 }} onClick={() => { clearTimeout(timer.current); enfile(() => publier(id, data.current), "Publié") }}>Publier</button></>} />
    {panneau && <aside style={{ position: 'fixed', top: 60, right: 8, bottom: 8, width: 320, maxWidth: '92vw', overflow: 'auto', background: '#fff', border: '1px solid #ccc', borderRadius: 12, padding: 14, display: 'grid', gap: 8, alignContent: 'start', zIndex: 1001 }}>
      <button onClick={() => setPanneau(false)}>Fermer</button>
      <p role="status" style={{ margin: 0, fontSize: 13 }}>{msg}</p>
      <b>Ajouter un modèle de section</b><small>Il s’ajoute au bas du brouillon. Le site ne change qu’après « Publier ».</small>
      {MODELES.map(([n, blocs]) => <button key={n} style={{ border: '1px solid #ccc', borderRadius: 6, padding: 8, textAlign: 'left' }} onClick={() => ajouter(creer(blocs))}>+ {n}</button>)}
      <b>Mes modèles</b>
      {miens.map(x => <div key={x.id} style={{ display: 'flex', gap: 6 }}><button style={{ flex: 1, border: '1px solid #ccc', borderRadius: 6, padding: 8, textAlign: 'left' }} onClick={() => ajouter(copie(x.blocs))}>+ {x.nom}</button><button aria-label={`Supprimer le modèle ${x.nom}`} style={{ border: '1px solid #e2b4b0', borderRadius: 6, padding: '0 10px', color: '#a3221a' }} onClick={() => { if (confirm(`Supprimer le modèle « ${x.nom} » ?`)) gerer(() => supprimerModele(x.id), 'Modèle supprimé') }}>✕</button></div>)}
      <label>Enregistrer comme modèle<select style={{ width: '100%', border: '1px solid #ccc', padding: 6 }} value={quoi} onChange={e => setQuoi(e.target.value)}><option value="">Toute la page</option>{(data.current?.content ?? []).map((b: any, k: number) => <option key={b.props.id} value={b.props.id}>Bloc {k + 1} : {(config.components[b.type] as any)?.label ?? b.type}{b.props.titre ? `, ${b.props.titre}` : ''}</option>)}</select></label>
      <input aria-label="Nom du modèle" placeholder="Nom du modèle" maxLength={60} style={{ border: '1px solid #ccc', padding: 6 }} value={nom} onChange={e => setNom(e.target.value)} />
      <button onClick={() => gerer(() => ajouterModele(nom, (data.current?.content ?? []).filter((b: any) => !quoi || b.props.id === quoi)), 'Modèle enregistré')}>Enregistrer ce modèle</button>
      {([['title', 'Titre SEO'], ['slug', 'Adresse (après /p/)'], ['description', 'Description SEO']] as const).map(([k, l]) => <label key={k}>{l}<input style={{ width: '100%', border: '1px solid #ccc', padding: 6 }} value={m[k]} onChange={e => setM({ ...m, [k]: e.target.value })} /></label>)}
      <label><input type="checkbox" checked={!!m.in_menu} onChange={e => setM({ ...m, in_menu: e.target.checked })} /> Afficher dans le menu de l’accueil</label>
      <b>Image de partage</b><Media value={m.share_image} onChange={v => setM({ ...m, share_image: v })} />
      <button onClick={() => enfile(() => reglages(id, m), 'Réglages enregistrés')}>Enregistrer les réglages</button>
      <b>Versions publiées</b>
      {versions.map(v => <button key={v.id} onClick={() => { if (!confirm('Remplacer le brouillon par cette version ?')) return; data.current = v.data; setBase({ n: base.n + 1, data: v.data }); sauver() }}>Reprendre celle du {new Date(v.created_at).toLocaleString('fr-FR', { timeZone: 'Africa/Dakar' })}</button>)}
    </aside>}
  </div></Donnees.Provider>
}
