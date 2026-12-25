import { getSite } from '@/lib/siteContent'
import Vehicule from './Vehicule'
export const metadata = { title: 'Véhicule : Volkswagen EOS, AUTO’NOMIE' }
export default async function Page() { const { content } = await getSite(); return <Vehicule v={content.vehicle} /> }
