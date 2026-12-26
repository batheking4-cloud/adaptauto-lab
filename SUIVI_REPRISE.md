# AUTO’NOMIE : reprise du projet (26 décembre 2026)

## Message à coller dans la nouvelle conversation
> Voici mon projet AUTO’NOMIE (zip V8) et le fichier SUIVI_REPRISE.md. Lis d’abord ce fichier en entier, puis le dossier du projet. Ne reconstruis rien et ne supprime aucune fonctionnalité. Traite la section « Reste à faire » dans l’ordre, teste avant d’envoyer le zip et mets à jour le suivi à chaque étape. Voici aussi le résultat de mes essais en ligne : [écrire ici, avec captures].

## Projet et installation
- Next.js 15, Supabase, Vercel. Code dans le dossier `adaptauto-lab-main`.
- Ma méthode : je copie les fichiers sur GitHub, Vercel déploie. Aucune commande à taper.
- Dernière version : `autonomie-V11.zip`.
- SQL à exécuter dans Supabase : `supabase/18` à `21` (fichier groupé `SQL_18_a_21.sql`), puis `22_videos.sql`.
- Variables Vercel : `SUPABASE_SERVICE_ROLE_KEY` (formulaire et AutoBot), `GEMINI_API_KEY` (IA gratuite ; `GROQ_API_KEY` en secours ; `ANTHROPIC_API_KEY` payante, facultative).
- Versions à garder : `@google/model-viewer` 4.0.0, `three` ^0.169, `@puckeditor/core` 0.21.2.

## Fait
- **Véhicule** (`/vehicule`, `/admin/vehicule`) : Jetta GLI 2025 en 3D, points, vues, fiche, galerie, nom et téléphone sur les portières, textes modifiables.
- **Constructeur** (`/admin/constructeur`, pages `/p/adresse`) : éditeur visuel, brouillon et publication, versions, reprise de l’accueil en sections, menu, redirections.
- **Personnalisation admin** : ordre et masquage du menu, couleurs, arrondis.
- **Phase A** : médiathèque (`/admin/images`).
- **Phases B et C** : `/adaptation`, fiches, formulaire, `/admin/adaptation`.
- **Phase D** : AutoBot et `/admin/autobot`.
- **V9 (26/12/2026)** : badge AUTOBOT et apostrophe corrigés, salut de la main (`public/autobot-salut.webp`), envoi de vidéos MP4/WebM de 25 Mo dans `/admin/adaptation` (espace `videos`). Compilation réussie ; salut vérifié à 390 et 1366 px sans base. Envoi de vidéo et `22_videos.sql` non testés.
- **V10 (26/12/2026)** : `/admin/photos` avec aperçu et bouton « Enregistrer » ; les photos enregistrées s’affichent sur l’accueil ; 7 photos (générées avec Gemini) en images par défaut, numéro corrigé sur la photo de groupe ; AutoBot avec Gemini/Groq/Claude et bouton « Tester l’IA ». Testé : compilation, remplacement des photos et politesses avec une fausse base. Non testé : vrai envoi depuis l’admin, vraie réponse d’IA.
- **V11 (26/12/2026)** : nouveaux emplacements dans `/admin/photos`, groupés (accueil, perfectionnement, adaptation) ; modalités du perfectionnement en fenêtre ; photos agrandies ; `/adaptation` redécorée avec image de fond. Essais d’IA en ligne réussis (V10). V11 testée avec une fausse base ; écran admin non vu à l’écran.
- **Phase E** : compilation, SQL sur base d’essai, pages publiques à 1366 et 390 px avec une fausse base.

## Jamais testé
Vraie base Supabase, enregistrements dans l’administration, envoi réel de photos et fichiers, réponses de l’IA, fiches `/adaptation/adresse`, vrai téléphone.

## Reste à faire
1. Corriger les erreurs trouvées lors de mes essais en ligne.
2. AutoBot : couleurs à décider, texte « AUTO-ÉCOLE » déformé sur le col, bulle qui recouvre un bouton sur mobile.
3. Adaptation : contenus réels, mise en scène plus riche inspirée de sojadis.com, modules plus variés.
4. Photos : raccorder ou retirer les emplacements « non affiché » ; réunir les différents écrans de photos.
5. Constructeur : styles par élément, interactions libres, dossiers, recadrage, SVG et vidéos, modèles de section, comparaison de versions, textes restants de l’accueil, boutons en anglais.
6. Administration et espace élève : widgets du tableau de bord, personnalisation de l’espace élève.
7. Véhicule : image de référence jamais reçue, animation d’entrée, photos du coffre et du toit, anciennes images EOS.

## À vérifier par moi
- Le simulateur et l’atelier montrés sur les photos existent-ils ? Sinon, les retirer.
- Tarifs (120 000 FCFA par défaut, cités par AutoBot).
- Version et boîte réelles de la Jetta.
- Licence du modèle 3D (Sketchfab, auteur geyges).
- Obligations auprès de la CDP (demandes et conversations).
- Offre Vercel : la gratuite est réservée à un usage non commercial.

## Règles
Ne pas modifier les photos publiques sans mon accord. Ne publier ni réalisation ni équipement fictif. Préserver connexion, cours, examens, jeux, profils et données.
