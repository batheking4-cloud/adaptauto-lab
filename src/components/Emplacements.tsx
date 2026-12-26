'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { reduire } from '@/lib/image'
import { SLOTS } from '@/lib/slots'
const GROUPES: [string, RegExp][] = [['Adaptation', /^adapt-/], ['Cours de perfectionnement', /^perfectionnement/], ['Captures de l’espace élève', /^ecran/], ['Logos, EOS et connexion', /^(logo|eos-|connexion)/], ['Accueil', /./]]
const ORDRE = ['Accueil', 'Cours de perfectionnement', 'Adaptation', 'Captures de l’espace élève', 'Logos, EOS et connexion']
export default function Emplacements() {
  const [open, setOpen] = useState(true), [msg, setMsg] = useState(''), [v, setV] = useState(0)
  const bucket = () => createClient().storage.from('media')
  const [attente, setAttente] = useState<Record<string, { f: File; url: string }>>({}), [envoi, setEnvoi] = useState(false)
  // La photo choisie est seulement affichée en aperçu : rien ne change sur le site avant « Enregistrer »
  const choisir = async (k: string, f?: File) => {
    if (!f) return
    try { f = await reduire(f) } catch (e: any) { return setMsg(e.message) }
    setAttente(a => ({ ...a, [k]: { f: f!, url: URL.createObjectURL(f!) } })); setMsg('Cliquez sur « Enregistrer » pour publier.')
  }
  const enregistrer = async () => {
    setEnvoi(true); setMsg('Envoi…'); const rates: string[] = []; let ok = 0
    for (const [k, { f }] of Object.entries(attente)) {
      const { error } = await bucket().upload(`slots/${k}`, f, { upsert: true, contentType: f.type, cacheControl: '60' }).catch(e => ({ error: e as Error }))
      if (error) rates.push(`${k} : ${error.message}`); else { ok++; setAttente(a => { const b = { ...a }; delete b[k]; return b }) }
    }
    setEnvoi(false); setV(Date.now()); setMsg(rates.length ? `Échec : ${rates.join(' ; ')}` : `${ok} photo(s) enregistrée(s). Rechargez le site dans une minute.`)
  }
  const nb = Object.keys(attente).length
  const bouton = <button type="button" className="btn" disabled={!nb || envoi} onClick={enregistrer}>Enregistrer{nb ? ` (${nb})` : ''}</button>
  const del = async (k: string) => { const { error } = await bucket().remove([`slots/${k}`]); setMsg(error ? `Échec : ${error.message}` : 'Photo retirée.'); setV(Date.now()) }
  return (<section className="emplac glass p-4 grid gap-3">
    <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>Photos du site</button>
    {open && <><p>JPG, PNG ou WebP ; les grandes photos sont réduites automatiquement. Choisissez vos photos puis cliquez sur « Enregistrer ». Respectez la taille indiquée (largeur × hauteur), sujet centré avec une marge, photo nette, de jour, sans texte ajouté. Utilisez vos propres photos. Captures : floutez les noms et visages d’élèves.</p>
      <p role="status"><b>{msg}</b></p>{bouton}
      {[...GROUPES].sort((a, b) => ORDRE.indexOf(a[0]) - ORDRE.indexOf(b[0])).map(([titre, filtre]) => <details key={titre} open={titre === 'Accueil'} className="grid gap-3"><summary style={{ cursor: 'pointer', fontWeight: 700, padding: '8px 0' }}>{titre}</summary>
      {SLOTS.filter(s => GROUPES.find(g => g[1].test(s[0]))![0] === titre && filtre).map(([k, label, size]) => <div key={k} className="flex flex-wrap items-center gap-3 py-2">
        <img src={attente[k]?.url ?? `${bucket().getPublicUrl(`slots/${k}`).data.publicUrl}?v=${v}`} alt="" width={132} height={88} style={{ objectFit: 'cover' }} onError={e => { e.currentTarget.style.visibility = 'hidden' }} onLoad={e => { e.currentTarget.style.visibility = 'visible' }} />
        <span style={{ flex: 1, minWidth: 160 }}><b>{label}</b>{/^eos-/.test(k) && <em> · non affiché</em>}<br /><small>{size} px{attente[k] ? ' · à enregistrer' : ''}</small></span>
        <input type="file" accept="image/jpeg,image/png,image/webp" aria-label={label} onChange={e => { choisir(k, e.target.files?.[0]); e.target.value = '' }} />
        <button type="button" className="btn" onClick={() => del(k)}>Retirer</button></div>)}</details>)}<div style={{ position: 'sticky', bottom: 8, justifySelf: 'start' }}>{bouton}</div></>}
  </section>)
}
