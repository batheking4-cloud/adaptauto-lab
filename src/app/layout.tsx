import './globals.css'
import type { Metadata, Viewport } from 'next'
import { unstable_cache } from 'next/cache'
import { createClient as createJs } from '@supabase/supabase-js'
import HomeLink from '@/components/HomeLink'
import ImgDiag from '@/components/ImgDiag'
import './keynote.css'
import './glass.css'
import './metal.css'
import Swap from '@/components/Swap'
import WaFab from '@/components/WaFab'
export const metadata: Metadata = { title: "AUTO’NOMIE LAB", description: "Apprentissage du Code de la route (prototype)", icons: { icon: "/logo.png" } }
export const viewport: Viewport = { width: 'device-width', initialScale: 1 }
// Réglages d'apparence mis en cache (rafraîchis immédiatement à l'enregistrement via la balise « settings »)
const getSettings = unstable_cache(async () => {
  const sb = createJs(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data } = await sb.from('app_settings').select('*').eq('id', 1).maybeSingle()
  return data
}, ['app-settings'], { tags: ['settings'], revalidate: 300 })
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let mode = 'dark', color = '#00d46a', wa = ''
  try {
    const data: any = await getSettings()
    if (data) { mode = data.mode === 'light' ? 'light' : 'dark'; if (/^#[0-9a-fA-F]{6}$/.test(data.primary_color)) color = data.primary_color.toLowerCase() === '#1a8cff' ? '#00d46a' : data.primary_color; wa = data.whatsapp_number || '' }
  } catch {}
  return <html lang="fr" data-mode="light"><body><Swap /><HomeLink /><ImgDiag />{children}{wa && <WaFab number={wa} />}</body></html>
}
