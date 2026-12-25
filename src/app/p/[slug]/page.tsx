import { cache } from 'react'
import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import View from './View'
export const revalidate = 60
const lire = cache(async (slug: string) => (await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } }).from('cms_pages').select('title,description,share_image,published').eq('slug', slug).maybeSingle()).data)
type P = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: P) {
  const p = await lire((await params).slug)
  return p ? { title: p.title, description: p.description, openGraph: { images: p.share_image ? [p.share_image] : [] } } : {}
}
export default async function Page({ params }: P) {
  const p = await lire((await params).slug)
  if (!p?.published) notFound()
  return <View data={p.published} />
}
