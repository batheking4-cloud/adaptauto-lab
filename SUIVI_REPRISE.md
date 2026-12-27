# AUTO’NOMIE : reprise du projet (27 décembre 2026, version V17)

## Message à coller dans la nouvelle conversation
> Voici mon projet AUTO’NOMIE (zip V17) et le fichier SUIVI_REPRISE.md. Lis d’abord ce fichier en entier, puis le projet. Ne reconstruis rien et ne supprime aucune fonctionnalité. Mes priorités d’abord, puis « Reste à faire » dans l’ordre. Livre-moi le résultat avant de demander des confirmations, teste avant d’envoyer le zip et mets le suivi à jour. À la fin, redonne-moi le même pack de reprise. Réponds en français, simplement. Mes essais en ligne de la V17 et mes priorités : (je les ajoute ici avec des captures)

## Projet et installation
- Next.js 15, Supabase, Vercel. Code dans `adaptauto-lab-main`. Site d’une auto-école à Pikine/Dakar ; téléphone officiel 77 284 63 35.
- Ma méthode : je copie les fichiers sur GitHub, Vercel déploie. Aucune commande à taper.
- SQL Supabase : `supabase/18` à `23_simulateurs.sql` (vérifier avec moi qu’ils ont été exécutés ; le 23 est nouveau depuis la V13).
- Variables Vercel : `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`. Facultatives : `GROQ_API_KEY`, `ANTHROPIC_API_KEY` (payante), `GEMINI_MODEL`.
- Versions à garder : `@google/model-viewer` 4.0.0, `three` ^0.169, `@puckeditor/core` 0.21.2, `simple-icons` 13.21.0.

## Fait
- Avant la V12 : véhicule 3D, Constructeur de site, médiathèque, adaptation, AutoBot, emplacements photos, IA Gemini/Groq/Claude (**confirmée en ligne**).
- V12 : col d’AutoBot corrigé ; 5 présentations de modules d’adaptation ; « Photos et médias » à deux onglets.
- V13 : boutons et logos Google Maps / Waze ; « Prenez le volant » retiré ; « Retour au site » ; service Conception de Simulateurs (`/simulateurs`, `/admin/simulateurs`).
- V14 : « Simulateur » dans le menu ; menus en verre liquide ; « Demandes à traiter » sur le tableau de bord.
- V15 : textes d’adaptation préparés en brouillon ; pas de publication sans photo ; couleurs d’AutoBot ; AutoBot plus petit.
- V16 : textes de l’accueil modifiables (`/admin/textes`) ; animation d’entrée du véhicule.
- V17 : **réparation de l’éditeur du Constructeur** (écrasé dans une bande en haut depuis au moins la V11) et de son aperçu illisible ; 4 modèles de section (`src/lib/cms/modeles.ts`).

## Repères techniques
- Photos par emplacement : `src/lib/slots.ts`, `src/components/Swap.tsx`. Accueil : `src/components/v1/Home.tsx`, `v1.css` (menus compris).
- Adaptation : `src/app/adaptation/`, `src/lib/adapt.ts`, `adaptTextes.ts`. Simulateurs : `src/lib/simu.ts`. AutoBot : `AutoBot.tsx`, `BotImg.tsx`.
- Ne jamais laisser une animation `both` avec `transform` autour d’un élément `position:fixed`.

## Testé / non testé
- Tout a été testé avec une fausse base (compilation, menus de 390 à 1366 px, devis, textes, palette, modèles dans l’éditeur).
- **Aucun essai en ligne depuis la V12** : vraie base, envoi de photos, liens Maps/Waze, vrai téléphone, Safari, Firefox.

## Reste à faire
Attend le propriétaire :
1. Essais en ligne avec captures.
2. Exécuter `supabase/23_simulateurs.sql` ; photos et galerie des simulateurs ; modules à remplir puis afficher.
3. Photos des équipements et réalisations ; relire les textes ; ne publier que l’offre réelle. Couleur d’AutoBot.
4. Véhicule : image de référence, photos du coffre et du toit ; anciennes images EOS à trancher.
5. Préciser les widgets du tableau de bord et la personnalisation de l’espace élève.

Faisable sans attendre :
6. Constructeur : enregistrer ses propres modèles, styles par élément, interactions, dossiers, recadrage, SVG et vidéos, comparaison de versions, boutons en anglais.
7. Adaptation : présentation inspirée de sojadis.com (non consulté).

## À vérifier par moi
- Le simulateur et l’atelier des photos existent-ils ? Sinon retirer ces images (générées par IA).
- Textes des cartes et fiches d’adaptation, tarifs affichés et cités par AutoBot.
- Version et boîte de la Jetta ; licence du modèle 3D (Sketchfab, auteur geyges).
- Obligations auprès de la CDP ; offre Vercel gratuite réservée à un usage non commercial.
- Gemini gratuit : Google peut lire les messages ; aucune donnée personnelle dans les consignes d’AutoBot.

## Règles
Ne pas modifier les photos publiques sans mon accord. Ne publier ni réalisation ni équipement fictif. Préserver connexion, cours, examens, jeux, profils et données.
