import { unstable_cache } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
import { DEF, type Row } from './v1'
export const getV1 = unstable_cache(async () => {
  const out: Record<string, Row[]> = { ...DEF }
  try {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } })
    const [c, t] = await Promise.all([sb.from('site_content').select('key,value').like('key', 'v1_%'), sb.from('testimonials').select('data').eq('publie', true).order('position')])
    let actifs = false
    for (const r of c.data ?? []) { if (r.key === 'v1_temoignages') actifs = true; else out[r.key.slice(3)] = r.value }
    if (actifs) out.temoignages = (t.data ?? []).map((x: any) => x.data)
  } catch {}
  return out
}, ['v1'], { tags: ['site'], revalidate: 300 })
