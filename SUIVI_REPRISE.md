# AUTO’NOMIE : reprise du projet (26 décembre 2026, version V13)

## Message à coller dans la nouvelle conversation
> Voici mon projet AUTO’NOMIE (zip V13) et le fichier SUIVI_REPRISE.md. Lis d’abord ce fichier en entier, puis le projet. Ne reconstruis rien et ne supprime aucune fonctionnalité. Mes priorités d’abord, puis « Reste à faire » dans l’ordre. Livre-moi le résultat avant de demander des confirmations, teste avant d’envoyer le zip et mets le suivi à jour. Réponds en français, simplement. Mes essais en ligne de la V13 : [écrire ici, avec captures].

## Projet et installation
- Next.js 15, Supabase, Vercel. Code dans `adaptauto-lab-main`. Site d’une auto-école à Pikine/Dakar ; téléphone officiel 77 284 63 35.
- Ma méthode : je copie les fichiers sur GitHub, Vercel déploie. Aucune commande à taper.
- SQL Supabase : `supabase/18` à `21`, puis `22_videos.sql` et `23_simulateurs.sql` (nouveau) (vérifier avec moi qu’ils ont été exécutés).
- Variables Vercel : `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY` (IA gratuite). Facultatives : `GROQ_API_KEY` (secours), `ANTHROPIC_API_KEY` (payante), `GEMINI_MODEL`.
- Versions à garder : `@google/model-viewer` 4.0.0, `three` ^0.169, `@puckeditor/core` 0.21.2.

## Fait
- Véhicule 3D (`/vehicule`), Constructeur de site (`/admin/constructeur`, `/p/adresse`), personnalisation admin, médiathèque (`/admin/images`), Adaptation (`/adaptation`, `/admin/adaptation`), AutoBot (`/admin/autobot`).
- V9 : badge et apostrophe d’AutoBot, salut de la main, envoi de vidéos MP4/WebM (25 Mo) dans l’adaptation.
- V10 : `/admin/photos` avec aperçu et « Enregistrer » ; photos affichées sur le site ; photos par défaut ; IA Gemini/Groq/Claude avec bouton « Tester l’IA ». **L’IA fonctionne en ligne (confirmé).**
- V11 : emplacements photos groupés (accueil, perfectionnement, adaptation) ; modalités du perfectionnement en fenêtre ; photos agrandies ; `/adaptation` redécorée avec image de fond.

- V12 : « AUTO-ÉCOLE » redessiné sur le col d’AutoBot (2 images) ; sur mobile, AutoBot est plus petit, s’écarte pendant le défilement et sa bulle se ferme après 6 s ou au défilement ; 5 présentations pour les modules libres de l’adaptation ; « Photos du site » et « Médiathèque » réunis sous « Photos et médias » avec deux onglets (`src/components/OngletsPhotos.tsx`).

- V13 : logos et boutons Google Maps / Waze (`NavLinks.tsx`, paquet `simple-icons` 13.21.0, remplaçables dans Photos et médias) ; menus au survol et au toucher ; « Prenez le volant » retiré de l’accueil ; « Retour au site » sur adaptation et pages /p ; service « Conception de Simulateurs » (`/simulateurs`, `/admin/simulateurs`, `src/lib/simu.ts`, contenu dans `site_content` clé `simu_page`).

## Repères techniques
- Emplacements photo : `src/lib/slots.ts`, stockés dans Supabase `media/slots/<nom>`. `src/components/Swap.tsx` remplace sur le site toute image `data-slot="<nom>"` ; une image `hidden` apparaît quand l’emplacement est rempli.
- Accueil : `src/components/v1/Home.tsx` et `v1.css`. Une image choisie dans le Constructeur reste prioritaire.
- Adaptation : `src/app/adaptation/`, `src/lib/adapt.ts`.
- IA : `src/lib/ia.ts`, `src/app/api/autobot/route.ts`.

## Testé / non testé
- V13 testée avec une fausse base : compilation ; menus à 1366, 1024 et 390 px, clavier ; adresses des liens Maps et Waze ; retours à l’accueil ; devis enregistré et échec signalé ; modification du titre depuis l’admin visible sur la page publique.
- Non testé : vraie base Supabase et SQL 23, envoi de photos en admin, ouverture réelle de Maps et Waze, vrai téléphone, page d’accueil modifiée par le Constructeur.

## Reste à faire
- Simulateurs : ajouter photo et galerie, remplir puis afficher les modules (masqués au départ). Les demandes n’envoient pas d’alerte : les consulter dans l’admin.
- Logos officiels Maps (multicolore) et Waze à envoyer si les versions d’une seule couleur ne conviennent pas.
1. Corriger ce que mes essais en ligne montrent.
2. AutoBot : couleurs à décider.
3. Adaptation : contenus réels (catégories, équipements, réalisations) à me demander ; inspiration sojadis.com (non consulté).
4. Constructeur : styles par élément, interactions, dossiers, recadrage, SVG et vidéos, modèles de section, comparaison de versions, textes restants de l’accueil, boutons en anglais.
5. Administration et espace élève : widgets du tableau de bord, personnalisation de l’espace élève.
6. Véhicule : image de référence jamais reçue, animation d’entrée, photos du coffre et du toit, anciennes images EOS.

## À vérifier par moi
- Le simulateur et l’atelier des photos existent-ils ? Sinon retirer ces images (photos générées par IA).
- Textes des trois cartes de la page Adaptation.
- Tarifs affichés sur le site et cités par AutoBot.
- Version et boîte de la Jetta ; licence du modèle 3D (Sketchfab, auteur geyges).
- Obligations auprès de la CDP (demandes et conversations).
- Offre Vercel gratuite réservée à un usage non commercial.
- Gemini gratuit : Google peut lire et utiliser les messages ; aucune donnée personnelle dans les consignes d’AutoBot.

## Règles
Ne pas modifier les photos publiques sans mon accord. Ne publier ni réalisation ni équipement fictif. Préserver connexion, cours, examens, jeux, profils et données.
