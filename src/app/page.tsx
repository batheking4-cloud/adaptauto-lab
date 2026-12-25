import type { Metadata } from 'next'
import Accueil from '@/components/site/Accueil'
import { getSite } from '@/lib/siteContent'
export const metadata: Metadata = {
  title: 'AUTO’NOMIE : auto-école moderne et inclusive',
  description: 'AUTO’NOMIE, l’auto-école moderne et inclusive : formations, véhicule officiel Volkswagen EOS, formation adaptée aux personnes à mobilité réduite, espace élève avec cours, quiz et examens blancs.',
  openGraph: { title: 'AUTO’NOMIE : auto-école moderne et inclusive', description: 'Apprendre à conduire, sans limites.', type: 'website', images: ['/logo-rond.png'] },
}
export default async function Home() {
  const { content, photos } = await getSite()
  return (<Accueil content={content} photos={photos} mediaBase={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`} />)
}
