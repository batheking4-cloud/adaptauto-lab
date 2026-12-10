import './site.css'
import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteStory from '@/components/site/SiteStory'
import { getSite } from '@/lib/siteContent'
export const metadata: Metadata = {
  title: 'ADAPT’AUTO : auto-école moderne et inclusive',
  description: 'ADAPT’AUTO, l’auto-école moderne et inclusive : formations, véhicule officiel Volkswagen EOS, formation adaptée aux personnes à mobilité réduite, espace élève avec cours, quiz et examens blancs.',
  openGraph: { title: 'ADAPT’AUTO : auto-école moderne et inclusive', description: 'Apprendre à conduire, sans limites.', type: 'website', images: ['/logo-rond.png'] },
}
export default async function Home() {
  const { content, photos } = await getSite()
  return (<><SiteNav /><SiteStory content={content} photos={photos} mediaBase={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`} /></>)
}
