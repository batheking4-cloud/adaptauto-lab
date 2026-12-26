import { requireRole } from '@/lib/auth'
import { BOT } from '@/lib/bot'
import Form from './Form'
export default async function Page() {
  const { sb } = await requireRole('admin'), n = () => sb.from('bot_messages').select('id', { count: 'exact', head: true })
  const [p, c, k, total, semaine, inconnues] = await Promise.all([sb.from('site_content').select('value').eq('key', 'bot_public').maybeSingle(), sb.from('bot_config').select('*').eq('id', 1).maybeSingle(), sb.from('bot_knowledge').select('*').order('question'), n(), n().gte('created_at', new Date(Date.now() - 7 * 864e5).toISOString()), sb.from('bot_messages').select('id,question,created_at').eq('connu', false).order('created_at', { ascending: false }).limit(50)])
  if (c.error || k.error || inconnues.error) return <p>Lecture impossible : {(c.error || k.error || inconnues.error)!.message}. Exécutez supabase/21_autobot.sql.</p>
  return <Form pub0={{ ...BOT, ...(p.data?.value as object) }} cfg0={c.data ?? { instructions: '', modele: 'claude-haiku-5-5', conservation_jours: 30, limite_jour: 200 }} savoir0={k.data} inconnues={inconnues.data} stats={[total.count ?? 0, semaine.count ?? 0]} cle={!!process.env.ANTHROPIC_API_KEY && !!process.env.SUPABASE_SERVICE_ROLE_KEY} />
}
