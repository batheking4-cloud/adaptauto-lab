import { createClient } from '@supabase/supabase-js'
import { DEF, merge } from '@/lib/showroom'
import Showroom from './Showroom'
export const revalidate = 60
async function lire() {
  let d = DEF
  try {
    const { data } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!).from('site_content').select('value').eq('key', 'v1_showroom').maybeSingle()
    if (data?.value) d = merge(data.value)
  } catch {}
  return d
}
export async function generateMetadata() { return { title: (await lire()).ui.onglet } }
export default async function Page() {
  return <Showroom d={await lire()} />
}
