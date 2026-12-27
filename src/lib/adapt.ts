import { createClient } from '@supabase/supabase-js'
export type Item = { id: string; type: string; slug: string; data: any; position: number; published: boolean }
type Champ = [string, string, ('text' | 'area' | 'image' | 'images' | 'cat' | 'case' | 'video' | 'choix')?, [string, string][]?]
const base: Champ[] = [['titre', 'Titre']]
const media: Champ[] = [['image', 'Image principale', 'image'], ['galerie', 'Galerie', 'images'], ['video', 'Vidéo : lien https (facultatif)', 'video']]
export const TYPES: Record<string, { label: string; champs: Champ[] }> = {
  categorie: { label: 'Catégories', champs: [...base, ['resume', 'Courte description', 'area'], ['detail', 'Explication détaillée', 'area'], ['caracteristiques', 'Caractéristiques (une par ligne)', 'area'], ['disponible', 'Disponible chez AUTO’NOMIE', 'case'], ...media] },
  equipement: { label: 'Fiches d’équipements', champs: [...base, ['categorie', 'Catégorie', 'cat'], ['resume', 'Description', 'area'], ['fonctionnement', 'Fonctionnement', 'area'], ['utilite', 'Utilité', 'area'], ['avantages', 'Avantages', 'area'], ['conditions', 'Conditions d’installation', 'area'], ['technique', 'Informations techniques', 'area'], ['compatibilites', 'Compatibilités validées', 'area'], ['faq', 'Questions fréquentes', 'area'], ...media] },
  realisation: { label: 'Réalisations', champs: [...base, ['categorie', 'Catégorie', 'cat'], ['resume', 'Description et solutions installées', 'area'], ['avant', 'Photo avant', 'image'], ['apres', 'Photo après', 'image'], ...media] },
  etape: { label: 'Étapes du parcours', champs: [...base, ['detail', 'Explication', 'area']] },
  faq: { label: 'Questions fréquentes', champs: [['titre', 'Question'], ['theme', 'Thème'], ['detail', 'Réponse', 'area']] },
  module: { label: 'Modules libres', champs: [...base, ['presentation', 'Présentation', 'choix', [['', 'Texte puis photos'], ['photo-gauche', 'Photo à gauche, texte à droite'], ['photo-droite', 'Texte à gauche, photo à droite'], ['cartes', 'Cartes : une par ligne du texte'], ['bandeau', 'Bandeau d’appel coloré']]], ['detail', 'Texte', 'area'], ...media, ['bouton', 'Texte du bouton'], ['lien', 'Lien du bouton']] },
}
export const SECTIONS: [string, string][] = [['hero', 'Bannière'], ['solutions', 'Solutions'], ['equipements', 'Équipements'], ['parcours', 'Parcours'], ['realisations', 'Réalisations'], ['atelier', 'Atelier et savoir-faire'], ['faq', 'Questions fréquentes'], ['demande', 'Demande d’accompagnement']]
export const DEF = {
  titre: 'La conduite doit être accessible à tous.', sous: 'AUTO’NOMIE imagine et réalise des solutions d’adaptation automobile pour retrouver autonomie, liberté et mobilité.',
  bouton1: 'Découvrir les solutions', lien1: '#solutions', bouton2: 'Demander un accompagnement', lien2: '#demande', confirmation: 'Votre demande est enregistrée. Notre équipe vous recontactera.',
  titres: { solutions: 'Des solutions selon votre besoin', equipements: 'Nos équipements', parcours: 'Comment se déroule une adaptation ?', realisations: 'Nos réalisations', atelier: 'Notre atelier et notre savoir-faire', faq: 'Vos questions', demande: 'Parlons de votre projet' } as Record<string, string>,
  textes: { solutions: 'Chaque conducteur est différent : nous partons de vos capacités, de vos habitudes et de votre véhicule.', equipements: 'Découvrez en images les équipements qui peuvent rendre la conduite plus accessible. Le choix se fait avec vous, après étude.', realisations: 'Des adaptations présentées en photos, pour vous aider à imaginer la vôtre.', atelier: 'L’installation et les réglages demandent du soin : voici notre environnement de travail.', parcours: 'Parcours indicatif : les conditions techniques et administratives se vérifient au cas par cas.', demande: 'N’indiquez aucune information médicale : décrivez seulement ce que vous souhaitez pouvoir faire.' } as Record<string, string>,
  ordre: SECTIONS.map(s => s[0]), caches: [] as string[],
}
export type Page = typeof DEF
export const fusion = (v: any): Page => ({ ...DEF, ...v, titres: { ...DEF.titres, ...v?.titres }, textes: { ...DEF.textes, ...v?.textes } })
export const lienSur = (h = '') => /^(\/(?!\/)|#|https:\/\/|tel:|mailto:)/.test(h) ? h : '#'
export const anon = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false } })
export async function lire() {
  let page = DEF, items: Item[] = [], photos: { path: string; alt: string; name: string; section: string }[] = []
  try {
    const sb = anon()
    const [p, i, m] = await Promise.all([sb.from('site_content').select('value').eq('key', 'adapt_page').maybeSingle(), sb.from('adapt_items').select('*').eq('published', true).order('position'), sb.from('media').select('path,alt,name,section').like('section', 'adaptation-%').eq('published', true).order('position')])
    page = fusion(p.data?.value); items = i.data ?? []; photos = m.data ?? []
  } catch {}
  return { page, items, photos, base: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/` }
}
