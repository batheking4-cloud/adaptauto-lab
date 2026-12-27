import { requireRole } from '@/lib/auth'
import { fusion } from '@/lib/simu'
import Gestion from './Gestion'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const [p, d] = await Promise.all([sb.from('site_content').select('value').eq('key', 'simu_page').maybeSingle(), sb.from('simu_demandes').select('*').order('created_at', { ascending: false }).limit(200)])
  if (p.error) return <p>Lecture impossible : {p.error.message}</p>
  return <Gestion s0={fusion(p.data?.value)} demandes0={d.data ?? []} erreur={d.error ? `Demandes indisponibles : ${d.error.message}. Exécutez supabase/23_simulateurs.sql.` : ''} />
}
