'use client'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Avatar from './Avatar'
const OK = ['image/jpeg', 'image/png', 'image/webp']
// Réduit et ré-encode en JPEG (retire les données EXIF, limite le poids) avant l'envoi
async function prepare(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file); const max = 900, k = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  return await new Promise<Blob>((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('Image illisible.')), 'image/jpeg', 0.86))
}
export default function AvatarUploader({ userId, path, name, canEdit, admin = false }: { userId: string; path: string | null; name: string; canEdit: boolean; admin?: boolean }) {
  const sb = createClient(); const router = useRouter(); const input = useRef<HTMLInputElement>(null)
  const [blob, setBlob] = useState<Blob | null>(null), [preview, setPreview] = useState<string | null>(null), [msg, setMsg] = useState<{ t: 'ok' | 'err'; m: string } | null>(null), [busy, setBusy] = useState(false), [cur, setCur] = useState(path)
  const allowed = admin || canEdit
  async function pick(f?: File) {
    setMsg(null); if (!f) return
    if (!OK.includes(f.type)) return setMsg({ t: 'err', m: 'Format refusé : choisissez une image JPG, PNG ou WebP.' })
    if (f.size > 8 * 1024 * 1024) return setMsg({ t: 'err', m: 'Image trop lourde (8 Mo maximum).' })
    try { const b = await prepare(f); setBlob(b); setPreview(URL.createObjectURL(b)) } catch (e: any) { setMsg({ t: 'err', m: e?.message || 'Image illisible.' }) }
  }
  async function save() {
    if (!blob) return; setBusy(true); setMsg(null)
    try {
      const np = `avatars/${userId}/${crypto.randomUUID()}.jpg`
      const up = await sb.storage.from('media').upload(np, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error
      const u = await sb.from('profiles').update({ avatar_path: np }).eq('id', userId); if (u.error) { await sb.storage.from('media').remove([np]); throw u.error }
      if (cur) await sb.storage.from('media').remove([cur])
      setCur(np); setBlob(null); setPreview(null); setMsg({ t: 'ok', m: 'Photo enregistrée ✓' }); router.refresh()
    } catch (e: any) { setMsg({ t: 'err', m: e?.message || 'Envoi impossible.' }) }
    setBusy(false)
  }
  async function remove() {
    if (!cur || !confirm('Supprimer cette photo ?')) return; setBusy(true); setMsg(null)
    const u = await sb.from('profiles').update({ avatar_path: null }).eq('id', userId)
    if (u.error) setMsg({ t: 'err', m: u.error.message }); else { await sb.storage.from('media').remove([cur]); setCur(null); setMsg({ t: 'ok', m: 'Photo supprimée.' }); router.refresh() }
    setBusy(false)
  }
  return (<div className="grid gap-3"><div className="flex items-center gap-4 flex-wrap">
    <span style={{ position: 'relative' }}><Avatar path={cur} name={name} size={84} />{preview && <img src={preview} alt="Aperçu" style={{ position: 'absolute', inset: 0, width: 84, height: 84, borderRadius: '50%', objectFit: 'cover' }} />}</span>
    <div className="grid gap-2">{allowed ? <><div className="flex gap-2 flex-wrap"><button type="button" className="btn btn-ghost" disabled={busy} onClick={() => input.current?.click()}>{cur ? 'Changer la photo' : 'Ajouter une photo'}</button>
      {cur && <button type="button" className="btn-danger" disabled={busy} onClick={remove}>Supprimer</button>}</div>
      <input ref={input} type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={e => { pick(e.target.files?.[0]); e.target.value = '' }} /></> : <p className="muted text-sm">La modification de la photo est désactivée par l’administration.</p>}
      {preview && <div className="flex gap-2 flex-wrap"><button type="button" className="btn" style={{ width: 'auto', padding: '10px 18px', fontSize: 14 }} disabled={busy} onClick={save}>{busy ? 'Envoi…' : 'Confirmer cette photo'}</button><button type="button" className="btn btn-ghost" disabled={busy} onClick={() => { setBlob(null); setPreview(null) }}>Annuler</button></div>}</div></div>
    {msg && <p role={msg.t === 'ok' ? 'status' : 'alert'} className="text-sm" style={{ color: msg.t === 'ok' ? '#30d158' : '#ff6b6b' }}>{msg.m}</p>}
    <p className="muted text-xs">JPG, PNG ou WebP · l’image est réduite automatiquement.</p></div>)
}
