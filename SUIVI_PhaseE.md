# SUIVI AUTO’NOMIE
## v12 : verre clair (base = zip reçu, SANS les composants v11 bento/pôles/vehicule/apercu)
Thème : src/app/glass.css. Accueil : GlassHero.tsx, Permis.tsx. Photos : public/photos/ (voir LIRE.txt).
## À faire
- Retrouver le zip v11. Vérifier le rendu à l'écran (ordi, 390 px, contrastes, jeu, examen, admin).
- Sections Simulateur, Adaptation, Mécanique ; upload des photos depuis l'admin ; tarifs détaillés.
- Contenu déjà enregistré : saisir Permis A/B/C dans /admin/site (il prime sur les valeurs par défaut).

## v13
Photos intégrées (basse définition, authenticité à confirmer). Section adaptation/mécanique ajoutée. Manque : simulateur.

## v14
Carte « Simulateurs de conduite » ajoutée (emplacement public/photos/simulateur.jpg).
Photos Ediser / Simu-VL reçues : NON intégrées (matériel de tiers, logo non remplacé). Attendre une photo d'un simulateur AUTO'NOMIE, ou une autorisation du fabricant et l'afficher avec sa marque.

## v15
Boutons chrome, carrousel EOS (logo), textes sans scroll épinglé, décor animé, /admin/site > Photos du site (media/slots). Captures élève à envoyer via l’admin (ecran-1 à 4). Contraste audité sur / et /login seulement.

## v16
Metallic glass (metal.css), accueil façon AURA, connexion (astronaute SVG + volant), onglet /admin/photos (logos, EOS, connexion, photos). Non fait : rail/graphiques admin refaits à l’identique, menu mobile latéral, scènes GSAP, configurateur, services distincts, refonte des mises en page élève, bug de perte des champs admin. Images des cours/diapos hors de l’onglet.

## v17
Corrigé (SiteEditor) : sauvegardes en file, plus de rubrique abandonnée après un échec, alerte de fermeture tant que non confirmé. Non reproduit avec une vraie base ; autres formulaires admin non examinés.
Admin : fenêtre de verre + menu pilule (CSS), non vérifié à l'écran.
À faire, dans l'ordre : 1) tester la saisie avec le vrai compte 2) tuiles/graphiques du tableau de bord 3) menu mobile AURA 4) mise en page élève 5) services distincts, animations au défilement, configurateur.
En attente de l'utilisateur : captures élève (ecran-1 à 4), position de l'agence, photo d'un simulateur AUTO'NOMIE.

## v18
Tableau de bord admin restylé (CSS), menu mobile en tiroir façon AURA, services en trois bandes distinctes. Rendu non vérifié à l'écran.
Reste : mise en page élève propre, animations au défilement, configurateur (il faut de vraies photos par couleur et par angle), tests avec vrai compte et vrai téléphone.

