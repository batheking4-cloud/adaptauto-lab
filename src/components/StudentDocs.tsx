'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
type Doc = { id: string; name: string; path: string }
export default function StudentDocs({ userId, admin = false }: { userId: string; admin?: boolean }) {
  const [sb] = useState(createClient); const [docs, setDocs] = useState<Doc[]>([]); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const load = async () => { const { data, error } = await sb.from('student_documents').select('id,name,path').eq('user_id', userId).order('created_at', { ascending: false }); if (error) setMsg('Documents indisponibles.'); else setDocs(data ?? []) }
  useEffect(() => { load() }, [userId])
  async function add(f?: File) {
    if (!f) return; if (f.type !== 'application/pdf' || f.size > 10 * 1024 * 1024) return setMsg('Choisissez un PDF de 10 Mo maximum.')
    setBusy(true); setMsg(''); const path = `${userId}/${crypto.randomUUID()}.pdf`
    const up = await sb.storage.from('documents').upload(path, f, { contentType: 'application/pdf' })
    if (up.error) setMsg(up.error.message); else { const { error } = await sb.from('student_documents').insert({ user_id: userId, name: f.name, path }); if (error) { setMsg(error.message); await sb.storage.from('documents').remove([path]) } }
    setBusy(false); load()
  }
  async function open(d: Doc) { const { data, error } = await sb.storage.from('documents').createSignedUrl(d.path, 60, { download: d.name }); if (error) setMsg(error.message); else window.location.assign(data.signedUrl) }
  async function del(d: Doc) { if (!confirm(`Supprimer « ${d.name} » ?`)) return; const r = await sb.storage.from('documents').remove([d.path]); if (r.error) return setMsg(r.error.message); const { error } = await sb.from('student_documents').delete().eq('id', d.id); if (error) setMsg(error.message); load() }
  return (<div className="glass p-4 grid gap-2"><h2 className="font-semibold">{admin ? 'Documents de l’élève' : 'Mes documents'}</h2>
    {docs.length === 0 && <p className="muted text-sm">Aucun document pour l’instant.</p>}
    {docs.map(d => <div key={d.id} className="flex justify-between gap-3 items-center"><button type="button" className="link" style={{ textAlign: 'left', wordBreak: 'break-word' }} onClick={() => open(d)}>{d.name}</button>{admin && <button type="button" className="btn-danger" style={{ width: 'auto' }} onClick={() => del(d)}>Supprimer</button>}</div>)}
    {admin && <label className="btn btn-ghost" style={{ cursor: 'pointer', width: 'fit-content' }}>{busy ? 'Envoi en cours…' : 'Ajouter un PDF'}<input type="file" hidden accept="application/pdf" disabled={busy} onChange={e => { add(e.target.files?.[0]); e.target.value = '' }} /></label>}
    {msg && <p role="alert" className="text-sm" style={{ color: '#ff6b6b' }}>{msg}</p>}</div>)
}
