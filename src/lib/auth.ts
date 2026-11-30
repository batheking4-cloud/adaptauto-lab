import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
// Une seule vérification de session + profil par requête, partagée entre le layout et la page (moins d'allers-retours réseau)
const load = cache(async () => {
  const sb = await createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { sb, user: null, profile: null }
  const { data: profile } = await sb.from('profiles').select('full_name, role').eq('id', user.id).single()
  return { sb, user, profile }
})
export async function requireRole(role: 'admin' | 'student') {
  const { sb, user, profile } = await load()
  if (!user || !profile) redirect('/login')
  if (profile.role !== role) redirect(profile.role === 'admin' ? '/admin' : '/eleve')
  return { sb, user, profile }
}
