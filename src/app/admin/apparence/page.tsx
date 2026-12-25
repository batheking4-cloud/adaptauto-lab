import { requireRole } from '@/lib/auth'
import { DEFAUT } from '@/lib/theme'
import Form from './Form'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const { data } = await sb.from('site_content').select('value').eq('key', 'v1_theme').maybeSingle()
  return <Form init={data?.value ?? DEFAUT} />
}
