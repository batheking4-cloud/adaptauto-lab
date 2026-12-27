export const BOT = {
  actif: true, nom: 'AutoBot', image: '/autobot.webp', couleur: '', bulle: 'Bonjour ! Besoin d’un coup de main ?',
  accueil: 'Bonjour, je suis AutoBot, l’assistant d’AUTO’NOMIE. Que voulez-vous savoir ?',
  suggestions: 'Quels permis proposez-vous ?\nQuels documents faut-il ?\nJe veux adapter ma voiture',
  notice: 'Vos messages sont enregistrés et peuvent être traités par un prestataire d’intelligence artificielle situé à l’étranger. N’indiquez aucune information médicale ni donnée sensible.',
}
export type Bot = typeof BOT
export type Savoir = { question: string; reponse: string }
// « permis B » devient le mot « permisb » : la lettre seule serait sinon ignorée
const plat = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const mots = (s: string) => plat(s).replace(/permis\s+([abc])\b/g, 'permis permis$1').match(/[a-z0-9]{3,}/g) ?? []
const VIDES = new Set(['les', 'des', 'une', 'pour', 'que', 'qui', 'est', 'vous', 'avec', 'quel', 'quels', 'quelle', 'comment', 'faire', 'veux', 'mon', 'mes', 'sur'])
// Réponse sans IA : la fiche qui partage le plus de mots avec la question
export function chercher(q: string, liste: Savoir[]) {
  const m = mots(q).filter(x => !VIDES.has(x))
  let best: Savoir | null = null, score = 0
  const permis = m.find(x => /^permis[abc]$/.test(x))
  for (const s of liste) { const t = new Set(mots(s.question)); if (permis && [...t].some(x => /^permis[abc]$/.test(x)) && !t.has(permis)) continue
    const n = m.filter(x => t.has(x) || t.has(x.replace(/s$/, '')) || t.has(x + 's')).length + (permis && t.has(permis) ? 5 : 0); if (n > score) { best = s; score = n } }
  return best?.reponse ?? null
}
// Sans IA (ou IA indisponible) : répondre au moins aux formules de politesse
export function politesse(q: string) {
  const t = plat(q).replace(/[^a-z ]/g, ' ').trim()
  if (/^(salut|bonjour|bonsoir|hello|coucou|salam|hi)( (autobot|a tous))?$/.test(t)) return 'Bonjour ! Je peux vous renseigner sur les permis, les tarifs, les documents ou l’adaptation de véhicule. Que cherchez-vous ?'
  if (/^(merci( beaucoup| bien)?|ok merci|super merci)$/.test(t)) return 'Avec plaisir ! Avez-vous une autre question ?'
  if (/^(au revoir|a bientot|bye)$/.test(t)) return 'Au revoir et à bientôt chez AUTO’NOMIE !'
  return null
}
