'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { SLOTS } from '@/lib/slots'
export default function Emplacements() {
  const [open, setOpen] = useState(true), [msg, setMsg] = useState(''), [v, setV] = useState(0)
  const bucket = () => createClient().storage.from('media')
  const send = async (k: string, f?: File) => {
    if (!f) return
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 3e6) return setMsg('Refusé : JPG, PNG ou WebP de 3 Mo maximum.')
    setMsg('Envoi…'); const { error } = await bucket().upload(`slots/${k}`, f, { upsert: true, contentType: f.type, cacheControl: '60' })
    setMsg(error ? `Échec : ${error.message}` : 'Photo enregistrée. Visible sur le site d’ici une minute.'); setV(Date.now())
  }
  const del = async (k: string) => { const { error } = await bucket().remove([`slots/${k}`]); setMsg(error ? `Échec : ${error.message}` : 'Photo retirée.'); setV(Date.now()) }
  return (<section className="emplac glass p-4 grid gap-3">
    <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>Photos du site</button>
    {open && <><p>JPG, PNG ou WebP, 3 Mo maximum. Respectez la taille indiquée (largeur × hauteur), sujet centré avec une marge, photo nette, de jour, sans texte ajouté. Utilisez vos propres photos. Captures : floutez les noms et visages d’élèves.</p>
      <p role="status"><b>{msg}</b></p>
      {SLOTS.map(([k, label, size]) => <div key={k} className="flex flex-wrap items-center gap-3">
        <img src={`${bucket().getPublicUrl(`slots/${k}`).data.publicUrl}?v=${v}`} alt="" width={80} height={56} style={{ objectFit: 'cover' }} onError={e => { e.currentTarget.style.visibility = 'hidden' }} onLoad={e => { e.currentTarget.style.visibility = 'visible' }} />
        <span style={{ flex: 1, minWidth: 160 }}><b>{label}</b><br /><small>{size} px</small></span>
        <input type="file" accept="image/jpeg,image/png,image/webp" aria-label={label} onChange={e => send(k, e.target.files?.[0])} />
        <button type="button" className="btn" onClick={() => del(k)}>Retirer</button></div>)}</>}
  </section>)
}
