import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
// Une seule vérification de session + profil par requête (layout et page la partagent). select('*') : tolère les colonnes ajoutées plus tard.
const load = cache(async () => {
  const sb = await createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { sb, user: null, profile: null as any }
  const { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).single()
  return { sb, user, profile: profile as any }
})
export const getSessionProfile = load
export async function requireRole(role: 'admin' | 'student') {
  const { sb, user, profile } = await load()
  if (!user || !profile) redirect('/login')
  if (profile.role !== role) redirect(profile.role === 'admin' ? '/admin' : '/eleve')
  return { sb, user, profile }
}
