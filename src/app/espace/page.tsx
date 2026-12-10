import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
// Porte d'entrée après connexion : chaque compte arrive dans SON espace (élève ou administrateur)
export default async function Espace() {
  const sb = await createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect('/login')
  const { data: p } = await sb.from('profiles').select('role').eq('id', user.id).single()
  redirect(p?.role === 'admin' ? '/admin' : '/eleve')
}
