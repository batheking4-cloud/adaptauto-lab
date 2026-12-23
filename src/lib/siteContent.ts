import { unstable_cache } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
import { mergeContent, type Photo } from './siteShared'
export * from './siteShared'
// Lecture publique (aucune connexion nécessaire), mise en cache et rafraîchie dès que l'administrateur enregistre (balise « site »)
export const getSite = unstable_cache(async () => {
  try {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false, autoRefreshToken: false } })
    const [c, g, s] = await Promise.all([sb.from('site_content').select('key, value'), sb.from('gallery_photos').select('id, path, caption, position').order('position').order('created_at'), sb.from('app_settings').select('whatsapp_number').eq('id', 1).maybeSingle()])
    const content = mergeContent(c.data as any); if (!content.contact.whatsapp && (s.data as any)?.whatsapp_number) content.contact.whatsapp = (s.data as any).whatsapp_number
    return { content, photos: ((g.data ?? []) as Photo[]) }
  } catch { return { content: mergeContent(null), photos: [] as Photo[] } }
}, ['site-content-v2-lot7'], { tags: ['site'], revalidate: 300 })
