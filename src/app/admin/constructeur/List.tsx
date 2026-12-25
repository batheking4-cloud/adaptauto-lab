'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { creer, retirer } from './actions'
export default function List({ pages }: { pages: { id: string; slug: string; title: string; enLigne: boolean }[] }) {
  const [t, setT] = useState(''), [msg, setMsg] = useState(''), router = useRouter()
  const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const fin = async (a: Promise<string>) => { setMsg(await a.catch(() => 'Échec, réessayez.')); router.refresh() }
  return <><h1>Constructeur de site</h1>
    <div className="card" style={{ padding: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}><input className="input" aria-label="Titre de la nouvelle page" placeholder="Titre de la nouvelle page" value={t} onChange={e => setT(e.target.value)} /><button className="btn" disabled={!slug(t)} onClick={() => { fin(creer(t, slug(t))); setT('') }}>Créer la page</button></div>
    {!pages.some(p => p.slug === 'accueil') && <button className="btn" onClick={() => fin(creer('Accueil', 'accueil'))}>Reprendre l’accueil actuel dans le constructeur</button>}
    <p role="status">{msg}</p>
    {pages.map(p => <div key={p.id} className="card" style={{ padding: 16, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}><b style={{ flex: 1 }}>{p.title}<br /><small>/p/{p.slug}, {p.enLigne ? 'en ligne' : 'brouillon'}</small></b>
      <a className="btn" href={'/admin/constructeur/' + p.id}>Modifier</a>
      {p.enLigne && <><a href={'/p/' + p.slug} target="_blank">Voir</a><button onClick={() => fin(retirer(p.id, false))}>Mettre hors ligne</button></>}
      <button onClick={() => fin(creer(p.title + ' (copie)', `${p.slug}-copie`, p.id))}>Dupliquer</button>
      <button onClick={() => confirm('Supprimer définitivement cette page ?') && fin(retirer(p.id, true))}>Supprimer</button></div>)}
    <p>Vos modèles : dupliquez une page pour repartir de sa mise en forme.</p></>
}
