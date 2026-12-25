import { notFound } from 'next/navigation'
import { getV1 } from '@/lib/v1Data'
const T: Record<string, string> = { mentions: 'Mentions légales', confidentialite: 'Politique de confidentialité', conditions: 'Conditions d’utilisation' }
export default async function Legal({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params; if (!T[page]) notFound()
  const c = await getV1()
  return <main style={{ maxWidth: 720, margin: 'auto', padding: 24, lineHeight: 1.7 }}><a href="/">Retour à l’accueil</a><h1>{T[page]}</h1><p style={{ whiteSpace: 'pre-line' }}>{c.legal[0]?.[page]}</p></main>
}
