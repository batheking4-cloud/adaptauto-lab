import { createClient } from '@supabase/supabase-js'
import { DEF } from '@/lib/showroom'
import Showroom from './Showroom'
export const metadata = { title: 'Volkswagen Jetta GLI 2025, AUTO’NOMIE' }
export const revalidate = 60
export default async function Page() {
  let d = DEF
  try {
    const { data } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!).from('site_content').select('value').eq('key', 'v1_showroom').maybeSingle()
    if (data?.value) d = { ...DEF, ...(data.value as object) }
  } catch {}
  return <Showroom d={d} />
}
