import { requireRole } from '@/lib/auth'
import Form from './Form'
export default async function Page() {
  const { sb } = await requireRole('admin'), { data, error } = await sb.from('site_content').select('value').eq('key', 'home_libelles').maybeSingle()
  if (error) return <p>Lecture impossible : {error.message}</p>
  return <Form v0={(data?.value as Record<string, string>) ?? {}} />
}
