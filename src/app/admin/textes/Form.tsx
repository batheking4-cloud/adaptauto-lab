'use client'
import { useState } from 'react'
import { LIBELLES, type Libelles } from '@/lib/libelles'
import { enregistrer } from './actions'
export default function Form({ v0 }: { v0: Libelles }) {
  const [v, setV] = useState(v0), [msg, setMsg] = useState('')
  return <div className="grid gap-3"><h1 className="text-3xl font-semibold tracking-tight">Textes de l’accueil</h1><p>Laissez un champ vide pour garder le texte d’origine. Un titre saisi dans le Constructeur reste prioritaire.</p>
    {LIBELLES.map(([k, l, d]) => <label key={k} className="grid gap-1">{l}<input className="input" maxLength={400} placeholder={d} value={v[k] ?? ''} onChange={e => setV({ ...v, [k]: e.target.value })} /></label>)}
    <div style={{ position: 'sticky', bottom: 90 }}><button className="btn" onClick={() => { setMsg('…'); enregistrer(v).then(setMsg, () => setMsg('Échec, réessayez.')) }}>Enregistrer les textes</button><p role="status">{msg}</p></div></div>
}
