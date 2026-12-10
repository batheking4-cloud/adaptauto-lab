import { unstable_cache } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
export type Formation = { id: string; title: string; desc: string; duration: string; price: string }
export type Tarif = { id: string; title: string; price: string; items: string[]; highlight?: boolean }
export type SiteContent = {
  contact: { phone: string; whatsapp: string; email: string; address: string; hours: string }
  hero: { title: string; subtitle: string }; about: { title: string; text: string }; mobility: { title: string; text: string }
  vehicle: { title: string; text: string; features: string[] }; formations: Formation[]; tarifs: Tarif[]; steps: { title: string; text: string }[]; docs: string[]
}
export type Photo = { id: string; path: string; caption: string; position?: number }
// Valeurs de départ : elles s'affichent tant que l'administrateur n'a rien modifié (Admin › Site public). Aucun prix ni information inventé.
export const DEFAULTS: SiteContent = {
  contact: { phone: '', whatsapp: '', email: '', address: '', hours: '' },
  hero: { title: 'Apprendre à conduire, sans limites.', subtitle: 'ADAPT’AUTO : l’auto-école moderne, inclusive et professionnelle.' },
  about: { title: 'Une auto-école nouvelle génération', text: 'ADAPT’AUTO accompagne chaque élève, du premier cours de code jusqu’au permis, avec une pédagogie moderne, des outils numériques et une équipe à l’écoute.' },
  mobility: { title: 'Une formation adaptée à chacun', text: 'La route doit être accessible à tous. ADAPT’AUTO accompagne les personnes à mobilité réduite avec patience, écoute et un parcours construit avec vous, à votre rythme, pour que chaque élève avance en confiance.' },
  vehicle: { title: 'La Volkswagen EOS', text: 'Notre voiture officielle : un coupé-cabriolet élégant et confortable pour apprendre dans les meilleures conditions.', features: ['Coupé-cabriolet à toit rigide escamotable', 'Confort de conduite pour apprendre sereinement', 'La voiture officielle d’ADAPT’AUTO'] },
  formations: [
    { id: 'f1', title: 'Permis B : conduite', desc: 'Des leçons de conduite progressives, du premier tour de roue jusqu’à l’examen.', duration: 'Selon votre rythme', price: 'Nous consulter' },
    { id: 'f2', title: 'Code de la route', desc: 'Cours, quiz et examens blancs sur ADAPT’AUTO LAB, disponibles à tout moment.', duration: 'Accès illimité', price: 'Nous consulter' },
    { id: 'f3', title: 'Formation adaptée', desc: 'Un parcours personnalisé pour les personnes à mobilité réduite, avec un accompagnement renforcé.', duration: 'Sur mesure', price: 'Sur devis' },
  ],
  tarifs: [
    { id: 't1', title: 'Code', price: 'Nous consulter', items: ['Espace élève ADAPT’AUTO LAB', 'Cours, quiz et examens blancs'] },
    { id: 't2', title: 'Permis B', price: 'Nous consulter', items: ['Heures de conduite', 'Accompagnement jusqu’à l’examen'], highlight: true },
    { id: 't3', title: 'Formation adaptée', price: 'Sur devis', items: ['Parcours personnalisé', 'Accompagnement renforcé'] },
  ],
  steps: [
    { title: 'Choisissez votre formation', text: 'Parcourez nos formations et contactez-nous pour trouver celle qui vous convient.' },
    { title: 'Préparez votre dossier', text: 'Rassemblez les documents demandés (liste ci-dessous).' },
    { title: 'Inscrivez-vous à l’auto-école', text: 'Passez nous voir ou écrivez-nous sur WhatsApp pour finaliser votre inscription.' },
    { title: 'Créez votre espace élève', text: 'Accédez à vos cours, quiz et examens blancs sur ADAPT’AUTO LAB.' },
  ],
  docs: ['Pièce d’identité', 'Photos d’identité', 'Justificatif de domicile', 'Certificat médical (si demandé)'],
}
export const SITE_KEYS = Object.keys(DEFAULTS) as (keyof SiteContent)[]
export function mergeContent(rows: { key: string; value: any }[] | null): SiteContent {
  const out: any = JSON.parse(JSON.stringify(DEFAULTS))
  for (const r of rows ?? []) if (r.key in out && r.value && typeof r.value === typeof out[r.key]) out[r.key] = Array.isArray(out[r.key]) ? (Array.isArray(r.value) ? r.value : out[r.key]) : { ...out[r.key], ...r.value }
  return out as SiteContent
}
// Lecture publique (aucune connexion nécessaire), mise en cache et rafraîchie dès que l'administrateur enregistre (balise « site »)
export const getSite = unstable_cache(async () => {
  try {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { persistSession: false, autoRefreshToken: false } })
    const [c, g, s] = await Promise.all([sb.from('site_content').select('key, value'), sb.from('gallery_photos').select('id, path, caption, position').order('position').order('created_at'), sb.from('app_settings').select('whatsapp_number').eq('id', 1).maybeSingle()])
    const content = mergeContent(c.data as any); if (!content.contact.whatsapp && (s.data as any)?.whatsapp_number) content.contact.whatsapp = (s.data as any).whatsapp_number
    return { content, photos: ((g.data ?? []) as Photo[]) }
  } catch { return { content: DEFAULTS, photos: [] as Photo[] } }
}, ['site-content'], { tags: ['site'], revalidate: 300 })
