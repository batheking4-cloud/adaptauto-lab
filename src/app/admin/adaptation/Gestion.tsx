'use client'
import { useState } from 'react'
import Media from '@/lib/cms/Media'
import Video from './Video'
import { SECTIONS, TYPES, type Item, type Page } from '@/lib/adapt'
import { CATEGORIES, EQUIPEMENTS, REALISATIONS } from '@/lib/adaptTextes'
import { effacerDemande, enregistrer, reglages, suivre, supprimer } from './actions'
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export default function Gestion({ page0, items0, demandes0 }: { page0: Page; items0: Item[]; demandes0: any[] }) {
  const [p, setP] = useState(page0), [items, setItems] = useState(items0), [dem, setDem] = useState(demandes0), [onglet, setOnglet] = useState('page'), [msg, setMsg] = useState('')
  const dire = (a: Promise<string>) => { setMsg('…'); return a.catch(() => 'Échec, réessayez.').then(m => { setMsg(m); return m }) }
  const maj = (id: string, v: Partial<Item>) => setItems(l => l.map(i => i.id === id ? { ...i, ...v } : i))
  const cats = items.filter(i => i.type === 'categorie'), modules = items.filter(i => i.type === 'module')
  const noms = Object.fromEntries([...SECTIONS, ...modules.map(m => ['module:' + m.id, 'Module : ' + (m.data.titre || 'sans titre')])])
  const ordre = [...p.ordre.filter(k => noms[k]), ...Object.keys(noms).filter(k => !p.ordre.includes(k))]
  const bouge = (i: number, d: number) => { const o = [...ordre]; [o[i], o[i + d]] = [o[i + d], o[i]]; setP({ ...p, ordre: o }) }
  const texte = (l: string, v: string, f: (s: string) => void) => <label style={{ display: 'grid', gap: 4 }}>{l}<textarea className="input" rows={2} value={v ?? ''} onChange={e => f(e.target.value)} /></label>
  async function preparer() {
    // N’écrase aucun texte déjà saisi ; les nouvelles fiches restent en brouillon
    const liste: Item[] = onglet === 'categorie' ? cats.filter(c => CATEGORIES[c.slug] && !c.data.resume).map(c => ({ ...c, data: { ...c.data, resume: CATEGORIES[c.slug] } }))
      : (onglet === 'equipement' ? EQUIPEMENTS : REALISATIONS).filter(f => !items.some(x => x.type === onglet && x.slug === f.slug)).map((f, n) => ({ id: crypto.randomUUID(), type: onglet, slug: f.slug, data: f.data, position: items.filter(x => x.type === onglet).length + n, published: false }))
    let n = 0
    for (const i of liste) { if (!(await dire(enregistrer(i))).startsWith('✓')) return; n++; setItems(l => l.some(x => x.id === i.id) ? l.map(x => x.id === i.id ? i : x) : [...l, i]) }
    setMsg(n ? `✓ ${n} texte(s) ajouté(s). Ajoutez vos photos, puis publiez.` : 'Les textes préparés sont déjà en place.')
  }
  return <><h1>Gestion de l’adaptation automobile</h1><a href="/adaptation" target="_blank">Voir la page publique (mise à jour en une minute au plus)</a>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{[['page', 'Page et sections'], ...Object.entries(TYPES).map(([k, t]) => [k, t.label]), ['demandes', `Demandes (${dem.filter(d => d.statut === 'nouvelle').length})`]].map(([k, l]) => <button key={k} type="button" className="ad-choix" aria-pressed={onglet === k} onClick={() => { setOnglet(k); setMsg('') }}>{l}</button>)}</div>
    <p role="status">{msg}</p>
    {onglet === 'page' && <div className="card" style={{ padding: 16, display: 'grid', gap: 10 }}>
      {([['titre', 'Grand titre'], ['sous', 'Sous-titre'], ['bouton1', 'Premier bouton'], ['lien1', 'Lien du premier bouton'], ['bouton2', 'Second bouton'], ['lien2', 'Lien du second bouton'], ['confirmation', 'Message après une demande']] as const).map(([k, l]) => <div key={k}>{texte(l, p[k], v => setP({ ...p, [k]: v }))}</div>)}
      {ordre.map((k, i) => <fieldset key={k} style={{ display: 'grid', gap: 6, padding: 8 }}><legend>{noms[k]}</legend>
        <span><label><input type="checkbox" checked={!p.caches.includes(k)} onChange={e => setP({ ...p, caches: e.target.checked ? p.caches.filter(x => x !== k) : [...p.caches, k] })} /> Affichée</label> <button disabled={!i} aria-label="Monter" onClick={() => bouge(i, -1)}>↑</button> <button disabled={i === ordre.length - 1} aria-label="Descendre" onClick={() => bouge(i, 1)}>↓</button></span>
        {k !== 'hero' && !k.startsWith('module:') && <>{texte('Titre', p.titres[k], v => setP({ ...p, titres: { ...p.titres, [k]: v } }))}{texte('Texte', p.textes[k], v => setP({ ...p, textes: { ...p.textes, [k]: v } }))}</>}</fieldset>)}
      <p>Photos principale, atelier et galerie : <a href="/admin/images">Photos et médias, bibliothèque</a>.</p>
      <button className="btn" onClick={() => dire(reglages({ ...p, ordre }))}>Enregistrer la page</button></div>}
    {['categorie', 'equipement', 'realisation'].includes(onglet) && <button className="btn" onClick={preparer}>Ajouter les textes préparés</button>}
    {TYPES[onglet] && <>{items.filter(i => i.type === onglet).sort((a, b) => a.position - b.position).map(i => <details key={i.id} className="card" style={{ padding: 14 }}><summary><b>{i.data.titre || 'Sans titre'}</b> {i.published ? '· publié' : '· brouillon'}</summary><div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
      {TYPES[onglet].champs.map(([k, l, t, choix]) => { const set = (v: any) => maj(i.id, { data: { ...i.data, [k]: v } }), v = i.data[k]
        return <div key={k}>{t === 'case' ? <label><input type="checkbox" checked={!!v} onChange={e => set(e.target.checked)} /> {l}</label>
          : t === 'image' ? <><b>{l}</b><Media value={v} onChange={set} /></>
          : t === 'images' ? <><b>{l}</b><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{(v ?? []).map((u: string) => <span key={u}><img src={u} alt="" width={80} /><button onClick={() => set(v.filter((x: string) => x !== u))}>Retirer</button></span>)}</div><Media onChange={u => u && set([...(i.data[k] ?? []), u])} /></>
          : t === 'video' ? <Video label={l} value={v} onChange={set} />
          : t === 'cat' ? <label>{l} <select className="input" value={v ?? ''} onChange={e => set(e.target.value)}><option value="">Aucune</option>{cats.map(c => <option key={c.slug} value={c.slug}>{c.data.titre}</option>)}</select></label>
          : t === 'choix' ? <label>{l} <select className="input" value={v ?? ''} onChange={e => set(e.target.value)}>{choix!.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select></label>
          : t === 'area' ? texte(l, v, set) : <label>{l}<input className="input" value={v ?? ''} onChange={e => set(e.target.value)} /></label>}</div> })}
      <label>Ordre <input className="input" type="number" value={i.position} onChange={e => maj(i.id, { position: +e.target.value })} /></label>
      <label><input type="checkbox" checked={i.published} onChange={e => maj(i.id, { published: e.target.checked })} /> Publié</label>
      <span><button className="btn" onClick={() => dire(enregistrer(i))}>Enregistrer</button> <button onClick={async () => { if (confirm('Supprimer ?') && !await dire(supprimer(i.id))) setItems(l => l.filter(x => x.id !== i.id)) }}>Supprimer</button></span></div></details>)}
      <button className="btn" onClick={async () => { const titre = prompt('Titre ?'); if (!titre) return; const i: Item = { id: crypto.randomUUID(), type: onglet, slug: `${slug(titre) || onglet}-${Date.now().toString(36)}`, data: { titre }, position: items.filter(x => x.type === onglet).length, published: false }; if ((await dire(enregistrer(i))).startsWith('✓')) setItems(l => [...l, i]) }}>Ajouter</button></>}
    {onglet === 'demandes' && (dem.length ? dem.map(d => <div key={d.id} className="card" style={{ padding: 14 }}><b>{d.nom}</b> · <a href={'tel:' + d.telephone}>{d.telephone}</a> · {new Date(d.created_at).toLocaleDateString('fr-FR')}
      <dl>{Object.entries(d.data).map(([k, v]) => v ? <div key={k}><dt><b>{k}</b></dt><dd style={{ whiteSpace: 'pre-line' }}>{String(v)}</dd></div> : null)}</dl>
      {d.liens.map((u: string, n: number) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">Fichier {n + 1} </a>)}
      <select className="input" aria-label="Statut" value={d.statut} onChange={async e => { const s = e.target.value; if (!await dire(suivre(d.id, s))) setDem(l => l.map(x => x.id === d.id ? { ...x, statut: s } : x)) }}>{['nouvelle', 'en cours', 'traitée'].map(s => <option key={s}>{s}</option>)}</select>
      <button onClick={async () => { if (confirm('Effacer cette demande et ses fichiers ?') && !await dire(effacerDemande(d.id))) setDem(l => l.filter(x => x.id !== d.id)) }}>Effacer</button></div>) : <p>Aucune demande.</p>)}
  </>
}