## v19 corrigée (livrée : autonomie-v19-corrigee.zip)
keynote.css, glass.css, metal.css supprimées, site.css réécrite (feuille unique de l'accueil). Doublons retirés (services, rail latéral, liste de prix, 2e décor). Logo rond sur la portière, volant dessiné tant qu'il n'y a pas de photo de simulateur.
Vérifié par captures : accueil et connexion (1366 px et 390 px), sans base de données. NON vus : espace élève, administration (leur apparence change aussi, les trois feuilles les visaient).
À faire : saisir les tarifs dans /admin/site, vérifier élève/admin avec un vrai compte, puis AURA page par page avec accord.

## v20 : AURA et tous les écrans (autonomie-v20.zip)
Thème unique : src/app/theme.css (+ site.css pour l'accueil). Tableaux de bord réparés (les règles .hero de la connexion débordaient). Emplacement « image du panneau » retiré (inutilisé).
Écrans vérifiés par captures (1366 et 390 px) avec une FAUSSE base de données : accueil, connexion, élève, admin. Non vérifié : vraie base, envois de fichiers, enregistrements, vrai téléphone.
Reste : essai avec vrai compte ; tarifs à saisir ; photo de simulateur ; configurateur (photos par couleur et angle nécessaires) ; le choix « Sombre » des réglages est sans effet (le site force le clair).

## V1 (nouvelle page publique)
Codé : accueil, contenus admin (/admin/contenus), pages légales PROVISOIRES, témoignages EXEMPLES. À exécuter : supabase/17_temoignages.sql. Non testé avec la vraie base.
Anciens composants conservés ; les emplacements de /admin/photos (logos, services) ne sont pas repris. Vérifier la licence de hero.jpg.

# SUIVI AUTO’NOMIE — V2
Terminé et testé (hors vraie base) : thème rouge/noir par défaut, titres des permis, compilation.
Développé, non vérifié à l’écran : page /vehicule.
Développé, non testé : apparence admin et persistance, lisibilité élève/admin, adaptation, FAQ par catégories, portraits, bouton haut, fenêtres légales, upload.
En attente : photo intérieure, grande photo d’adaptation, liste officielle des documents, validation des textes légaux.
Contact : inchangé. Configurateur v19 absent de la v20 : remplacé par une teinte simulée simple.

## Thème partout (connexion, élève, admin)
Connexion : astronaute animé avec volant, hublot sur mobile (vérifiée en capture). Admin : menu pilule (vérifié sur maquette vide). Élève et pages admin avec données : non testés.
L’image « connexion » de /admin/photos n’est plus utilisée.

## Corrections UX/UI
Logo sans fond (versions claire et sombre, fichiers d’origine conservés). Adaptation : photo à hauteur fixe. Services et étapes en bandes. Pièces à fournir avec + / ×. Témoignages : flèches, photo redimensionnée avant envoi, erreurs visibles. Admin : barre latérale. FAQ, contact et haut de page non modifiés.
Non testé avec la vraie base : envoi, remplacement, suppression et persistance des photos.

## Revue complète (V3.1)
Corrigé : témoignages effaçables si lecture en échec ; valeur de thème non filtrée ; captures espace élève pouvant rester cachées ; écouteur tactile du volant ; teintes invisibles sur voiture noire.
OK : types, compilation, pages publiques à 1366 et 390 px, redirection /admin et /eleve, aucune clé secrète trouvée.
Restant : 2 alertes npm audit (Next/PostCSS) ; réglages mode/couleur de /admin/reglages sans effet.

## V4 : showroom Jetta GLI 2025
/vehicule : modèle 3D (public/3d, 3,6 Mo), 8 points, fiche, galerie ; admin /admin/vehicule. Compilé ; page publique testée en navigateur (1200 et 390 px). Non testé : admin, vraie base, envois, vrai téléphone.
À faire : photos réelles, confirmer la version et la boîte, licence du modèle 3D, anciens visuels EOS dans les composants non repris.
V5 : nom + téléphone sur les portières (réglables) ; tous les textes de /vehicule modifiables dans /admin/vehicule. Admin non testé.
## V6 : constructeur de site (socle)
SQL à exécuter : supabase/18_constructeur.sql. /admin/constructeur, pages publiques /p/adresse. Fait : pages, brouillon/publication, 10 dernières versions, 5 blocs, styles de section, animations, images. Contrôle de typage réactivé.
Non testé : SQL, création/publication avec vraie base, envoi d'images.
Reste : reprise de l'accueil et du showroom en blocs, menu public, redirections, dossiers/recadrage/SVG/vidéo, styles par élément, interactions, personnalisation admin et élève, modèles de section, comparaison.
## V7
Ajouté : accueil repris en sections (bouton dans le constructeur), pages au menu, redirections, fenêtre, apparition au défilement, rotation au survol, /admin/personnaliser. Corrigé : lien Showroom véhicule et intertitres du menu latéral.
SQL 18 complété : le réexécuter. Non testé avec vraie base.
Non fait : styles par élément, éditeur d'interactions libre, dossiers/recadrage/SVG/vidéo, widgets du tableau de bord, espace élève, modèles de section, comparaison de versions.

## Phase A : photos
Fait : médiathèque au menu, aperçu avant envoi, réduction automatique, nom, texte alternatif, section, ordre, publication ; remplacement sans effacer l’ancien fichier ; suppression bloquée si l’image est utilisée ; emplacements inactifs signalés ; GIF retiré. Aucune image publique modifiée.
SQL : supabase/19_medias.sql.

## Phase B : page Adaptation
Fait : /adaptation et fiches /adaptation/adresse, formulaire avec pièces jointes privées, lien dans le menu. 9 catégories créées NON publiées, 7 étapes publiées.
SQL : supabase/20_adaptation.sql. Vercel : SUPABASE_SERVICE_ROLE_KEY nécessaire au formulaire.

## Phase C : gestion
Fait : /admin/adaptation (textes, ordre et masquage des sections, catégories, fiches, réalisations, étapes, FAQ, modules libres, demandes). Une seule table adapt_items au lieu des trois prévues au plan.

## Phase D : AutoBot
Fait : mascotte animée (clignement, flottement, réflexion), discussion, contacts, /admin/autobot. Sans clé IA : réponses par recherche dans les fiches et la FAQ.
SQL : supabase/21_autobot.sql. Vercel : ANTHROPIC_API_KEY (facultative) et SUPABASE_SERVICE_ROLE_KEY.
Non fait : salut de la main (image unique), autre fournisseur que Anthropic. Le badge de l’image affiche « AUTOROT ».

## Phase E : rapport
Tests : compilation et typage ; scripts 18 à 21 exécutés deux fois sur PostgreSQL 16 avec un schéma minimal simulé ; droits visiteur et élève sur les demandes, conversations et brouillons ; page Adaptation, formulaire et AutoBot sans IA à 1366 et 390 px avec une fausse base ; rendu des écrans Gestion adaptation et AutoBot.
Corrigé pendant les tests : AutoBot confondait les permis A et B.
Non testé : vraie base Supabase, envoi réel de fichiers, réponses de l’IA, enregistrements dans l’administration, fiches /adaptation/adresse, vrai téléphone.
À vérifier : tarifs par défaut cités par AutoBot ; déclaration CDP.

### Fichiers ajoutés ou modifiés (phases A à E)
- next.config.mjs
- public/autobot.webp
- src/app/adaptation/Parts.tsx
- src/app/adaptation/[slug]/page.tsx
- src/app/adaptation/actions.ts
- src/app/adaptation/adapt.css
- src/app/adaptation/page.tsx
- src/app/admin/adaptation/Gestion.tsx
- src/app/admin/adaptation/actions.ts
- src/app/admin/adaptation/page.tsx
- src/app/admin/autobot/Form.tsx
- src/app/admin/autobot/actions.ts
- src/app/admin/autobot/page.tsx
- src/app/admin/images/actions.ts
- src/app/admin/layout.tsx
- src/app/api/autobot/route.ts
- src/app/layout.tsx
- src/components/AutoBot.tsx
- src/components/Emplacements.tsx
- src/components/MediaManager.tsx
- src/components/Shell.tsx
- src/components/autobot.css
- src/components/v1/Home.tsx
- src/lib/adapt.ts
- src/lib/bot.ts
- src/lib/cms/Media.tsx
- src/lib/cms/admin.ts
- src/lib/image.ts
- supabase/19_medias.sql
- supabase/20_adaptation.sql
- supabase/21_autobot.sql
