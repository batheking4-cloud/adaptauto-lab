export type Row = Record<string, any>
type F = [string, string, ('area' | 'check' | 'image')?]
export const SECTIONS: { key: string; titre: string; champs: F[] }[] = [
  { key: 'temoignages', titre: 'Témoignages', champs: [['prenom', 'Prénom'], ['formation', 'Formation'], ['texte', 'Témoignage', 'area'], ['note', 'Note sur 5 (facultatif)'], ['date', 'Date (facultatif)'], ['photo', 'Photo', 'image'], ['accord', 'Accord du client pour la photo', 'check'], ['exemple', 'C’est un exemple de démonstration', 'check'], ['publie', 'Publié', 'check']] },
  { key: 'partenaires', titre: 'Partenaires et fournisseurs', champs: [['nom', 'Nom'], ['type', 'Relation (Partenaire, Fournisseur, Fabricant…)'], ['description', 'Description', 'area'], ['lien', 'Site web (https://…)'], ['logo', 'Logo', 'image'], ['publie', 'Publié', 'check']] },
  { key: 'stats', titre: 'Chiffres clés', champs: [['valeur', 'Nombre'], ['label', 'Libellé'], ['publie', 'Publié (chiffre réel et vérifié)', 'check']] },
  { key: 'faq', titre: 'Questions fréquentes', champs: [['cat', 'Catégorie'], ['q', 'Question'], ['r', 'Réponse (« - » pour une liste, « 1. » pour des étapes)', 'area']] },
  { key: 'cta', titre: 'Appel à l’action', champs: [['titre', 'Titre'], ['texte', 'Texte'], ['bouton', 'Texte du bouton']] },
  { key: 'footer', titre: 'Pied de page', champs: [['presentation', 'Présentation', 'area'], ['accroche', 'Phrase de positionnement']] },
  { key: 'legal', titre: 'Pages légales', champs: [['mentions', 'Mentions légales', 'area'], ['confidentialite', 'Politique de confidentialité', 'area'], ['conditions', 'Conditions d’utilisation', 'area']] },
]
const ex = (prenom: string, formation: string, texte: string) => ({ id: prenom, prenom, formation, texte, note: '', date: '', photo: '', accord: false, exemple: true, publie: true })
const q = (cat: string, q: string, r: string) => ({ cat, q, r })
export const DEF: Record<string, Row[]> = {
  temoignages: [ex('Awa', 'Permis B', 'Le moniteur explique calmement. J’ai pris confiance leçon après leçon.'), ex('Moussa', 'Permis A', 'J’ai apprécié de travailler l’équilibre avant de rouler sur route.'), ex('Fatou', 'Perfectionnement', 'Je redoutais la ville. Quelques séances m’ont aidée à reprendre le volant.')],
  partenaires: [], stats: [],
  faq: [
    q('Inscription et documents', 'Quels documents faut-il fournir pour s’inscrire ?', 'La liste exacte est à confirmer auprès de l’agence. Demandez pour chaque pièce :\n- à quoi elle sert ;\n- où et comment l’obtenir ;\n- son coût, son délai et sa validité.\n1. Contactez l’agence.\n2. Rassemblez les pièces indiquées.\n3. Déposez le dossier à l’agence.'),
    q('Tarifs et formations', 'Combien coûte une formation ?', 'Le tarif de chaque permis est affiché dans la section Permis et tarifs. Avant de payer, faites préciser ce qui est inclus, les frais supplémentaires et les modalités de paiement.'),
    q('Apprentissage et examens', 'Comment obtenir mon permis B ?', 'Parcours général, à confirmer avec l’agence :\n1. Inscription.\n2. Constitution du dossier.\n3. Formation théorique au code.\n4. Apprentissage pratique.\n5. Préparation avec les examens blancs.\n6. Passage de l’examen aux dates fixées par l’autorité compétente.'),
    q('Adaptation automobile', 'Puis-je apprendre avec une mobilité réduite ?', 'Parlez-nous de votre situation.\n1. Échange sur vos besoins.\n2. Vérification des conditions médicales et administratives applicables (à confirmer).\n3. Choix des commandes adaptées.\n4. Apprentissage à votre rythme.'),
    q('Informations pratiques', 'Comment contacter AUTO’NOMIE ?', 'Par téléphone ou WhatsApp, avec les boutons de la section Contact. L’inscription se fait à l’agence.'),
    q('Espace élève', 'À quoi sert l’espace élève ?', 'Après vérification de votre dossier, l’auto-école crée votre accès.\n- Cours.\n- Entraînements.\n- Examens blancs et résultats.'),
  ],
  cta: [{ titre: 'Prêt à prendre le volant ?', texte: 'Parlons de la formation qui vous convient.', bouton: 'Commencer ma formation' }],
  footer: [{ presentation: 'Auto-école, adaptation de véhicules, mécanique et simulateurs de conduite.', accroche: 'Apprendre à conduire, sans limites.' }],
  legal: [{
    mentions: 'TEXTE PROVISOIRE À VÉRIFIER.\n\nÉditeur : AUTO’NOMIE, auto-école.\nForme juridique, NINEA, registre du commerce : à compléter.\nAdresse : à compléter.\nTéléphone : 77 284 63 35.\nResponsable de la publication : à compléter.\nCréation du site : @KernelPanic.\nHébergeur : à compléter.',
    confidentialite: 'TEXTE PROVISOIRE À VÉRIFIER.\n\nAUTO’NOMIE traite les données nécessaires à l’inscription et à la formation : identité, contact, documents, résultats et photo de profil. Elles servent au suivi de l’élève et ne sont pas vendues. Durée de conservation : à compléter. Vous pouvez demander l’accès, la correction ou la suppression de vos données auprès de l’agence. Au Sénégal, la loi n° 2008-12 encadre les données personnelles (autorité : CDP).',
    conditions: 'TEXTE PROVISOIRE À VÉRIFIER.\n\nL’accès à l’espace élève est personnel. Ne partagez pas vos identifiants. Les cours et examens blancs servent à l’entraînement et ne garantissent pas la réussite à l’examen. Tarifs, paiements et annulations : à confirmer à l’agence.' }],
}
