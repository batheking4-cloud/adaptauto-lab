'use client'
import { useState } from 'react'
import { envoyer } from './actions'
export default function Devis({ note }: { note: string }) {
  const [msg, setMsg] = useState(''), [ok, setOk] = useState(''), [busy, setBusy] = useState(false)
  async function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const fd = new FormData(e.currentTarget); setBusy(true); setMsg('Envoi…')
    try { const r = await envoyer(fd); if (r.ok) setOk(r.message); else setMsg(r.message) } catch { setMsg('Envoi impossible. Appelez-nous ou réessayez.') }
    setBusy(false)
  }
  if (ok) return <p className="c" role="status">{ok}</p>
  const champ = (n: string, l: string, p: any = {}) => <label>{l}<input name={n} maxLength={120} {...p} /></label>
  return <form onSubmit={soumettre}>{champ('nom', 'Nom et prénom', { required: true, autoComplete: 'name' })}{champ('telephone', 'Téléphone', { required: true, type: 'tel', autoComplete: 'tel' })}{champ('email', 'E-mail', { required: true, type: 'email', autoComplete: 'email' })}
    <label>Type de projet<select name="type">{['Auto-école', 'Professionnel', 'Passionné', 'Autre'].map(x => <option key={x}>{x}</option>)}</select></label>
    <label className="large">Simulateur souhaité<textarea name="description" rows={4} maxLength={2000} required /><small>{note}</small></label>
    {champ('budget', 'Budget estimatif (facultatif)')}<label className="large">Message complémentaire<textarea name="message" rows={3} maxLength={2000} /></label>
    <input className="piege" name="site_web" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <label className="large" style={{ display: 'flex' }}><input type="checkbox" name="accord" required /> J’accepte que ces informations soient conservées pour traiter ma demande.</label>
    <div className="large"><button className="b" disabled={busy}>Envoyer ma demande</button><p role="alert">{msg}</p></div></form>
}
