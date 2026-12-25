import { requireRole } from '@/lib/auth'
import { PERSO } from '@/lib/cms/admin'
import Form from './Form'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const { data, error } = await sb.from('site_content').select('value').eq('key', 'cms_admin').maybeSingle()
  if (error) return <p>Lecture impossible : {error.message}</p>
  return <Form init={{ ...PERSO, ...((data?.value as object) ?? {}) }} />
}
