'use client'
import { useState } from 'react'
import { envoyer } from './actions'
import { reduire } from '@/lib/image'
export function Medias({ d, titre }: { d: any; titre: string }) {
  const v = /^https:\/\//.test(d.video || '') ? d.video : ''
  return <>{d.galerie?.length > 0 && <div className="g">{d.galerie.map((u: string, i: number) => <img key={u} src={u} alt={`${titre}, photo ${i + 1}`} loading="lazy" />)}</div>}
    {v && (/\.(mp4|webm)$/i.test(v) ? <video src={v} controls preload="metadata" /> : <p><a href={v} target="_blank" rel="noopener noreferrer">Voir la vidéo</a></p>)}</>
}
export function Realisations({ liste, cats }: { liste: any[]; cats: [string, string][] }) {
  const [f, setF] = useState('')
  if (!liste.length) return <p>Nos réalisations seront présentées ici.</p>
  return <><p>{[['', 'Toutes'], ...cats.filter(c => liste.some(r => r.data.categorie === c[0]))].map(([k, l]) => <button key={k} className="b" aria-pressed={f === k} style={{ opacity: f === k ? 1 : .55 }} onClick={() => setF(k)}>{l}</button>)}</p>
    <div className="g">{liste.filter(r => !f || r.data.categorie === f).map(r => <details key={r.id} className="c"><summary>{r.data.image && <img src={r.data.image} alt="" />}<b>{r.data.titre}</b></summary><p>{r.data.resume}</p>{['avant', 'apres'].map(k => r.data[k] && <figure key={k}><img src={r.data[k]} alt={`${r.data.titre}, ${k}`} /><figcaption>{k === 'avant' ? 'Avant' : 'Après'}</figcaption></figure>)}<Medias d={r.data} titre={r.data.titre} /></details>)}</div></>
}
export function Demande({ besoins, note }: { besoins: string[]; note: string }) {
  const [msg, setMsg] = useState(''), [ok, setOk] = useState(''), [busy, setBusy] = useState(false)
  async function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg('Envoi…')
    try {
      const fd = new FormData(e.currentTarget), fichiers = fd.getAll('fichiers').filter((f): f is File => f instanceof File && f.size > 0)
      if (fichiers.length > 3) throw new Error('Trois fichiers au maximum.')
      fd.delete('fichiers'); let total = 0
      for (const f of fichiers) { const g = f.type === 'application/pdf' ? f : await reduire(f, 1600); total += g.size; fd.append('fichiers', g) }
      if (total > 4e6) throw new Error('Fichiers trop lourds : 4 Mo au total.')
      const r = await envoyer(fd); if (r.ok) setOk(r.message); else setMsg(r.message)
    } catch (e: any) { setMsg(e.message?.length < 120 ? e.message : 'Envoi impossible. Appelez-nous ou réessayez.') }
    setBusy(false)
  }
  if (ok) return <p className="c" role="status">{ok}</p>
  const champ = (n: string, l: string, p: any = {}) => <label>{l}<input name={n} maxLength={120} {...p} /></label>
  return <form onSubmit={soumettre}>{champ('nom', 'Nom et prénom', { required: true, autoComplete: 'name' })}{champ('telephone', 'Téléphone', { required: true, type: 'tel', autoComplete: 'tel' })}{champ('email', 'E-mail', { type: 'email', autoComplete: 'email' })}
    <label>Type de besoin<select name="besoin">{[...besoins, 'Rendez-vous', 'Autre'].map(b => <option key={b}>{b}</option>)}</select></label>{champ('vehicule', 'Type de véhicule')}{champ('modele', 'Marque et modèle')}{champ('annee', 'Année', { inputMode: 'numeric' })}
    <label>Transmission<select name="transmission"><option>Je ne sais pas</option><option>Automatique</option><option>Manuelle</option></select></label><label>Contact préféré<select name="contact"><option>Téléphone</option><option>WhatsApp</option><option>E-mail</option></select></label>
    <label className="large">Votre projet<textarea name="projet" rows={5} maxLength={2000} required /><small>{note}</small></label>
    <label className="large">Photos ou documents (facultatif, 3 fichiers, 4 Mo au total)<input type="file" name="fichiers" multiple accept="image/jpeg,image/png,image/webp,application/pdf" /></label>
    <input className="piege" name="site_web" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <label className="large" style={{ display: 'flex' }}><input type="checkbox" name="accord" required /> J’accepte que ces informations soient conservées pour traiter ma demande.</label>
    <div className="large"><button className="b" disabled={busy}>Envoyer ma demande</button><p role="alert">{msg}</p></div></form>
}
