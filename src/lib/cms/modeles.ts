import { config } from './blocks'
// Modèles de section : des blocs prêts à remplir, ajoutés à la fin du brouillon
type B = [string, Record<string, any>?]
const offre = (titre: string, prix = '') => ({ titre, texte: 'Décrivez cette offre.', prix, image: '' })
export const MODELES: [string, B[]][] = [
  ['Bannière avec bouton d’appel', [['Hero', { titre: 'Votre titre', texte: 'Présentez votre service en une phrase.', bouton: 'Appeler', href: 'tel:+221772846335' }]]],
  ['Trois offres', [['Cartes', { titre: 'Nos offres', colonnes: 3, cartes: [offre('Offre 1', 'Prix à indiquer'), offre('Offre 2', 'Prix à indiquer'), offre('Offre 3', 'Prix à indiquer')] }]]],
  ['Questions fréquentes', [['Faq', { titre: 'Questions fréquentes', questions: [{ q: 'Comment s’inscrire ?', r: 'Indiquez la réponse.' }, { q: 'Quels documents apporter ?', r: 'Indiquez la réponse.' }] }]]],
  ['Page de service complète', [['Hero', { titre: 'Nom du service', texte: 'En quoi il aide vos clients.' }], ['Cartes', { titre: 'Ce que comprend le service', colonnes: 3, cartes: [offre('Point 1'), offre('Point 2'), offre('Point 3')] }], ['Texte', { titre: 'Comment ça se passe', texte: 'Expliquez les étapes.' }], ['Hero', { titre: 'Parlons de votre projet', texte: 'Notre équipe vous répond.', bouton: 'Appeler', href: 'tel:+221772846335' }]]],
]
export const creer = (blocs: B[]) => blocs.map(([type, props]) => ({ type, props: { ...(config.components[type] as any).defaultProps, ...structuredClone(props), id: `${type}-${crypto.randomUUID()}` } }))
