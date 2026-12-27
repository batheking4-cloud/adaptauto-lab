'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import AuthShell from '@/components/AuthShell'
import Champ from '@/components/Champ'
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
  return (<AuthShell actif="admin" titre={mode === 'login' ? 'Administration' : 'Mot de passe oublié'} texte={mode === 'login' ? 'Réservé à l’équipe de l’auto-école.' : 'Recevez un lien pour choisir un nouveau mot de passe.'}>
    <form onSubmit={submit}>
      <Champ label="Adresse e-mail" icone="mail" type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} />
      {mode === 'login' && <Champ label="Mot de passe" icone="cle" type="password" autoComplete="current-password" required value={pw} onChange={e => setPw(e.target.value)}
        aide={<button type="button" className="au-lien" onClick={() => { setMode('forgot'); setNote(null) }}>Mot de passe oublié ?</button>} />}
      {note && <p role={note.t === 'err' ? 'alert' : 'status'} className={`au-note ${note.t}`}>{note.m}</p>}
      <button className="au-go" disabled={busy}>{busy ? 'Patientez…' : mode === 'login' ? 'Se connecter' : 'Envoyer le lien'}</button>
      {mode === 'forgot' && <button type="button" className="au-lien" onClick={() => { setMode('login'); setNote(null) }}>Retour à la connexion</button>}
    </form></AuthShell>)
}
