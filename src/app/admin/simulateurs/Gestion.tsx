'use client'
import { useState } from 'react'
import Media from '@/lib/cms/Media'
import type { Simu, Module } from '@/lib/simu'
import { effacer, enregistrer, suivre } from './actions'
const CHAMPS: [keyof Simu, string][] = [['titre', 'Titre'], ['accroche', 'Grand titre de la page'], ['court', 'Description courte (carte)'], ['texte', 'Présentation'], ['appel', 'Phrase d’accroche'], ['alt', 'Description de la photo principale'], ['bouton1', 'Bouton « découvrir »'], ['lien1', 'Sa destination'], ['bouton2', 'Bouton « devis »'], ['lien2', 'Sa destination (depuis la carte)'], ['galerieTitre', 'Titre de la galerie'], ['note', 'Note sous la description du formulaire'], ['confirmation', 'Message après une demande']]
export default function Gestion({ s0, demandes0, erreur }: { s0: Simu; demandes0: any[]; erreur: string }) {
  const [s, setS] = useState(s0), [dem, setDem] = useState(demandes0), [msg, setMsg] = useState('')
  const maj = (v: Partial<Simu>) => setS(x => ({ ...x, ...v }))
  const liste = <T,>(k: 'modules' | 'galerie', i: number, v: Partial<T>) => setS(x => ({ ...x, [k]: (x[k] as any[]).map((e, j) => j === i ? { ...e, ...v } : e) }))
  const ordre = (k: 'modules' | 'galerie', i: number) => { const bouge = (d: number) => { const l = [...s[k]] as any[]; [l[i], l[i + d]] = [l[i + d], l[i]]; maj({ [k]: l }) }
    return <span className="flex gap-3"><button disabled={!i} onClick={() => bouge(-1)}>↑ Monter</button><button disabled={i === s[k].length - 1} onClick={() => bouge(1)}>↓ Descendre</button><button onClick={() => confirm('Supprimer ?') && maj({ [k]: (s[k] as any[]).filter((_, j) => j !== i) })}>Supprimer</button></span> }
  const zone = (l: string, v: string, f: (v: string) => void) => <label className="grid gap-1">{l}<textarea className="input" rows={2} value={v} onChange={e => f(e.target.value)} /></label>
  const sauver = () => { setMsg('…'); enregistrer(s).then(setMsg, () => setMsg('Échec, réessayez.')) }
  return <div className="grid gap-4"><h1 className="text-3xl font-semibold tracking-tight">Conception de Simulateurs</h1><a href="/simulateurs" target="_blank">Voir la page publique (mise à jour en une minute au plus)</a>
    <div className="card grid gap-3" style={{ padding: 16 }}><label><input type="checkbox" checked={s.actif} onChange={e => maj({ actif: e.target.checked })} /> Service activé</label>
      {CHAMPS.map(([k, l]) => <div key={k}>{zone(l, s[k] as string, v => maj({ [k]: v }))}</div>)}<b>Photo principale</b><Media value={s.photo} onChange={photo => maj({ photo })} /></div>
    <h2 className="text-xl font-semibold">Modules de présentation</h2>
    {s.modules.map((m, i) => <details key={i} className="card" style={{ padding: 14 }}><summary><b>{m.titre || 'Sans titre'}</b> {m.visible ? '· affiché' : '· masqué'}</summary><div className="grid gap-3">
      {zone('Titre', m.titre, titre => liste<Module>('modules', i, { titre }))}{zone('Texte', m.texte, texte => liste<Module>('modules', i, { texte }))}<Media value={m.image} onChange={image => liste<Module>('modules', i, { image })} />
      <label><input type="checkbox" checked={m.visible} onChange={e => liste<Module>('modules', i, { visible: e.target.checked })} /> Affiché</label>{ordre('modules', i)}</div></details>)}
    <button className="btn" onClick={() => maj({ modules: [...s.modules, { titre: '', texte: '', image: '', visible: false }] })}>Ajouter un module</button>
    <h2 className="text-xl font-semibold">Galerie (prototypes et réalisations réelles)</h2>
    {s.galerie.map((g, i) => <div key={i} className="card grid gap-3" style={{ padding: 14 }}><Media value={g.url} onChange={url => liste('galerie', i, { url })} />{zone('Description de l’image', g.alt, alt => liste('galerie', i, { alt }))}{ordre('galerie', i)}</div>)}
    <button className="btn" onClick={() => maj({ galerie: [...s.galerie, { url: '', alt: '' }] })}>Ajouter une image</button>
    <div style={{ position: 'sticky', bottom: 90 }}><button className="btn" onClick={sauver}>Enregistrer le service</button><p role="status">{msg}</p></div>
    <h2 className="text-xl font-semibold">Demandes de devis ({dem.filter(d => d.statut === 'nouvelle').length} nouvelle(s))</h2>{erreur && <p role="alert">{erreur}</p>}
    {!dem.length && !erreur && <p>Aucune demande.</p>}
    {dem.map(d => <div key={d.id} className="card" style={{ padding: 14 }}><b>{d.nom}</b> · <a href={'tel:' + d.telephone}>{d.telephone}</a> · {new Date(d.created_at).toLocaleDateString('fr-FR')}
      {Object.entries(d.data).map(([k, v]) => v ? <p key={k} style={{ whiteSpace: 'pre-line' }}><b>{k} : </b>{String(v)}</p> : null)}
      <select className="input" aria-label="Statut" value={d.statut} onChange={async e => { const statut = e.target.value, r = await suivre(d.id, statut); if (r) setMsg(r); else setDem(l => l.map(x => x.id === d.id ? { ...x, statut } : x)) }}>{['nouvelle', 'en cours', 'traitée'].map(x => <option key={x}>{x}</option>)}</select>
      <button onClick={async () => { if (!confirm('Effacer cette demande ?')) return; const r = await effacer(d.id); if (r) setMsg(r); else setDem(l => l.filter(x => x.id !== d.id)) }}>Effacer</button></div>)}
  </div>
}
