import { requireRole } from '@/lib/auth'
import Chat from './Chat'
export default async function Coach() {
  const { sb, user } = await requireRole('student')
  const { data } = await sb.rpc('mes_categories')
  const faible = Array.isArray(data) ? data.find((c: any) => c.erreurs > 0)?.categorie : null
  return <Chat user={user.id} idees={[...(faible ? [`J’ai des difficultés : ${faible}. Que dois-je retenir ?`] : []), 'Explique-moi la priorité à droite', 'Que signifient les panneaux de danger ?']} />
}
