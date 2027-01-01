# AUTO’NOMIE : reprise du projet (27 décembre 2026, version V20)

## Message à coller dans la nouvelle conversation
> Voici mon projet AUTO’NOMIE (zip V20) et le fichier SUIVI_REPRISE.md. Lis d’abord ce fichier en entier, puis le projet. Ne reconstruis rien et ne supprime aucune fonctionnalité. Mes priorités d’abord, puis « Reste à faire » dans l’ordre. Livre-moi le résultat avant de demander des confirmations, teste avant d’envoyer le zip et mets le suivi à jour. À la fin, redonne-moi le même pack de reprise. Réponds en français, simplement. Mes essais en ligne de la V20 et mes priorités : (je les ajoute ici avec des captures)

## Projet et installation
- Next.js 15, Supabase, Vercel. Code dans `adaptauto-lab-main`. Auto-école à Pikine/Dakar ; téléphone officiel 77 284 63 35.
- Ma méthode : je copie les fichiers sur GitHub, Vercel déploie. Aucune commande à taper.
- SQL Supabase : `supabase/18` à `23_simulateurs.sql` (vérifier avec moi qu’ils ont été exécutés). Les V18 à V20 n’ajoutent aucun SQL.
- Variables Vercel : `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`. Facultatives : `GROQ_API_KEY`, `ANTHROPIC_API_KEY` (payante), `GEMINI_MODEL`.
- Versions à garder : `@google/model-viewer` 4.0.0, `three` ^0.169, `@puckeditor/core` 0.21.2, `simple-icons` 13.21.0.

## Fait
- Avant la V12 : véhicule 3D, Constructeur de site, médiathèque, adaptation, AutoBot, emplacements photos, IA Gemini/Groq/Claude (confirmée en ligne).
- V12 à V17 : col d’AutoBot, présentations d’adaptation, Maps/Waze, simulateurs, menus, textes modifiables, animation du véhicule, réparation de l’éditeur du Constructeur et 4 modèles de section.
- V18 : **nouvelle page de connexion** (photo + formulaire, onglets Élève / Administration, œil du mot de passe) ; **nouvelle administration** d’après l’image de référence (menu groupé et réductible, recherche, cloche des demandes, 4 chiffres, graphique par catégorie, à traiter, points faibles, historique avec filtre et export CSV) ; barre du bas au téléphone ; réparation de « Personnaliser » (une page cochée « masquée » restait visible sur ordinateur).

- V19 : **zoom des photos de l’accueil** (la photo grandit depuis sa place, flèches, vignettes, loupe, clavier et glissement) ; Constructeur : **« Mes modèles »** (enregistrer la page ou un bloc, 30 maximum) et libellés de l’éditeur en français.

- V20 : section **« Ils nous accompagnent »** refaite : fond blanc des logos effacé à l’affichage (fichiers d’origine intacts), logo en filigrane dans la carte, effet au survol, photos fondues, initiale si pas de logo, thèmes clair et sombre. Testé avec des logos inventés, pas avec les vrais. Code : `components/v1/Partenaires.tsx`, `partenaires.css`.

## Vérification du code (V19)
- Faits : types, analyse statique, droits SQL (RLS), contrôle admin des actions, visite des pages publiques, admin et élève. Pas d’erreur bloquante trouvée. Ce n’est pas un audit de sécurité complet.
- Laissé en l’état : code inutilisé (`SiteStory.tsx`, `Astro.tsx`, inscription dans `login/page.tsx`, quelques variables).
- À surveiller : `npm audit` signale des failles dans des paquets indirects (`happy-dom` via Puck 0.21.2, `postcss` via Next 15). Le corriger demande de changer des versions « à garder » : à faire dans une version à part, avec essais.
- Il n’y a pas de `package-lock.json` : Vercel peut installer des versions plus récentes d’un déploiement à l’autre.

## Repères techniques
- Zoom : `components/v1/Zoom.tsx`, `zoom.css` (exclut liens, boutons, portraits, logos, carte). Modèles : clé `cms_modeles` de `site_content` (lisible publiquement : rien de confidentiel).
- Connexion : `components/AuthShell.tsx`, `Champ.tsx`, `auth.css`. Photo `public/photos/connexion.jpg`, remplaçable dans « Photos et médias » → « Connexion ».
- Administration : `components/AdminShell.tsx`, `AIco.tsx`, `admin.css` ; tableau de bord `app/admin/page.tsx`, `Historique.tsx`, `tableau.css`. `Shell.tsx` sert l’espace élève.
- Nouvelle page admin : l’ajouter dans `AdminShell.tsx`, `lib/cms/admin.ts` (MENU) et `app/admin/layout.tsx` (menu « Plus »).
- Photos par emplacement : `src/lib/slots.ts`, `Swap.tsx`. Accueil : `components/v1/Home.tsx`, `v1.css`. Adaptation : `app/adaptation/`, `lib/adapt.ts`. Simulateurs : `lib/simu.ts`.
- Ne jamais laisser une animation `both` avec `transform` autour d’un élément `position:fixed`.
- `app/login/Astro.tsx` (astronaute) n’est plus affiché ; fichier conservé.

