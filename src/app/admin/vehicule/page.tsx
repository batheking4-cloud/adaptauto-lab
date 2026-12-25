import { requireRole } from '@/lib/auth'
import { DEF } from '@/lib/showroom'
import Form from './Form'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const { data, error } = await sb.from('site_content').select('value').eq('key', 'v1_showroom').maybeSingle()
  if (error) return <p>Lecture impossible : {error.message}. Rechargez la page avant de modifier.</p>
  return <Form init={{ ...DEF, ...((data?.value as object) ?? {}) }} />
}
