'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { reduire } from '@/lib/image'
import { supprimerMedia } from '@/app/admin/images/actions'
type M = { id: string; kind: string; name: string; path: string; text_content: string; alt?: string; section?: string; published?: boolean; position?: number }
export const SECTIONS: [string, string][] = [['', 'Aucune section'], ['adaptation-hero', 'Adaptation : photo principale'], ['adaptation-atelier', 'Adaptation : atelier'], ['adaptation-galerie', 'Adaptation : galerie']]
const OK: Record<string, string[]> = { image: ['image/jpeg', 'image/png', 'image/webp'], audio: ['audio/mpeg'] }
export default function MediaManager({ kind, initial }: { kind: 'image' | 'audio'; initial: M[] }) {
  const sb = createClient(); const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`
  const [items, setItems] = useState<M[]>(initial); const [q, setQ] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const [attente, setAttente] = useState<{ file: File; url: string; name: string }[]>([])
  const choisir = (f: FileList | null) => { if (kind === 'audio') return add(Array.from(f ?? []).map(file => ({ file, name: file.name.replace(/\.[^.]+$/, '') }))); setAttente(Array.from(f ?? []).map(file => ({ file, url: URL.createObjectURL(file), name: file.name.replace(/\.[^.]+$/, '') }))) }
  async function put(file: File) {
    if (kind === 'image') file = await reduire(file)
    if (!OK[kind].includes(file.type)) throw new Error(`${file.name} : format non accepté (${kind === 'image' ? 'JPG, PNG, WebP' : 'MP3'}).`)
    if (file.size > 10 * 1024 * 1024) throw new Error(`${file.name} : plus de 10 Mo.`)
    const ext = file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'mp3'
    const path = `${kind}/${crypto.randomUUID()}.${ext}`
    const { error } = await sb.storage.from('media').upload(path, file, { contentType: file.type }); if (error) throw error
    return path
  }
  async function add(files: { file: File; name: string }[]) {
    if (!files.length) return; setBusy(true); setMsg('')
    const erreurs: string[] = []
    for (const f of files) try {
      const path = await put(f.file)
      const { data, error } = await sb.from('media').insert({ kind, name: f.name, path }).select('*').single()
      if (error) { await sb.storage.from('media').remove([path]); throw error }
      setItems(i => [data as M, ...i])
    } catch (e: any) { erreurs.push(`${f.name} : ${e.message}`) }
    setAttente([]); setMsg(erreurs.join(' · ')); setBusy(false)
  }
  const patch = async (id: string, v: Partial<M>) => { const { error } = await sb.from('media').update(v).eq('id', id); if (error) { setMsg(/column/.test(error.message) ? 'Exécutez supabase/19_medias.sql.' : error.message); return false } setItems(i => i.map(x => x.id === id ? { ...x, ...v } : x)); return true }
  // L’ancien fichier est conservé : une page peut encore l’utiliser
  async function replace(m: M, file?: File) {
    if (!file) return; setBusy(true); setMsg('')
    try { const path = await put(file); if (!await patch(m.id, { path })) await sb.storage.from('media').remove([path]) } catch (e: any) { setMsg(e.message) }
    setBusy(false)
  }
  async function del(m: M) {
    if (!confirm(`Supprimer « ${m.name} » ?`)) return
    const e = await supprimerMedia(m.id).catch(() => 'Suppression impossible.')
    if (e) return setMsg(e); setItems(i => i.filter(x => x.id !== m.id))
  }
  const list = items.filter(m => (m.name + ' ' + m.text_content).toLowerCase().includes(q.toLowerCase())).sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
  return (<div className="grid gap-4">
    <div className="glass p-5 grid gap-3 sm:grid-cols-2 items-end">
      <label className="grid gap-1"><span className="muted text-sm">{kind === 'image' ? 'Importer des images (JPG, PNG, WebP)' : 'Importer des MP3 (générés avec ElevenLabs puis téléchargés)'}</span>
        <input className="input" type="file" multiple accept={OK[kind].join(',')} disabled={busy} onChange={e => { choisir(e.target.files); e.target.value = '' }} /></label>
      <input className="input" placeholder="Rechercher par nom ou texte" value={q} onChange={e => setQ(e.target.value)} aria-label="Rechercher" /></div>
    {attente.length > 0 && <div className="glass p-4 grid gap-3"><b>Aperçu avant envoi</b><div className="flex gap-3 flex-wrap">{attente.map((a, i) => <figure key={a.url} style={{ width: 140, margin: 0 }}><img src={a.url} alt="" style={{ width: '100%', height: 100, objectFit: 'cover' }} /><input className="input" aria-label="Nom" value={a.name} onChange={e => setAttente(l => l.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} /></figure>)}</div>
      <div className="flex gap-2"><button className="btn" disabled={busy} onClick={() => add(attente)}>Envoyer</button><button className="btn btn-ghost" onClick={() => setAttente([])}>Annuler</button></div></div>}
    {busy && <p className="muted">Envoi en cours…</p>}{msg && <p role="alert" style={{ color: '#ff6b6b' }}>{msg}</p>}
    {list.length === 0 && <p className="glass p-6 muted">Aucun fichier.</p>}
    <div className="grid gap-3 sm:grid-cols-2">{list.map(m => (
      <div key={m.id} className="glass p-4 grid gap-2">
        {kind === 'image' ? <img src={base + m.path} alt={m.name} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 16 }} /> : <audio controls preload="none" src={base + m.path} style={{ width: '100%' }} />}
        <input className="input" defaultValue={m.name} aria-label="Nom" onBlur={e => e.target.value !== m.name && patch(m.id, { name: e.target.value })} />
        {kind === 'image' && <><input className="input" defaultValue={m.alt} placeholder="Texte alternatif (description pour les lecteurs d’écran)" aria-label="Texte alternatif" onBlur={e => e.target.value !== (m.alt ?? '') && patch(m.id, { alt: e.target.value })} />
          <select className="input" aria-label="Section" value={m.section ?? ''} onChange={e => patch(m.id, { section: e.target.value })}>{SECTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          <label>Ordre <input className="input" type="number" defaultValue={m.position ?? 0} onBlur={e => patch(m.id, { position: Number(e.target.value) || 0 })} /></label>
          <label><input type="checkbox" checked={!!m.published} onChange={e => patch(m.id, { published: e.target.checked })} /> Publiée dans la section choisie</label>
          {m.section && <a href="/adaptation" target="_blank">Prévisualiser la page</a>}</>}
        {kind === 'audio' && <textarea className="input" rows={2} placeholder="Texte correspondant (obligatoire pour l’accessibilité)" defaultValue={m.text_content} onBlur={e => e.target.value !== m.text_content && patch(m.id, { text_content: e.target.value })} />}
        <div className="flex gap-2 flex-wrap"><label className="btn btn-ghost" style={{ cursor: 'pointer' }}>Remplacer<input type="file" hidden accept={OK[kind].join(',')} onChange={e => { replace(m, e.target.files?.[0]); e.target.value = '' }} /></label>
          <button className="btn-danger" onClick={() => del(m)}>Supprimer</button></div></div>))}</div></div>)
}
