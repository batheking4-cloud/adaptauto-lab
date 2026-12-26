'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
// Envoi direct vers l’espace « videos » (supabase/22_videos.sql) ; un lien https reste possible
export default function Video({ label, value, onChange }: { label: string; value?: string; onChange: (v: string) => void }) {
  const [msg, setMsg] = useState('')
  async function envoyer(f?: File) {
    if (!f) return
    if (!['video/mp4', 'video/webm'].includes(f.type)) return setMsg('Format accepté : MP4 ou WebM.')
    if (f.size > 25 * 1024 * 1024) return setMsg('Vidéo trop lourde : 25 Mo au maximum.')
    setMsg('Envoi…')
    try {
      const s = createClient().storage.from('videos'), name = `${crypto.randomUUID()}.${f.type.split('/')[1]}`
      const { error } = await s.upload(name, f, { contentType: f.type })
      if (error) return setMsg('Envoi refusé : ' + error.message)
      onChange(s.getPublicUrl(name).data.publicUrl); setMsg('Vidéo envoyée. Cliquez sur « Enregistrer » pour la garder.')
    } catch { setMsg('Échec de l’envoi, réessayez.') }
  }
  return <div style={{ display: 'grid', gap: 6 }}><label>{label}<input className="input" value={value ?? ''} onChange={e => onChange(e.target.value)} /></label>
    {value && /\.(mp4|webm)$/i.test(value) && <video src={value} controls preload="metadata" style={{ maxWidth: 360, width: '100%' }} />}
    <label>Ou envoyer une vidéo (MP4 ou WebM, 25 Mo au maximum)<input type="file" accept="video/mp4,video/webm" onChange={e => { envoyer(e.target.files?.[0]); e.target.value = '' }} /></label>
    <small role="status">{msg}</small></div>
}
