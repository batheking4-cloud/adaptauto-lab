import type { Metadata } from 'next'
import Home from '@/components/v1/Home'
import { getSite } from '@/lib/siteContent'
import { getV1 } from '@/lib/v1Data'
export const metadata: Metadata = { title: 'AUTO’NOMIE : auto-école moderne et inclusive', description: 'Apprendre à conduire, sans limites.' }
export default async function Page() {
  const [{ content, photos }, x] = await Promise.all([getSite(), getV1()])
  return <Home c={content} x={x} photos={photos} base={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`} />
}
