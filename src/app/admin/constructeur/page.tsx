import { requireRole } from '@/lib/auth'
import List from './List'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const { data, error } = await sb.from('cms_pages').select('id,slug,title,published').order('updated_at', { ascending: false })
  if (error) return <p>Lecture impossible : {error.message}. Avez-vous exécuté supabase/18_constructeur.sql ?</p>
  return <List pages={data.map(p => ({ id: p.id, slug: p.slug, title: p.title, enLigne: !!p.published }))} />
}
