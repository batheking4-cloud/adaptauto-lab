import { createClient } from '@supabase/supabase-js'
// Textes de l’accueil modifiables dans Admin → Textes de l’accueil. Un champ vide reprend le texte d’origine.
export const LIBELLES: [string, string, string][] = [
  ['permis', 'Bannière : second bouton', 'Découvrir les permis'],
  ['t_tarifs', 'Formations : titre', 'Permis et tarifs'], ['s_tarifs', 'Formations : sous-titre', 'Choisissez la formation qui vous correspond.'], ['renseigner', 'Bouton « renseignements »', 'Demander des renseignements'],
  ['t_adaptation', 'Adaptation : titre', 'Adaptation automobile'], ['s_adaptation', 'Adaptation : texte', 'Conduire en autonomie, avec des commandes pensées pour vous.'], ['etude', 'Adaptation : bouton', 'Demander une étude'],
  ['acc1', 'Adaptation : volet 1', 'Notre accompagnement'], ['acc2', 'Adaptation : volet 2', 'Commandes adaptées'], ['acc3', 'Adaptation : volet 3', 'Comment commencer'], ['acc3t', 'Adaptation : texte du volet 3', 'Décrivez-nous votre besoin. L’agence vous indique la faisabilité, les démarches à vérifier et le tarif.'],
  ['t_services', 'Services : titre', 'Nos autres services'], ['savoir', 'Bouton « en savoir plus »', 'En savoir plus'], ['modalites', 'Perfectionnement : bouton', 'Voir les modalités'],
  ['t_etapes', 'Étapes : titre', 'De l’inscription au permis'], ['pieces', 'Titre des documents', 'Indications sur les pièces à fournir'],
  ['t_avis', 'Témoignages : titre', 'Ils prennent la route'], ['t_partenaires', 'Partenaires : titre', 'Ils nous accompagnent'], ['t_galerie', 'Galerie : titre', 'La vie à l’auto-école'], ['t_faq', 'FAQ : titre', 'Questions fréquentes'],
  ['contacter', 'Contact : bouton', 'Contacter AUTO’NOMIE'], ['appeler', 'Contact : bouton d’appel', 'Appeler'], ['mention', 'Pied de page : mention sur les photos', 'Certaines photos sont des illustrations.'],
]
export type Libelles = Record<string, string>
export const texteDe = (v: Libelles | undefined, k: string) => v?.[k]?.trim() || LIBELLES.find(l => l[0] === k)![2]
export async function lireLibelles(): Promise<Libelles> {
  try { return ((await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } }).from('site_content').select('value').eq('key', 'home_libelles').maybeSingle()).data?.value as Libelles) ?? {} } catch { return {} }
}