## Testé / non testé
- V18, avec une fausse base : compilation, connexion (erreur, réussite, mot de passe oublié), toutes les pages admin, 390 / 768 / 1024 / 1366 px sans débordement, export CSV, menu réduit, menu personnalisé, ouverture de l’éditeur, espace élève.
- V19, avec une fausse base : zoom (ordinateur et téléphone simulé), ajout et suppression de modèles.
- **Non testé : aucun essai en ligne depuis la V12** (vraie base, envoi de photos, liens Maps/Waze, vrai téléphone, Safari, Firefox). Inscription non retestée.

## Reste à faire
Attend le propriétaire :
1. Essais en ligne avec captures (zoom sur un vrai téléphone, connexion, administration).
- Dans Supabase → Authentication, vérifier que « Allow new users to sign up » est **désactivé** (la création d’élèves par l’admin continue de marcher).
2. Exécuter `supabase/23_simulateurs.sql` ; photos et galerie des simulateurs ; modules à remplir puis afficher.
3. Photos des équipements et réalisations ; relire les textes ; ne publier que l’offre réelle. Couleur d’AutoBot.
4. Véhicule : image de référence, photos du coffre et du toit ; anciennes images EOS à trancher.
5. Dire si l’espace élève doit prendre le même style (l’image de référence montrait un élève).
6. Connexion avec Google : la vouloir ou non (voir « À vérifier »).

Faisable sans attendre :
7. Constructeur : styles par élément, interactions, dossiers, recadrage, SVG et vidéos, comparaison de versions.
8. Adaptation : présentation inspirée de sojadis.com (non consulté).

## À vérifier par moi
- La photo de connexion est générée par IA (texte du gilet illisible) : la remplacer par une vraie photo quand possible.
- Google : l’ajouter permettrait à n’importe qui de créer un compte élève, alors que l’inscription se fait à l’agence.
- Le simulateur et l’atelier des photos existent-ils ? Sinon retirer ces images (générées par IA).
- Textes d’adaptation, tarifs affichés et cités par AutoBot. Version et boîte de la Jetta ; licence du modèle 3D (Sketchfab, auteur geyges).
- Obligations auprès de la CDP ; offre Vercel gratuite réservée à un usage non commercial.
- Gemini gratuit : Google peut lire les messages ; aucune donnée personnelle dans les consignes d’AutoBot.

## Règles
Ne pas modifier les photos publiques sans mon accord. Ne publier ni réalisation ni équipement fictif. Préserver connexion, cours, examens, jeux, profils et données.

## V21 (28 décembre 2026) : AUTO’NOMIE Mobile, première maquette (à valider)
- Fait : `components/mobile/` (thème noir/orange, 5 onglets, invitation d’installation), accueil élève mobile, `/eleve/profil`, manifeste, icônes, `public/sw.js` (aucun cache). Actif seulement sur écran tactile de moins de 1024 px. Aucun SQL.
- Reste : accueil public mobile, finition des écrans Connexion, Cours, S’entraîner, Résultats, questionnaires ; bouton « Installer » permanent ; icône Partager illustrée ; détection « déjà installée » depuis le navigateur.
- Non testé : rendu visuel, vrai iPhone/Android, installation, vraie base. L’image de référence n’a pas été reçue.

## V22 (28 décembre 2026) : mobile d’après l’image de référence
- Fait : accueil public mobile (`components/mobile/Landing.tsx`, site complet derrière « Voir tout le site »), en-tête et 3 chiffres sur l’accueil élève, habillage cours / questionnaires / examen / résultats, bouton « Installer » permanent (accueil public et Profil), guide iPhone illustré.
- Point 5 de l’ancien « Reste à faire » : répondu (oui, même style sur téléphone).
- Non fait : Constructeur (point 7) et présentation d’adaptation (point 8).
- Non testé : rendu visuel, vrais téléphones, installation, vraie base.

## V23 (28 décembre 2026)
- Corrigé : le bouton « Installer » de l’accueil mobile n’affichait rien. Logo sombre sur mobile ; plus d’invitation après installation.
- Testé en téléphone simulé (390 px) et ordinateur avec une fausse base : accueil public seulement. Espace élève non vu à l’écran.
- Non fait : points 7 (Constructeur) et 8 (présentation d’adaptation).

## V24 (28 décembre 2026)
- Espace élève vu à l’écran en téléphone simulé (390 px, fausse base) : accueil, cours, s’entraîner, examen blanc (consignes), résultats, profil, erreurs, parcours. Aucun débordement horizontal.
- Corrigé : boutons restés gris (ex. « Retour » de Mes erreurs).
- Pas encore vus : leçon ouverte, questionnaire en cours, résultats avec des notes (données fictives vides).

