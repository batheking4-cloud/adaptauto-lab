import Landing from '@/components/mobile/Landing'
import type { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import AccueilCms from '@/lib/cms/AccueilCms'
import { getSite } from '@/lib/siteContent'
import { getV1 } from '@/lib/v1Data'
import { lireSimu } from '@/lib/simu'
import { lireLibelles } from '@/lib/libelles'
export const metadata: Metadata = { title: 'AUTO’NOMIE : auto-école moderne et inclusive', description: 'Apprendre à conduire, sans limites.' }
export const revalidate = 60
// Sans table ou sans page « accueil » publiée, l’accueil d’origine s’affiche
async function cms() {
  try {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } })
    const [a, m] = await Promise.all([sb.from('cms_pages').select('published').eq('slug', 'accueil').maybeSingle(), sb.from('cms_pages').select('slug,title').eq('in_menu', true).neq('slug', 'accueil').not('published', 'is', null)])
    return { data: a.data?.published ?? null, pages: m.data ?? [] }
  } catch { return { data: null, pages: [] } }
}
export default async function Page() {
  const [{ content, photos }, x, simu, lib] = await Promise.all([getSite(), getV1(), lireSimu(), lireLibelles()])
  return <><Landing /><AccueilCms {...await cms()} simu={simu} lib={lib} c={content} x={x} photos={photos} base={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`} /></>
}
