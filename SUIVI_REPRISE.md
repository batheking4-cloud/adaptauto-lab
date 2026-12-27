# AUTO’NOMIE : reprise du projet (27 décembre 2026, version V18)

## Message à coller dans la nouvelle conversation
> Voici mon projet AUTO’NOMIE (zip V18) et le fichier SUIVI_REPRISE.md. Lis d’abord ce fichier en entier, puis le projet. Ne reconstruis rien et ne supprime aucune fonctionnalité. Mes priorités d’abord, puis « Reste à faire » dans l’ordre. Livre-moi le résultat avant de demander des confirmations, teste avant d’envoyer le zip et mets le suivi à jour. À la fin, redonne-moi le même pack de reprise. Réponds en français, simplement. Mes essais en ligne de la V18 et mes priorités : (je les ajoute ici avec des captures)

## Projet et installation
- Next.js 15, Supabase, Vercel. Code dans `adaptauto-lab-main`. Auto-école à Pikine/Dakar ; téléphone officiel 77 284 63 35.
- Ma méthode : je copie les fichiers sur GitHub, Vercel déploie. Aucune commande à taper.
- SQL Supabase : `supabase/18` à `23_simulateurs.sql` (vérifier avec moi qu’ils ont été exécutés). La V18 n’ajoute aucun SQL.
- Variables Vercel : `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`. Facultatives : `GROQ_API_KEY`, `ANTHROPIC_API_KEY` (payante), `GEMINI_MODEL`.
- Versions à garder : `@google/model-viewer` 4.0.0, `three` ^0.169, `@puckeditor/core` 0.21.2, `simple-icons` 13.21.0.

## Fait
- Avant la V12 : véhicule 3D, Constructeur de site, médiathèque, adaptation, AutoBot, emplacements photos, IA Gemini/Groq/Claude (confirmée en ligne).
- V12 à V17 : col d’AutoBot, présentations d’adaptation, Maps/Waze, simulateurs, menus, textes modifiables, animation du véhicule, réparation de l’éditeur du Constructeur et 4 modèles de section.
- V18 : **nouvelle page de connexion** (photo + formulaire, onglets Élève / Administration, œil du mot de passe) ; **nouvelle administration** d’après l’image de référence (menu groupé et réductible, recherche, cloche des demandes, 4 chiffres, graphique par catégorie, à traiter, points faibles, historique avec filtre et export CSV) ; barre du bas au téléphone ; réparation de « Personnaliser » (une page cochée « masquée » restait visible sur ordinateur).

## Repères techniques
- Connexion : `components/AuthShell.tsx`, `Champ.tsx`, `auth.css`. Photo `public/photos/connexion.jpg`, remplaçable dans « Photos et médias » → « Connexion ».
- Administration : `components/AdminShell.tsx`, `AIco.tsx`, `admin.css` ; tableau de bord `app/admin/page.tsx`, `Historique.tsx`, `tableau.css`. `Shell.tsx` sert l’espace élève.
- Nouvelle page admin : l’ajouter dans `AdminShell.tsx`, `lib/cms/admin.ts` (MENU) et `app/admin/layout.tsx` (menu « Plus »).
- Photos par emplacement : `src/lib/slots.ts`, `Swap.tsx`. Accueil : `components/v1/Home.tsx`, `v1.css`. Adaptation : `app/adaptation/`, `lib/adapt.ts`. Simulateurs : `lib/simu.ts`.
- Ne jamais laisser une animation `both` avec `transform` autour d’un élément `position:fixed`.
- `app/login/Astro.tsx` (astronaute) n’est plus affiché ; fichier conservé.

## Testé / non testé
- V18, avec une fausse base : compilation, connexion (erreur, réussite, mot de passe oublié), toutes les pages admin, 390 / 768 / 1024 / 1366 px sans débordement, export CSV, menu réduit, menu personnalisé, ouverture de l’éditeur, espace élève.
- **Non testé : aucun essai en ligne depuis la V12** (vraie base, envoi de photos, liens Maps/Waze, vrai téléphone, Safari, Firefox). Inscription non retestée.

## Reste à faire
Attend le propriétaire :
1. Essais en ligne avec captures (connexion et administration d’abord).
2. Exécuter `supabase/23_simulateurs.sql` ; photos et galerie des simulateurs ; modules à remplir puis afficher.
3. Photos des équipements et réalisations ; relire les textes ; ne publier que l’offre réelle. Couleur d’AutoBot.
4. Véhicule : image de référence, photos du coffre et du toit ; anciennes images EOS à trancher.
5. Dire si l’espace élève doit prendre le même style (l’image de référence montrait un élève).
6. Connexion avec Google : la vouloir ou non (voir « À vérifier »).

Faisable sans attendre :
7. Constructeur : enregistrer ses propres modèles, styles par élément, interactions, dossiers, recadrage, SVG et vidéos, comparaison de versions, boutons en anglais.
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
