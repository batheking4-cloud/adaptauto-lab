'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Logo from '@/components/Logo'
// Connexion administrateur : aucune inscription possible ici. L'accès réel est protégé côté serveur (middleware + rôle vérifié) et par les règles de la base.
export default function AdminLogin() {
  const sb = createClient(), router = useRouter()
  const [mode, setMode] = useState<'login' | 'forgot'>('login'), [email, setEmail] = useState(''), [pw, setPw] = useState(''), [busy, setBusy] = useState(false), [note, setNote] = useState<{ t: 'ok' | 'err'; m: string } | null>(null)
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setNote(null)
    try {
      if (mode === 'forgot') {
        await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${location.origin}/auth/callback?next=/reset-password` })
        setNote({ t: 'ok', m: 'Si un compte existe pour cette adresse, un e-mail de réinitialisation vient d’être envoyé. Pensez à vérifier vos courriers indésirables.' }); return
      }
      const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password: pw })
      if (error || !data.session) { setNote({ t: 'err', m: /fetch|network/i.test(error?.message ?? '') ? 'Problème de connexion Internet : réessayez.' : 'Identifiants incorrects.' }); return }
      const prof = await sb.from('profiles').select('role').eq('id', data.user.id).single()
      if (prof.error || prof.data?.role !== 'admin') { await sb.auth.signOut(); setNote({ t: 'err', m: 'Ce compte n’a pas accès à l’administration.' }); return }
      router.replace('/admin'); router.refresh()
    } catch { setNote({ t: 'err', m: 'Une erreur est survenue. Réessayez.' }) } finally { setBusy(false) }
  }
  return (<main className="min-h-screen grid place-items-center p-5" style={{ background: 'radial-gradient(900px 500px at 70% -10%,color-mix(in srgb,var(--accent) 22%,transparent),transparent),var(--bg)' }}>
    <form onSubmit={submit} className="glass p-7 grid gap-4" style={{ width: 'min(100%,400px)' }}>
      <div className="grid gap-3 justify-items-center text-center"><Logo round height={64} /><div><p className="muted text-sm">ADAPT’AUTO</p><h1 className="text-2xl font-semibold">Administration</h1></div></div>
      <label className="grid gap-1"><span className="muted text-sm">Adresse e-mail</span><input className="input" type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label>
      {mode === 'login' && <label className="grid gap-1"><span className="muted text-sm">Mot de passe</span><input className="input" type="password" autoComplete="current-password" required value={pw} onChange={e => setPw(e.target.value)} /></label>}
      {note && <p role={note.t === 'err' ? 'alert' : 'status'} className="text-sm" style={{ color: note.t === 'ok' ? '#30d158' : '#ff6b6b' }}>{note.m}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Patientez…' : mode === 'login' ? 'Se connecter' : 'Envoyer le lien'}</button>
      <button type="button" className="link text-sm" onClick={() => { setMode(m => m === 'login' ? 'forgot' : 'login'); setNote(null) }}>{mode === 'login' ? 'Mot de passe oublié ?' : '← Retour à la connexion'}</button>
      <a href="/" className="muted text-sm text-center">← Retour au site</a>
    </form></main>)
}
