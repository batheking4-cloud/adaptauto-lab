'use client'
import { useState } from 'react'
import { reduire } from '@/lib/image'
import { createClient } from '@/lib/supabase/client'
// Médiathèque : envoi et réutilisation des images du dossier media/site/cms
export default function Media({ value, onChange }: { value?: string; onChange: (v: string) => void }) {
  const [list, setList] = useState<string[] | null>(null), [msg, setMsg] = useState('')
  const url = (n: string) => createClient().storage.from('media').getPublicUrl('site/cms/' + n).data.publicUrl
  async function ouvrir() {
    const { data, error } = await createClient().storage.from('media').list('site/cms', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })
    if (error) return setMsg(error.message); setList(data.map(f => f.name))
  }
  async function envoyer(f?: File) {
    if (!f) return; setMsg('Envoi…')
    try { f = await reduire(f) } catch (e: any) { return setMsg(e.message) }
    const name = `${crypto.randomUUID()}.${f.type.split('/')[1]}`
    const { error } = await createClient().storage.from('media').upload('site/cms/' + name, f, { contentType: f.type })
    if (error) return setMsg('Envoi refusé : ' + error.message); setMsg(''); onChange(url(name))
  }
  return <div style={{ display: 'grid', gap: 8 }}>{value && <><img src={value} alt="" style={{ maxWidth: '100%' }} /><button type="button" onClick={() => onChange('')}>Retirer</button></>}
    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => { envoyer(e.target.files?.[0]); e.target.value = '' }} />
    <button type="button" onClick={ouvrir}>Choisir dans la médiathèque</button>
    {list && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4 }}>{list.length ? list.map(n => <img key={n} src={url(n)} alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', cursor: 'pointer' }} onClick={() => { onChange(url(n)); setList(null) }} />) : 'Aucune image.'}</div>}
    <small role="status">{msg}</small></div>
}
