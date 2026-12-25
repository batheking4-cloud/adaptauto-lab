import { cache } from 'react'
import { notFound, redirect, permanentRedirect } from 'next/navigation'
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
  const { slug } = await params
  if (slug === 'accueil') redirect('/')
  const p = await lire(slug)
  if (!p) {
    const { data } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } }).from('cms_redirects').select('cms_pages(slug)').eq('ancien', slug).maybeSingle()
    const nouveau = (data?.cms_pages as any)?.slug
    if (nouveau && nouveau !== slug) permanentRedirect('/p/' + nouveau)
  }
  if (!p?.published) notFound()
  return <View data={p.published} />
}
