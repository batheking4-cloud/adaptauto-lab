import { createClient } from '@supabase/supabase-js'
export type Module = { titre: string; texte: string; image: string; visible: boolean }
export const DEF = {
  actif: true, titre: 'Conception de Simulateurs', accroche: 'Des simulateurs de conduite conçus selon vos ambitions.',
  court: 'Des simulateurs de conduite pour les auto-écoles, les professionnels et les passionnés.',
  texte: 'AUTO’NOMIE conçoit et réalise des simulateurs de conduite destinés aux auto-écoles, aux professionnels de la formation et aux passionnés d’automobile. De la conception du poste de conduite à l’intégration des équipements, nous imaginons des solutions adaptées à vos besoins, à vos objectifs et à votre budget.',
  appel: 'Vous souhaitez équiper votre auto-école ou créer votre propre simulateur ? Parlons de votre projet.',
  photo: '', alt: 'Simulateur de conduite', bouton1: 'Découvrir le service', lien1: '/simulateurs', bouton2: 'Demander un devis', lien2: '/simulateurs#devis',
  galerieTitre: 'Prototypes et réalisations', galerie: [] as { url: string; alt: string }[],
  note: 'N’indiquez aucune donnée sensible.', confirmation: 'Votre demande de devis est enregistrée. Notre équipe vous recontactera.',
  modules: ['Conception du poste de conduite', 'Volant et commandes', 'Pédales', 'Écrans et environnement visuel', 'Équipements électroniques', 'Intégration informatique et logicielle', 'Possibilités de personnalisation'].map(titre => ({ titre, texte: '', image: '', visible: false })) as Module[],
}
export type Simu = typeof DEF
export const fusion = (v: any): Simu => ({ ...DEF, ...v })
export async function lireSimu(): Promise<Simu> {
  try { return fusion((await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } }).from('site_content').select('value').eq('key', 'simu_page').maybeSingle()).data?.value) } catch { return DEF }
}
