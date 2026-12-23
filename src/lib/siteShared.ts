// Types, valeurs par défaut et utilitaires PARTAGÉS (aucun import serveur : utilisable dans les composants client)
export type Formation = { id: string; title: string; desc: string; duration: string; price: string }
export type Tarif = { id: string; title: string; price: string; fees: string; included: string[]; excluded: string[]; payment: string; conditions: string; highlight?: boolean }
export type Doc = { id: string; name: string; purpose: string; where: string; how: string; conditions: string; placeId: string; info: string }
export type Place = { id: string; name: string; address: string; lat: string; lng: string; hours: string; phone: string; info: string }
export type SiteContent = {
  contact: { phone: string; whatsapp: string; email: string; address: string; hours: string }
  hero: { title: string; subtitle: string }; about: { title: string; text: string }; mobility: { title: string; text: string }
  vehicle: { title: string; text: string; features: string[] }
  formations: Formation[]
  services: { id: string; title: string; desc: string }[]
  perfectionnement: { title: string; text: string; price: string; modalities: string[]; conditions: string[]; info: string }
  tarifs: Tarif[]; steps: { id?: string; title: string; text: string }[]; appointment: { text: string }
  documents: Doc[]; places: Place[]
  agency: { name: string; address: string; lat: string; lng: string; info: string; published: boolean }
}
export type Photo = { id: string; path: string; caption: string; position?: number }
// Valeurs de départ : affichées tant que l'administrateur n'a rien saisi. Aucun prix, adresse, document, lieu ou horaire n'est inventé.
export const DEFAULTS: SiteContent = {
  contact: { phone: '77 284 63 35', whatsapp: '221772846335', email: '', address: '', hours: '' },
  hero: { title: 'Apprendre à conduire, sans limites.', subtitle: 'AUTO’NOMIE : l’auto-école moderne, inclusive et professionnelle.' },
  about: { title: 'Une auto-école nouvelle génération', text: 'AUTO’NOMIE accompagne chaque élève, du premier cours de code jusqu’au permis, avec une pédagogie moderne, des outils numériques et une équipe à l’écoute.' },
  mobility: { title: 'Une formation adaptée à chacun', text: 'La route doit être accessible à tous. AUTO’NOMIE accompagne les personnes à mobilité réduite avec patience, écoute et un parcours construit avec vous, à votre rythme, pour que chaque élève avance en confiance.' },
  vehicle: { title: 'La Volkswagen EOS', text: 'Notre voiture officielle : un coupé-cabriolet élégant et confortable pour apprendre dans les meilleures conditions.', features: ['Coupé-cabriolet à toit rigide escamotable', 'Confort de conduite pour apprendre sereinement', 'La voiture officielle d’AUTO’NOMIE'] },
  formations: [
    { id: 'f1', title: 'Permis B : conduite', desc: 'Des leçons de conduite progressives, du premier tour de roue jusqu’à l’examen.', duration: 'Selon votre rythme', price: '' },
    { id: 'f2', title: 'Code de la route', desc: 'Cours, quiz et examens blancs sur AUTO’NOMIE LAB, disponibles à tout moment.', duration: 'Accès illimité', price: '' },
    { id: 'f3', title: 'Formation adaptée', desc: 'Un parcours personnalisé pour les personnes à mobilité réduite, avec un accompagnement renforcé.', duration: 'Sur mesure', price: '' },
  ],
  services: [{ id: 's1', title: 'Simulateurs de conduite', desc: '' }, { id: 's2', title: 'Adaptations pour le handicap', desc: '' }, { id: 's3', title: 'Mécanique', desc: '' }],
  perfectionnement: { title: 'Cours de perfectionnement', text: 'Des cours pour consolider vos acquis et gagner en assurance au volant.', price: '', modalities: [], conditions: [], info: '' },
  tarifs: [
    { id: 't1', title: 'Code de la route', price: '', fees: '', included: ['Espace élève AUTO’NOMIE LAB', 'Cours, quiz et examens blancs'], excluded: [], payment: '', conditions: '' },
    { id: 't2', title: 'Permis B', price: '', fees: '', included: ['Heures de conduite', 'Accompagnement jusqu’à l’examen'], excluded: [], payment: '', conditions: '', highlight: true },
    { id: 't3', title: 'Formation adaptée', price: '', fees: '', included: ['Parcours personnalisé', 'Accompagnement renforcé'], excluded: [], payment: '', conditions: '' },
  ],
  steps: [
    { title: 'Choisissez votre formation', text: 'Parcourez nos formations et trouvez celle qui vous convient.' },
    { title: 'Préparez vos documents', text: 'Consultez la liste des documents et des démarches ci-dessous.' },
    { title: 'Prenez rendez-vous à l’agence', text: 'Appelez-nous ou écrivez-nous sur WhatsApp, puis présentez-vous à l’agence avec vos documents.' },
    { title: 'Recevez votre accès élève', text: 'L’auto-école crée votre espace AUTO’NOMIE LAB après vérification de vos pièces.' },
  ],
  appointment: { text: 'L’inscription se fait uniquement à l’agence. Contactez-nous par téléphone ou WhatsApp pour convenir d’un rendez-vous, puis présentez-vous avec les documents demandés.' },
  documents: [], places: [],
  agency: { name: 'Agence AUTO’NOMIE', address: '', lat: '', lng: '', info: '', published: false },
}
export const SITE_KEYS = Object.keys(DEFAULTS) as (keyof SiteContent)[]
export const coord = (lat: string | number, lng: string | number) => { const a = Number(String(lat).replace(',', '.')), b = Number(String(lng).replace(',', '.')); return String(lat).trim() !== '' && String(lng).trim() !== '' && isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180 ? { lat: a, lng: b } : null }
export const routeUrl = (lat: number, lng: number) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
export const wazeUrl = (lat: number, lng: number) => `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`
export function mergeContent(rows: { key: string; value: any }[] | null): SiteContent {
  const out: any = JSON.parse(JSON.stringify(DEFAULTS))
  for (const r of rows ?? []) if (r.key in out && r.value && typeof r.value === typeof out[r.key]) out[r.key] = Array.isArray(out[r.key]) ? (Array.isArray(r.value) ? r.value : out[r.key]) : { ...out[r.key], ...r.value }
  out.tarifs = out.tarifs.map((t: any) => { const { items, ...r } = t; return { ...{ fees: '', excluded: [], payment: '', conditions: '' }, ...r, included: r.included ?? items ?? [] } })
  return out as SiteContent
}

// Numéro au format international (le Sénégal : 9 chiffres → préfixe 221)
export const intl = (s: string) => { const d = (s || '').replace(/\D/g, ''); return d.length === 9 ? '221' + d : d }
