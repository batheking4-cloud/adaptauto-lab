import { requireRole } from '@/lib/auth'
import { fusion } from '@/lib/adapt'
import Gestion from './Gestion'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const [p, i, d] = await Promise.all([sb.from('site_content').select('value').eq('key', 'adapt_page').maybeSingle(), sb.from('adapt_items').select('*').order('position'), sb.from('adapt_demandes').select('*').order('created_at', { ascending: false }).limit(200)])
  if (p.error || i.error || d.error) return <p>Lecture impossible : {(p.error || i.error || d.error)!.message}. Exécutez supabase/20_adaptation.sql.</p>
  const demandes = await Promise.all(d.data.map(async x => ({ ...x, liens: x.fichiers.length ? (await sb.storage.from('demandes').createSignedUrls(x.fichiers, 3600)).data?.map(s => s.signedUrl) ?? [] : [] })))
  return <Gestion page0={fusion(p.data?.value)} items0={i.data} demandes0={demandes} />
}
