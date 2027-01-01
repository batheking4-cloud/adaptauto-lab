import './globals.css'
import './theme.css'
import './skin.css'
import '@/components/mobile/mobile.css'
import PubNav from '@/components/mobile/PubNav'
import '@/components/mobile/quiz.css'
import Install from '@/components/mobile/Install'
import { css, DEFAUT, type Theme } from '@/lib/theme'
import type { Metadata, Viewport } from 'next'
import { unstable_cache } from 'next/cache'
import { createClient as createJs } from '@supabase/supabase-js'
import HomeLink from '@/components/HomeLink'
import ImgDiag from '@/components/ImgDiag'
import Swap from '@/components/Swap'
import WaFab from '@/components/WaFab'
import AutoBot from '@/components/AutoBot'
export const metadata: Metadata = { title: "AUTO’NOMIE LAB", description: "Apprentissage du Code de la route (prototype)", icons: { icon: "/logo.png", apple: "/icons/180.png" } }
export const viewport: Viewport = { width: 'device-width', initialScale: 1 }
// Réglages d'apparence mis en cache (rafraîchis immédiatement à l'enregistrement via la balise « settings »)
const getSettings = unstable_cache(async () => {
  const sb = createJs(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data } = await sb.from('app_settings').select('*').eq('id', 1).maybeSingle()
  return data
}, ['app-settings'], { tags: ['settings'], revalidate: 300 })
const getTheme = unstable_cache(async (): Promise<Theme> => {
  const sb = createJs(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } })
  const { data } = await sb.from('site_content').select('value').eq('key', 'v1_theme').maybeSingle()
  return data?.value ?? DEFAUT
}, ['theme'], { tags: ['site'], revalidate: 300 })
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let mode = 'dark', color = '#00d46a', wa = ''
  try {
    const data: any = await getSettings()
    if (data) { mode = data.mode === 'light' ? 'light' : 'dark'; if (/^#[0-9a-fA-F]{6}$/.test(data.primary_color)) color = data.primary_color.toLowerCase() === '#1a8cff' ? '#00d46a' : data.primary_color; wa = data.whatsapp_number || '' }
  } catch {}
  const theme = await getTheme().catch(() => DEFAUT)
  return <html lang="fr" data-mode={theme.mode}><body><style id="theme" dangerouslySetInnerHTML={{ __html: css(theme) }} /><Swap /><HomeLink /><ImgDiag />{children}{wa && <WaFab number={wa} />}<span className="m-ver">Version V33</span><Install /><PubNav /><AutoBot /></body></html>
}
