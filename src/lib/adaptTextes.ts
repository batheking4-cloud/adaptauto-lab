// Textes préparés pour la page Adaptation : ajoutés en brouillon, publiés seulement avec vos photos
export const CATEGORIES: Record<string, string> = {
  acceleration: 'Accélérer autrement qu’avec le pied droit, selon vos capacités.',
  freinage: 'Une commande de frein pensée pour une action sûre et confortable.',
  'acceleration-freinage': 'Accélérer et freiner avec une même commande manuelle.',
  'commandes-volant': 'Clignotants, essuie-glaces et feux accessibles sans lâcher le volant.',
  direction: 'Des aides pour tourner le volant avec précision et avec moins d’effort.',
  transfert: 'Passer du fauteuil au siège avec plus de confort et de sécurité.',
  'acces-poste': 'Faciliter l’installation à la place du conducteur.',
  'transport-fauteuil': 'Embarquer et ranger le fauteuil roulant plus facilement.',
  'sur-mesure': 'Une étude personnalisée lorsque les solutions courantes ne conviennent pas.',
}
const E = (slug: string, titre: string, categorie: string, resume: string, utilite: string) => ({ slug, data: { titre, categorie, resume, utilite, conditions: 'La compatibilité avec votre véhicule et vos besoins est étudiée avant tout engagement.' } })
export const EQUIPEMENTS = [
  E('boule-volant', 'Boule au volant', 'direction', 'Une poignée pivotante fixée sur le volant.', 'Tourner le volant d’une seule main en gardant une bonne maîtrise.'),
  E('cercle-accelerateur', 'Cercle accélérateur au volant', 'acceleration', 'Un anneau placé sur le volant pour doser l’accélération à la main.', 'Accélérer sans utiliser les pieds.'),
  E('levier-frein-accelerateur', 'Commande manuelle accélérateur et frein', 'acceleration-freinage', 'Un levier à portée de main relié aux commandes de la voiture.', 'Accélérer et freiner à la main.'),
  E('pedale-inversee', 'Accélérateur à gauche', 'acceleration', 'Une pédale d’accélérateur installée du côté gauche.', 'Conduire avec le pied gauche.'),
  E('telecommande-volant', 'Télécommande au volant', 'commandes-volant', 'Les fonctions principales regroupées sous les doigts.', 'Actionner clignotants, feux et avertisseur sans lâcher le volant.'),
  E('siege-pivotant', 'Siège pivotant', 'transfert', 'Un siège qui se tourne vers la portière.', 'Faciliter l’entrée et la sortie du véhicule.'),
]
export const REALISATIONS = ['Commandes au volant', 'Accélérateur et frein adaptés', 'Accès au véhicule'].map((t, i) => ({ slug: `realisation-preparee-${i + 1}`, data: { titre: t, categorie: ['commandes-volant', 'acceleration-freinage', 'transfert'][i], resume: 'Une adaptation réalisée par AUTO’NOMIE, présentée en photos.' } }))