## V25 (28 décembre 2026)
- Connexion sur téléphone d’après la nouvelle image (noir et orange) : onglets Élève / Administration, « Retenir mon e-mail », contacts WhatsApp / appel / site. Pas de Google, Facebook, Apple ni inscription libre (inscription à l’agence).
- Corrigé : un administrateur sur une page élève au téléphone avait les onglets élève à la place de son menu ; invitation d’installation déplacée en haut sur la connexion.

## V26 (28 décembre 2026)
- Questionnaire vu à l’écran (téléphone simulé, fausse base) : départ, question, correction, résultats avec une note.
- Corrigé sur mobile : ancien décor rose/rouge, bouton pause, bonne réponse illisible dans la correction.
- Ajouté : message « Pas de connexion Internet » (téléphone seulement).
- Pas encore vus : leçon ouverte, question avec image ou audio, bilan de fin. À voir : en cas de coupure, le questionnaire affiche un message technique en anglais.

## V27 (28 décembre 2026)
- Ancien thème clair / en relief neutralisé dans tout l’espace élève au téléphone (variables forcées, ombres retirées), page « introuvable » comprise.
- Contrôlé en thème clair : accueil, cours, leçon, s’entraîner, quiz, examen (consignes), résultats, erreurs, parcours (liste), profil. Questionnaire vu en V26.
- Non contrôlés : détail d’un parcours et ses étapes, épreuve d’examen en cours, bilan de fin, vraie base.

## V28 (28 décembre 2026)
- « Cours » : chapitres illustrés à faire glisser. Fondu entre les écrans. Véhicule, adaptation, simulateurs : noir et orange avec barre du bas. Tablettes tactiles jusqu’à 1366 px : application mobile.
- Un iPad avec clavier à pavé tactile peut encore être vu comme un ordinateur.

## V29 (28 décembre 2026)
- Mobile : cours, leçon, s’entraîner, quiz, examen, résultats, erreurs, parcours en thème crème et cartes colorées (images Base1 / Base 2), décors auto-école animés, confettis et secousse selon la réponse. Accueil, profil et connexion restent noir et orange. `components/mobile/quiz.css`, `QuizSkin.tsx`.
- Message réseau en français ; bulle d’AutoBot masquée sur les pages mobiles publiques et la connexion. Aucune donnée ni règle de notation modifiée.
- Non contrôlés : épreuve d’examen chronométrée avec questions, images et audio, détail d’un parcours, vrais téléphones, vraie base.

## V30 (28 décembre 2026)
- Contrôlés (téléphone simulé, fausse base) : choix de diapositive, examen chronométré avec images, parcours et détail.
- Ajouté : toucher une image du questionnaire pour l’agrandir (deux niveaux). Images hautes réduites pour tenir à l’écran.
- À vérifier : `public/cours/p19_1.jpg` porte la marque Ornikar (droits à confirmer). Audio et vrais téléphones non testés.

## V32 (31 décembre 2026) : document « application intelligente », module 1 sur 11 (cockpit)
- **SQL à exécuter : `supabase/24_cockpit.sql`** (difficultés, recommandation, objectif). Sans lui, la carte affiche « Bientôt disponible ».
- Cockpit mobile : progression des cours séparée de l’estimation d’examen (moyenne des 5 derniers examens), reprise de la dernière page (sur l’appareil), 3 difficultés, recommandation, objectif. `components/mobile/Cockpit.tsx`, `Reprendre.tsx`.
- Ordre des modules suivants : AutoBot, révisions, statistiques, gamification, simulateur, carnet, réservations, notifications, hors connexion, conduite adaptée. Attendre la validation visuelle du cockpit.
- Existant réutilisable : AutoBot (bot_config, bot_knowledge, bot_messages), attempt_answers, adapt_items / adapt_demandes. Aucune table pour carnet, réservations, notifications.

## V33 (1er janvier 2027)
- Étiquette « Version V33 » en haut de chaque écran mobile ; `https://<le-site>/version.txt` indique la version en ligne (tout appareil). À changer à chaque livraison (`app/layout.tsx` et `public/version.txt`).
- Le propriétaire n’a vu aucun changement après la V32 : déploiement à confirmer.

## V34 (1er janvier 2027) : module 2, coach élève
- `/eleve/coach` (bouton 💬) : réponses tirées des leçons publiées, avec liens ; sinon « information non disponible ». IA gratuites seulement (Gemini/Groq). Historique sur l’appareil (10 conversations). 20 questions par heure et par élève (en mémoire).
- Reste : réglages du coach dans l’administration (limite par jour, sources), séance de révision préparée (module 3), essai avec la vraie IA.
