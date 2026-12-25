export type Row = Record<string, any>
type F = [string, string, ('area' | 'check' | 'image')?]
export const SECTIONS: { key: string; titre: string; champs: F[] }[] = [
  { key: 'temoignages', titre: 'Témoignages', champs: [['prenom', 'Prénom'], ['formation', 'Formation'], ['texte', 'Témoignage', 'area'], ['note', 'Note sur 5 (facultatif)'], ['date', 'Date (facultatif)'], ['photo', 'Photo', 'image'], ['accord', 'Accord du client pour la photo', 'check'], ['exemple', 'C’est un exemple de démonstration', 'check'], ['publie', 'Publié', 'check']] },
  { key: 'partenaires', titre: 'Partenaires et fournisseurs', champs: [['nom', 'Nom'], ['type', 'Relation (Partenaire, Fournisseur, Fabricant…)'], ['description', 'Description', 'area'], ['lien', 'Site web (https://…)'], ['logo', 'Logo', 'image'], ['publie', 'Publié', 'check']] },
  { key: 'stats', titre: 'Chiffres clés', champs: [['valeur', 'Nombre'], ['label', 'Libellé'], ['publie', 'Publié (chiffre réel et vérifié)', 'check']] },
  { key: 'faq', titre: 'Questions fréquentes', champs: [['q', 'Question'], ['r', 'Réponse', 'area']] },
  { key: 'cta', titre: 'Appel à l’action', champs: [['titre', 'Titre'], ['texte', 'Texte'], ['bouton', 'Texte du bouton']] },
  { key: 'footer', titre: 'Pied de page', champs: [['presentation', 'Présentation', 'area'], ['accroche', 'Phrase de positionnement']] },
  { key: 'legal', titre: 'Pages légales', champs: [['mentions', 'Mentions légales', 'area'], ['confidentialite', 'Politique de confidentialité', 'area'], ['conditions', 'Conditions d’utilisation', 'area']] },
]
const ex = (prenom: string, formation: string, texte: string) => ({ id: prenom, prenom, formation, texte, note: '', date: '', photo: '', accord: false, exemple: true, publie: true })
const q = (q: string, r: string) => ({ q, r })
export const DEF: Record<string, Row[]> = {
  temoignages: [ex('Awa', 'Permis B', 'Le moniteur explique calmement. J’ai pris confiance leçon après leçon.'), ex('Moussa', 'Permis A', 'J’ai apprécié de travailler l’équilibre avant de rouler sur route.'), ex('Fatou', 'Perfectionnement', 'Je redoutais la ville. Quelques séances m’ont aidée à reprendre le volant.')],
  partenaires: [], stats: [],
  faq: [q('Quels documents faut-il fournir pour s’inscrire ?', 'L’agence vous remet la liste à jour. Contactez-nous avant de venir.'), q('Quel est le prix du permis B ?', 'Le tarif à jour est affiché dans la section Permis et tarifs.'), q('Comment se déroule la formation ?', 'Inscription à l’agence, puis code, conduite et préparation à l’examen.'), q('Peut-on suivre des cours de perfectionnement ?', 'Oui, sur rendez-vous.'), q('Proposez-vous des adaptations pour la mobilité réduite ?', 'Oui. Parlez-nous de votre besoin pour construire un parcours.'), q('Comment fonctionne l’examen blanc ?', 'Il se passe depuis votre espace élève, avec vos identifiants.'), q('Où se trouve l’agence ?', 'Contactez-nous pour obtenir l’adresse et l’itinéraire.'), q('Comment contacter AUTO’NOMIE ?', 'Par téléphone ou WhatsApp.')],
  cta: [{ titre: 'Prêt à prendre le volant ?', texte: 'Parlons de la formation qui vous convient.', bouton: 'Commencer ma formation' }],
  footer: [{ presentation: 'Auto-école, adaptation de véhicules, mécanique et simulateurs de conduite.', accroche: 'Apprendre à conduire, sans limites.' }],
  legal: [{
    mentions: 'TEXTE PROVISOIRE À VÉRIFIER.\n\nÉditeur : AUTO’NOMIE, auto-école.\nForme juridique, NINEA, registre du commerce : à compléter.\nAdresse : à compléter.\nTéléphone : 77 284 63 35.\nResponsable de la publication : à compléter.\nHébergeur : à compléter.',
    confidentialite: 'TEXTE PROVISOIRE À VÉRIFIER.\n\nAUTO’NOMIE traite les données nécessaires à l’inscription et à la formation : identité, contact, documents, résultats et photo de profil. Elles servent au suivi de l’élève et ne sont pas vendues. Durée de conservation : à compléter. Vous pouvez demander l’accès, la correction ou la suppression de vos données auprès de l’agence. Au Sénégal, la loi n° 2008-12 encadre les données personnelles (autorité : CDP).',
    conditions: 'TEXTE PROVISOIRE À VÉRIFIER.\n\nL’accès à l’espace élève est personnel. Ne partagez pas vos identifiants. Les cours et examens blancs servent à l’entraînement et ne garantissent pas la réussite à l’examen. Tarifs, paiements et annulations : à confirmer à l’agence.' }],
}
