-- ADAPT'AUTO LAB - Énoncés texte des diapositives 5 à 12, S'entraîner dans l'ordre, énoncé de diapositive
-- Ne supprime rien. Ne remplace jamais un texte déjà saisi par l'administrateur. Relançable.
alter table public.questions add column if not exists statement_note text not null default '';
alter table public.quizzes add column if not exists statement_text text not null default '';

-- Textes des 197 questions (transcrits tels qu'ils sont imprimés sur chaque diapositive ; la photo reste la référence)
update public.questions q set statement_text = v.t from (values
  ('45170bb3-2f4c-5352-a29e-d237b2753883'::uuid, $t$Ce signal indique :
• une route prioritaire — OUI A / NON B
• une interdiction de stationner — OUI C / NON D$t$),
  ('443f2556-6877-5180-bd27-c6eeeb8a865b'::uuid, $t$Pour aller tout droit,
• je m'arrête : - au niveau du signal — A
ou bien
- au niveau de la bande blanche — B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('a908e533-e202-549c-9f1a-a0d8b1093e31'::uuid, $t$Pour tourner à gauche,
• je passe avant les voitures venant de droite — OUI A / NON B
• je passe avant les voitures venant de gauche — OUI C / NON D$t$),
  ('7c5a70ba-d99e-57ec-a2a6-aad0feab42b8'::uuid, $t$Ce signal indique :
• un stationnement interdit des deux côtés — OUI A / NON B
• un arrêt interdit — OUI C / NON D$t$),
  ('ba596ad1-8680-55a5-a2f5-5d8d77479328'::uuid, $t$Je peux rouler :
• à 50 km/h — OUI A / NON B
• à 70 km/h — OUI C / NON D$t$),
  ('c6ba8e17-322b-5f0c-8a7d-f8849b85e7e4'::uuid, $t$Pour aller à Mantes par l'autoroute, je dépasse — OUI A / NON B$t$),
  ('0c25b3e9-21c9-5b11-8782-bd57b8d6986b'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('b17d36c0-9746-55cb-8ff1-ba4e16e1ee3d'::uuid, $t$• Je peux rouler derrière la voiture noire — OUI A / NON B$t$),
  ('192572fc-9ea8-5464-954b-d55d2483e75a'::uuid, $t$Pour dépasser ce cycliste, je m'écarte au minimum de :
- 0,50 m — A
ou bien
- 0,80 m — B
ou bien
- 1,00 m — C$t$),
  ('41dd650c-b119-5032-8a8d-4bb33df3309a'::uuid, $t$En tournant à droite à la prochaine intersection
je serai sur une route prioritaire — OUI A / NON B$t$),
  ('20c9adf1-95be-57b8-a4af-e4fbce7becd9'::uuid, $t$Pour aller tout droit,
je suis bien placé — OUI A / NON B$t$),
  ('4c42ce9a-55d0-5112-acbd-fcb5e746624e'::uuid, $t$Derrière la voiture de droite,
je peux stationner sans feux — OUI A / NON B$t$),
  ('d5fa2831-8022-5161-9a8c-27172ff57b08'::uuid, $t$Cette voiture sort du garage,
je passe avant — OUI A / NON B$t$),
  ('01791ada-6538-5931-ba12-b1354e842652'::uuid, $t$Je suis bien placé pour tourner à gauche — OUI A / NON B$t$),
  ('32a73d38-78f1-5127-b49b-cfb44cad3372'::uuid, $t$Je peux tourner à gauche avant le rond-point — OUI A / NON B$t$),
  ('77c21ed3-53a5-58ee-9145-8cba2abe5428'::uuid, $t$Je passe avant le camion — OUI A / NON B$t$),
  ('b475c9e0-7b53-51cf-976d-6ba9a616d884'::uuid, $t$Je suis en stationnement.
Je peux partir tout de suite derrière
la voiture blanche — OUI A / NON B$t$),
  ('cb20d19e-c927-5bda-b1d5-b19d7a4e48aa'::uuid, $t$Je passe avant la voiture jaune — OUI A / NON B$t$),
  ('bc62eb7a-2582-576e-b77f-2ba2d2ae8343'::uuid, $t$• Je m'arrête : - au niveau du signal — A
ou bien
- au niveau de la bande blanche — B
• Je passe avant la voiture jaune — OUI C / NON D$t$),
  ('958695d6-228b-522d-a579-ebb7dfba0621'::uuid, $t$Ces voitures roulent à 40 km/h.
Je peux les dépasser — OUI A / NON B$t$),
  ('044ca1f1-bedc-576f-af15-f78564cff0dd'::uuid, $t$Sur l'autoroute, dans la journée
je dois mettre ma ceinture de sécurité — OUI A / NON B$t$),
  ('23ef2bc1-74a4-5bb6-aea6-598a73d748bc'::uuid, $t$Je peux prendre la route à droite — OUI A / NON B$t$),
  ('633dac6d-39b1-59ea-bc4a-83df19590aeb'::uuid, $t$• Je peux tourner à droite — OUI A / NON B
• Je peux tourner à gauche — OUI C / NON D$t$),
  ('5d405669-fbdf-5531-a9b5-6f38958c7adb'::uuid, $t$Le premier signal annonce :
• une circulation à double sens — OUI A / NON B
• l'interdiction de faire demi-tour — OUI C / NON D$t$),
  ('55a5da56-e2d0-5554-9bdf-f3594d29788a'::uuid, $t$A ce feu jaune clignotant,
• je ralentis — OUI A / NON B
• je m'arrête — OUI C / NON D$t$),
  ('7c76c0f0-c919-5796-970d-0c5052298341'::uuid, $t$Ce signal indique :
• une route prioritaire — OUI A / NON B
• une interdiction de stationner — OUI C / NON D$t$),
  ('1a8cd7d0-6c79-5fad-b6d7-c70470039f1a'::uuid, $t$Pour aller tout droit,
• Je m'arrête : - au niveau du signal — A
ou bien
- au niveau de la bande blanche — B
• Je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('cbedde89-b6ea-5847-bb8d-95721716c211'::uuid, $t$Je vais rencontrer un passage à niveau :
- avec barrières — A
ou bien
- sans barrières — B$t$),
  ('c4721b78-d836-528d-ada6-f5107013f7fb'::uuid, $t$• Je tourne à droite — A
ou bien
• Je vais tout droit — B$t$),
  ('eddc8140-4258-53d7-9a8e-5350dbd5948d'::uuid, $t$Je peux faire demi-tour — OUI A / NON B$t$),
  ('d9c8f1df-c817-52fe-b253-8c664455004c'::uuid, $t$En ville, la nuit,
je dois mettre ma ceinture de sécurité — OUI A / NON B$t$),
  ('faaf6c44-1bf0-5559-b505-bc5fc578db5d'::uuid, $t$Dans cette rue à double sens,
je peux stationner à gauche — OUI A / NON B$t$),
  ('f4a8de5b-549b-557b-9d5f-d9e34d5b3b07'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('3b87e670-5003-5e00-9fee-e5d4b303b816'::uuid, $t$Je peux rouler :
• en feux de croisement — OUI A / NON B
• en feux de route — OUI C / NON D$t$),
  ('2042676b-1771-5736-a51e-0fbb536f3820'::uuid, $t$Je peux prendre la route à droite — OUI A / NON B$t$),
  ('8c98c469-815e-5e48-8152-7b5e1ded6c62'::uuid, $t$• Je passe au ralenti — A
ou bien
• Je m'arrête — B$t$),
  ('3b5fab76-80f3-557e-9217-36a3c157fcdd'::uuid, $t$Je suis bien placé pour stationner ici — OUI A / NON B$t$),
  ('ed68ad30-775c-571b-98b9-3f974d85bee0'::uuid, $t$Je peux rencontrer des animaux domestiques — OUI A / NON B$t$),
  ('55e88edf-dd97-5d53-879c-bc8157686150'::uuid, $t$Pour tourner à droite,
- je passe — A
ou bien
- je m'arrête — B$t$),
  ('b17e4873-30f0-5785-b976-535f3f583385'::uuid, $t$En marche normale, je suis bien placé — OUI A / NON B$t$),
  ('67019bc2-ac6c-5532-8e12-70bcab74fbca'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('0c1447c7-80b1-5563-97b5-b537d470ab4e'::uuid, $t$Pour tourner à gauche,
• je passe avant la voiture orange — OUI A / NON B
• je passe avant la voiture noire — OUI C / NON D$t$),
  ('08ffde58-a79c-5283-8644-fa76e07bc747'::uuid, $t$Je peux rouler :
• en feux de position — OUI A / NON B
• en feux de croisement — OUI C / NON D$t$),
  ('90b1a44d-de80-5b01-bdd6-9dee0d8ed30d'::uuid, $t$Ce signal indique :
• une interdiction de tourner à gauche — OUI A / NON B
• une interdiction de faire demi-tour — OUI C / NON D$t$),
  ('16c27001-be4f-5552-b4ea-e8c650fca4f7'::uuid, $t$Ce signal annonce :
• une chaussée rétrécie par la droite — OUI A / NON B
• une rue à double sens — OUI C / NON D$t$),
  ('ca7fb18e-7ed1-5d20-92e8-eb51ccbc8e98'::uuid, $t$A la prochaine intersection,
• je passerai avant les voitures venant de droite — OUI A / NON B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('5064d528-53c0-5a98-a552-9413aa033c8d'::uuid, $t$Je peux encore tourner à gauche — OUI A / NON B$t$),
  ('9d94855e-9847-57e9-a680-999aa160085e'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('8758b6c5-fe31-5a36-a312-0544f707937f'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('726a43f0-75ca-594d-984e-2d13ea997a79'::uuid, $t$La nuit, je fais des appels lumineux :
• pour prévenir avant de dépasser — OUI A / NON B
• pour passer le premier en intersection — OUI C / NON D$t$),
  ('b29af19e-7c4b-5f7c-877e-67c69be736d9'::uuid, $t$Ce signal indique :
• une route prioritaire — OUI A / NON B
• une interdiction de stationner — OUI C / NON D$t$),
  ('fa02a643-9125-520f-82d3-b90a932e0983'::uuid, $t$Pour aller tout droit,
• Je m'arrête : - au niveau du signal — A
ou bien
- au niveau de la bande blanche — B
• Je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('2f67c710-82b4-54e3-a9c7-7fb4cf27bdd0'::uuid, $t$A la prochaine intersection,
• je passerai avant les voitures venant de droite — OUI A / NON B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('c3e26e23-c84c-5a65-aa22-2bc84dc70644'::uuid, $t$A la prochaine intersection,
je passerai avant les véhicules venant de droite — OUI A / NON B$t$),
  ('ce9798be-653b-56b8-8058-f734471071c0'::uuid, $t$A la prochaine intersection, je suis prioritaire
sur les véhicules venant de droite et de gauche — OUI A / NON B$t$),
  ('e4b8f464-941c-500f-9768-3635eea45b78'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('f6578a4a-a367-5cad-bd82-afeb49de976b'::uuid, $t$A droite de la ligne discontinue,
• je peux m'arrêter — OUI A / NON B
• je peux stationner — OUI C / NON D$t$),
  ('9a72d8e6-9f59-576c-ac2e-332ebae3a00d'::uuid, $t$Je dépasse le camion — OUI A / NON B$t$),
  ('96b7073c-8397-5a25-8f2a-0ae75adca103'::uuid, $t$Je dois m'arrêter à côté de ce signal — OUI A / NON B$t$),
  ('ea2907f4-dc18-5862-b10d-2808b10f5434'::uuid, $t$• Je m'arrête — A
ou bien
• Je passe — B$t$),
  ('a5cc5b8c-5c48-561d-bc9e-38c433bb75bf'::uuid, $t$Je peux m'arrêter derrière le camion — OUI A / NON B$t$),
  ('c532aae1-688d-53fb-a134-9569a8a0767b'::uuid, $t$Je passe avant la camionnette — OUI A / NON B$t$),
  ('a76efd60-979b-5c35-a737-d8a93ce962ae'::uuid, $t$A cette intersection, je peux faire des appels :
- feux de croisement / feux de position — A
ou bien
- feux de croisement / feux de route — B$t$),
  ('71dbb77d-9596-5e58-968e-c4ffde11aebb'::uuid, $t$• Je peux tourner à droite — OUI A / NON B
• Je peux aller tout droit — OUI C / NON D$t$),
  ('fa9cd8af-81e2-5ff9-b4a8-df45b95c1b2d'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('7b8e5136-725d-5409-b84e-27af5934b12c'::uuid, $t$Je passe avant la voiture rouge — OUI A / NON B$t$),
  ('ab4703fe-6ef3-59c3-94a6-42adb903a049'::uuid, $t$Ce panneau indique :
• une interdiction de tourner à droite — OUI A / NON B
• un virage dangereux — OUI C / NON D$t$),
  ('2cc683bb-b7a7-5ac4-8618-0a8c92e1748c'::uuid, $t$En marche normale,
je suis bien placé — OUI A / NON B$t$),
  ('f0c308fd-ee55-567a-9ed6-acaa6d95c817'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('8c2e4163-9045-5718-a6e9-7ba8956a766d'::uuid, $t$Je dépasse la voiture jaune — OUI A / NON B$t$),
  ('49dd6665-6b51-53e8-ae5c-63d7c2dcd2a7'::uuid, $t$Ce camion me dépasse :
- J'accélère — A
ou bien
- Je garde la même vitesse — B
ou bien
- Je ralentis — C$t$),
  ('cfd59fb4-b4c9-512c-a0d8-063cd7194969'::uuid, $t$Pour tourner à gauche, je passe
- à gauche du rond-point — A
ou bien
- à droite du rond-point — B$t$),
  ('dde92c29-42b0-5cf3-8838-a3bbe0c6e776'::uuid, $t$Je peux m'arrêter sur les bandes blanches — OUI A / NON B$t$),
  ('e536adb8-27d2-536f-80ee-5f2932938b57'::uuid, $t$Je peux rouler :
• en feux de croisement — OUI A / NON B
• en feux de route — OUI C / NON D$t$),
  ('7bd204cd-579f-5439-920d-4b9647ce3f8e'::uuid, $t$Sur route, la ceinture de sécurité est obligatoire :
• pour le conducteur — OUI A / NON B
• pour le passager à l'avant — OUI C / NON D$t$),
  ('60e056c4-5ec9-59f7-8627-d53088efcbf5'::uuid, $t$• Je peux stationner après le signal — OUI A / NON B
• Je peux m'arrêter après le signal — OUI C / NON D$t$),
  ('96f696b1-916a-5246-8747-fcf872fe847d'::uuid, $t$• Je tourne à droite — A
ou bien
• Je vais tout droit — B$t$),
  ('6f46e341-3101-5d18-8aef-172c95c9d75b'::uuid, $t$A la prochaine intersection,
• Je passerai avant les voitures venant de droite — OUI A / NON B
• Je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('836eaddf-22cf-5a55-b24e-2cc19280c100'::uuid, $t$Ce signal indique :
• la fin de la route prioritaire — OUI A / NON B
• la fin des prescriptions précédemment signalées — OUI C / NON D$t$),
  ('2348626f-f25d-5be1-a70f-4972499df785'::uuid, $t$Je peux rouler dans cette rue :
• avec ma voiture — OUI A / NON B
• avec une camionnette de transport de marchandises — OUI C / NON D$t$),
  ('990744f4-8036-5dde-9d33-99be8f68fb3e'::uuid, $t$Ce signal annonce un risque de :
• projection de gravillons — A
ou bien
• chute de pierres — B$t$),
  ('af2904bd-6562-5aa0-80c6-593daf134aab'::uuid, $t$Je m'arrête au niveau :
- de la ligne pointillée — A
ou bien
- du passage pour piétons — B$t$),
  ('33189a01-2659-5ae4-a87a-6e4a68c6bc67'::uuid, $t$Je suis en stationnement.
• Je peux partir tout de suite — OUI A / NON B$t$),
  ('0d5211a3-4f55-5265-a6fa-b924350bc44c'::uuid, $t$Pour stationner,
je me mets en double file sur le trottoir — OUI A / NON B$t$),
  ('c29d78a9-8d0e-5dbe-9771-1963ea7ca0bb'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('c507e7c8-c8e7-5cfa-98a1-ec9382dd5540'::uuid, $t$Je peux stationner :
• sur l'accotement — OUI A / NON B
• sur la chaussée — OUI C / NON D$t$),
  ('4b44cd12-e76e-5e74-8a7d-95b398f46202'::uuid, $t$De nuit, pour éviter l'éblouissement, il faut :
• regarder le bord droit de la chaussée — A
ou bien
• fermer les yeux pendant un court instant — B
ou bien
• porter des verres teintés — C$t$),
  ('d5b5a2ae-9bd7-56d8-91c9-fea5befa550a'::uuid, $t$• Ce signal indique :
- l'entrée d'une agglomération — A
ou bien
- la sortie d'une agglomération — B
• Je peux rouler à 80 km/h — OUI C / NON D$t$),
  ('98ad15f8-3216-5710-b96c-4a27a406fbee'::uuid, $t$Je roule sur une autoroute :
Je dépasse — OUI A / NON B$t$),
  ('0b22e075-f69f-5282-81e6-6b796f06e6cc'::uuid, $t$Je passe avant la voiture rouge — OUI A / NON B$t$),
  ('8107a789-42d5-5124-9958-68bf565605cc'::uuid, $t$Je peux rouler tout de suite derrière le camion — OUI A / NON B$t$),
  ('135b839d-972e-596d-a943-6eb3ac959033'::uuid, $t$Je roule à la même vitesse que la voiture de droite.
Je suis bien placé — OUI A / NON B$t$),
  ('2f7c39cf-3cb6-5c78-a54f-0b23aeda283d'::uuid, $t$Je me suis trompé de route.
Je fais demi-tour ici — OUI A / NON B$t$),
  ('daedfcb1-9fb9-52ef-b5e1-1bbd3541b88a'::uuid, $t$Je suis bien placé pour aller tout droit — OUI A / NON B$t$),
  ('a97f5a9c-464a-5dd8-aa47-21a10b71fa1f'::uuid, $t$Pour aller tout droit,
• je passe avant la voiture jaune — OUI A / NON B
• je passe avant la voiture orange — OUI C / NON D$t$),
  ('19ef5eec-efde-5239-924f-43d0d388e1f0'::uuid, $t$Je peux encore tourner à gauche — OUI A / NON B$t$),
  ('c52c5ace-95d4-5610-92d8-c7ba61b32470'::uuid, $t$A la prochaine intersection,
• je passerai avant les voitures venant de droite — OUI A / NON B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('fac21089-d5b2-5dc2-bed1-527f0474246e'::uuid, $t$• Je ralentis — OUI A / NON B
• Je vais rencontrer un endroit fréquenté
par des enfants — OUI C / NON D$t$),
  ('7f897d6d-7453-561b-8614-3d273bde100c'::uuid, $t$• Je dois marquer un temps d'arrêt
au niveau du signal — OUI A / NON B
• Si une voiture arrive ici sur la voie de gauche,
je passe avant — OUI C / NON D$t$),
  ('e830e844-9b9e-5664-a2fd-75deb992ac1c'::uuid, $t$Je peux rouler :
• à 30 km/h — OUI A / NON B
• à 40 km/h — OUI C / NON D$t$),
  ('5384dd9b-e6f9-5fa6-90bc-846dd05eccb5'::uuid, $t$Sur cet accotement stabilisé, je peux stationner :
- devant le signal — A
ou bien
- immédiatement derrière le signal — B$t$),
  ('1e089428-58a9-5fd1-baf7-b8ba3566e2b9'::uuid, $t$Je vais rencontrer un passage à niveau :
- à 50 m — A
ou bien
- à 150 m — B
- avec barrières — C
ou bien
- sans barrières — D$t$),
  ('a28a618b-5c7c-5b13-9f1d-ce262bd0a2d0'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('80daa7a9-e996-5037-b7f4-458903002fa8'::uuid, $t$- Je m'arrête — A
ou bien
- Je passe — B$t$),
  ('8ae2ab5a-0d7f-5d5f-89c1-bc9beb588dcf'::uuid, $t$Je passe avant la voiture de droite — OUI A / NON B$t$),
  ('076f2ad8-e9d9-5a4a-8294-a14597b78ae2'::uuid, $t$Je passe avant le piéton — OUI A / NON B$t$),
  ('01647736-d297-5f17-aa29-5ae61d675abb'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('47cec0e0-d6e5-593a-86b5-02a467cb78c6'::uuid, $t$• Ce signal indique un passage pour piétons — OUI A / NON B
• Je ralentis — OUI C / NON D$t$),
  ('c6eadf17-e2ec-5d41-a779-f0f53f8f9a87'::uuid, $t$En marche normale, je suis bien placé — OUI A / NON B$t$),
  ('642ff220-22d0-5dd0-8791-0451f250ea23'::uuid, $t$Ces signaux indiquent :
• une chaussée rétrécie — OUI A / NON B
• une rue à sens unique — OUI C / NON D$t$),
  ('0d22c5fc-36c5-5bcf-9043-5c0c32013df9'::uuid, $t$Je peux prendre la voie de droite — OUI A / NON B$t$),
  ('88495853-6ba9-5b5a-846b-f84d6b0781cf'::uuid, $t$Sur cette autoroute, je peux m'arrêter
à droite de la ligne blanche :
• si ma voiture est en panne — OUI A / NON B
• pour regarder la carte routière — OUI C / NON D$t$),
  ('6800465a-a010-55ee-b09d-fc226a83ee9d'::uuid, $t$Je suis bien placé pour aller tout droit — OUI A / NON B$t$),
  ('fec8544e-39b8-5a74-82df-073a2a5fbe05'::uuid, $t$Je peux tourner à droite — OUI A / NON B
Je peux tourner à gauche — OUI C / NON D$t$),
  ('823c63b2-a9f3-5703-8a04-a5ab3650be79'::uuid, $t$• Je peux stationner le long du trottoir — OUI A / NON B
• Je peux m'arrêter le long du trottoir — OUI C / NON D$t$),
  ('d4a28593-eda2-59fd-a75c-1c8e8d88579c'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('ed656e5b-965e-5f53-bab3-c8e2d1dc3193'::uuid, $t$- Je dépasse les deux véhicules — A
ou bien
- Je me rabats derrière le camion — B$t$),
  ('66c39c6b-1363-535a-b0b7-adca7266b1b4'::uuid, $t$Je passe avant la voiture de gauche — OUI A / NON B$t$),
  ('88fa703f-0265-55f2-9fe7-4a05b7439cbd'::uuid, $t$Pour tourner à gauche,
• je passe avant la voiture blanche — OUI A / NON B
• je passe avant la voiture rouge — OUI C / NON D$t$),
  ('a50dbcca-6ce9-52de-add0-ac25ae31403f'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('29744185-c82d-5670-8803-33bb4bb5fc68'::uuid, $t$Je peux rouler :
• en feux de position — OUI A / NON B
• en feux de croisement — OUI C / NON D$t$),
  ('6e61c518-3dc3-5ad6-b137-cb2980b86e95'::uuid, $t$Je suis en stationnement :
Je peux partir tout de suite — OUI A / NON B$t$),
  ('6f66fcdb-7238-5cdb-94a8-0813d222617b'::uuid, $t$Ce signal indique :
• une route prioritaire — OUI A / NON B
• une interdiction de stationner — OUI C / NON D$t$),
  ('03fa039f-b7b1-5591-9fe0-c042528559eb'::uuid, $t$Je peux faire demi-tour — OUI A / NON B$t$),
  ('4d29150f-dbe7-52d2-b3b6-f578765af2db'::uuid, $t$• Je dois marquer un temps d'arrêt au niveau
de ce signal — OUI A / NON B
• Si une voiture arrive ici, sur ma gauche,
je passe avant — OUI C / NON D$t$),
  ('9d7f4351-7a11-5c05-91ee-28976e4648d6'::uuid, $t$Ce signal annonce
un passage à niveau automatique — OUI A / NON B$t$),
  ('702d3765-4570-5caa-a19e-a3d7a3ec89e0'::uuid, $t$• La longueur du passage est de 3,70 mètres — OUI A / NON B
• La hauteur du passage est de 3,70 mètres — OUI C / NON D$t$),
  ('a7c34b91-ca59-5121-b747-b8727236c0eb'::uuid, $t$Ces signaux indiquent :
• une chaussée à sens unique — OUI A / NON B
• une intersection — OUI C / NON D$t$),
  ('14f227b4-484d-50fb-b94f-cd5675d26344'::uuid, $t$Ces balises indiquent :
• la position de l'intersection — OUI A / NON B
• la priorité à droite — OUI C / NON D$t$),
  ('677c3d4b-2a0f-5719-a74a-a78047339743'::uuid, $t$En marche normale, je suis bien placé — OUI A / NON B$t$),
  ('9b7233e4-187d-57a9-baaa-ec7509480bf6'::uuid, $t$Je roule à 50 km/h, je dépasse — OUI A / NON B$t$),
  ('eeebaea7-0470-5eae-bdc7-25cc6c34813b'::uuid, $t$Je suis bien placé pour stationner ici — OUI A / NON B$t$),
  ('caa1aeb8-e8d6-50f9-b3a4-c99090742cb0'::uuid, $t$Je peux rouler :
• sans feux — OUI A / NON B
• en feux de croisement — OUI C / NON D$t$),
  ('e577db1d-e461-549f-a5d1-55c78dfa5afd'::uuid, $t$Je passe — OUI A / NON B$t$),
  ('5c4ede92-f944-5c3c-90a7-9b2976af44b7'::uuid, $t$Je dois rouler :
• en feux de position — OUI A / NON B
• en feux de croisement — OUI C / NON D$t$),
  ('45d9ceef-5ad8-5b08-a5e2-b71504f0e3bb'::uuid, $t$Derrière la camionnette,
• je peux m'arrêter — OUI A / NON B
• je peux stationner — OUI C / NON D$t$),
  ('80c99e7c-bcea-5f30-95db-30492207ea87'::uuid, $t$La signalisation indique :
• une rue barrée à 40 m — OUI A / NON B
• une interdiction de s'arrêter — OUI C / NON D$t$),
  ('e373a406-2ae6-5850-9804-6c7495297177'::uuid, $t$Pour tourner à gauche,
je passe avant les voitures qui arrivent en face — OUI A / NON B$t$),
  ('405031a7-1efd-5b12-9462-260bc6b1ed0e'::uuid, $t$A la prochaine intersection,
• je passerai avant les voitures venant de droite — OUI A / NON B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('0e66af36-f6e1-5580-bc17-7203b40ebbc0'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('c081d91a-b195-5432-9ca8-7c014c380455'::uuid, $t$Ce signal indique :
• des travaux — OUI A / NON B
• un obstacle — OUI C / NON D$t$),
  ('9c056124-94ee-5239-8cdb-5f42ecd4da77'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('1ddc9bc2-b64c-5264-8321-9a9ba8e673ba'::uuid, $t$Je dépasse le camion — OUI A / NON B$t$),
  ('10aaf0ba-5609-5cd5-ad4e-cd9a46bc6442'::uuid, $t$Je suis bien placé pour tourner à gauche — OUI A / NON B$t$),
  ('a5317ff1-36ca-53c5-a1d7-78a85a9b9a25'::uuid, $t$Pour aller tout droit,
• je passe avant la voiture orange — OUI A / NON B
• je passe avant la voiture jaune — OUI C / NON D$t$),
  ('5658fd2f-7af8-50d6-ae5c-34c192d2b091'::uuid, $t$Dans cette rue, je peux faire demi-tour — OUI A / NON B$t$),
  ('89f2dccc-4c95-56bd-a97f-91d2695c97da'::uuid, $t$J'arrive le premier sur les lieux d'un accident
et il y a des blessés :
• je peux leur donner à boire de l'eau — OUI A / NON B
• je passe sans m'arrêter — OUI C / NON D$t$),
  ('3f710bec-a4ee-5866-a7dd-5f93ce759926'::uuid, $t$Ce signal indique :
• une route prioritaire — OUI A / NON B
• une interdiction de stationner — OUI C / NON D$t$),
  ('dae3e51e-9ea2-539a-abcd-050fd1dcbae8'::uuid, $t$Pour aller tout droit,
• je m'arrête : - au niveau du signal — A
ou bien
- au niveau de la bande blanche — B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('9982cfdd-ef46-5005-b5ef-0cdaf2c8f723'::uuid, $t$• Je passerai avant les voitures venant de droite — OUI A / NON B
• Je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('3b3c4e23-9805-5879-80c2-8458f63ea9c8'::uuid, $t$Je peux rouler à :
• 30 km/h — OUI A / NON B
• 50 km/h — OUI C / NON D$t$),
  ('ff0ed41e-caf5-5cc6-91d6-e6cae4b8b5a7'::uuid, $t$- Je tourne à droite — A
ou bien
- Je vais tout droit — B$t$),
  ('adea7d49-69c5-5cd0-ade8-90a605bfc632'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('0d77a543-67b0-58c1-acbd-789c620e586f'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('7a68fd75-a5b2-565c-9a42-48c803c3be62'::uuid, $t$Je dépasse le camion — OUI A / NON B$t$),
  ('40218200-1842-5613-8e7e-a2751c642b0c'::uuid, $t$Ce signal indique :
• un tonnage limité — OUI A / NON B
• une hauteur limitée — OUI C / NON D$t$),
  ('69fd3f88-1347-5726-b569-993c991b2d2b'::uuid, $t$Je peux tourner à gauche avant le rond-point — OUI A / NON B$t$),
  ('9fba79c0-4af1-5c6f-b25c-2f773ca91b6b'::uuid, $t$J'ai le droit de stationner
derrière la camionnette — OUI A / NON B$t$),
  ('ce7e3fc6-517b-5c13-9642-51dd3e6b4216'::uuid, $t$- Je reste sur cette voie — A
ou bien
- Je roule à droite dès que possible — B$t$),
  ('8fbe0283-5351-5ce8-b927-b9cf8fbd3ffd'::uuid, $t$Pour tourner à gauche,
• je passe avant la voiture jaune — OUI A / NON B
• je passe avant la voiture orange — OUI C / NON D$t$),
  ('e0606972-f018-5885-a4cb-8b301995774b'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('2c95262b-dc11-55a6-a75f-55693fd5a08b'::uuid, $t$En marche normale, je suis bien placé — OUI A / NON B$t$),
  ('20c6b8c4-d9cb-5e48-9eec-12098c73795d'::uuid, $t$• Je ralentis — OUI A / NON B
• Je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('ac2c87c3-c9fe-5126-b233-6216a619e2f2'::uuid, $t$Je passe avant la camionnette — OUI A / NON B$t$),
  ('27129b88-331d-52dc-babb-722a04d9cd4e'::uuid, $t$Ce signal indique :
• un virage dangereux — OUI A / NON B
• une chaussée glissante — OUI C / NON D$t$),
  ('d4030578-ef02-55a9-8524-f3a7e2499888'::uuid, $t$Je passe avant la voiture blanche — OUI A / NON B$t$),
  ('fa3c625f-3df9-5445-9c3a-19c9e3764654'::uuid, $t$Ce signal indique :
• une déviation de la circulation — OUI A / NON B
• un virage dangereux — OUI C / NON D$t$),
  ('45c7413b-9537-5f45-8ab4-62cc3bd81995'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('388fdbcc-a3f1-5326-b3f8-30711bbcd1a9'::uuid, $t$Pour tourner à gauche, je suis bien placé — OUI A / NON B$t$),
  ('faf41794-b517-58f7-a6fc-1470387fb5ee'::uuid, $t$A ce feu jaune clignotant,
• je ralentis — OUI A / NON B
• je m'arrête — OUI C / NON D$t$),
  ('e31bc62a-ffeb-516b-bec1-39d081514eee'::uuid, $t$Si j'ai bu de l'alcool,
je conduis mieux — OUI A / NON B$t$),
  ('b26ab2d4-ff33-5aeb-b65d-238e02f69e07'::uuid, $t$Si ma voiture est très chargée,
je dois gonfler davantage mes pneus — OUI A / NON B$t$),
  ('26a01a0a-0547-5d49-af9f-6b545f85dcfa'::uuid, $t$Ce signal indique :
• une route prioritaire — OUI A / NON B
• une interdiction de stationner — OUI C / NON D$t$),
  ('148fa4b9-a4ea-5cc1-9698-bb0c85bc3bb0'::uuid, $t$Pour aller tout droit,
• je m'arrête : - au niveau du signal — A
ou bien
- au niveau de la bande blanche — B
• je passerai avant les voitures venant de gauche — OUI C / NON D$t$),
  ('16e15126-4ce6-5311-8b27-6fc13390019d'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('0036356d-e641-5c8a-b79e-85892c1709ea'::uuid, $t$• Je ralentis — OUI A / NON B
• Je passerai avant les voitures venant de droite — OUI C / NON D$t$),
  ('83d462f2-895a-56da-97c6-5f66da605c70'::uuid, $t$Pour tourner à gauche, je passe avant le camion — OUI A / NON B$t$),
  ('f4a7e64d-55dd-5af1-9b45-7d6c2b45e832'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('b1df3aee-9228-5ea3-82a0-0d11353e07c4'::uuid, $t$En ville, la nuit,
je dois mettre ma ceinture de sécurité — OUI A / NON B$t$),
  ('ba029147-db38-52dd-acc6-f7c8add0eaf9'::uuid, $t$Pour tourner à droite, je dois m'arrêter — OUI A / NON B$t$),
  ('e82bbdf2-b259-5023-8c53-63eb0e9656b9'::uuid, $t$Ce véhicule a annoncé son approche,
je passe avant lui — OUI A / NON B$t$),
  ('03b4df88-be9e-5ad3-ac33-4d76f9428025'::uuid, $t$Je passe avant les piétons — OUI A / NON B$t$),
  ('751ee606-b78a-545b-9ad6-4f1f96d82db0'::uuid, $t$Je peux rouler à droite de la ligne blanche — OUI A / NON B$t$),
  ('05732f3a-be81-55d0-a2ba-c9bdda26cc91'::uuid, $t$A 400 mètres, ce sera :
- l'entrée de l'autoroute — A
ou bien
- la sortie de l'autoroute — B$t$),
  ('bf6c9c23-008b-57e4-a7ca-fbbde9920ada'::uuid, $t$Je peux rouler :
• en feux de route — OUI A / NON B
• en feux de croisement — OUI C / NON D$t$),
  ('251e2d62-a6fd-56af-80be-80463b7e7cf6'::uuid, $t$Je suis bien placé pour :
• tourner à gauche — OUI A / NON B
• reprendre la voie de droite — OUI C / NON D$t$),
  ('470df21c-399d-55e6-b9f8-3c91c63debd4'::uuid, $t$Je peux stationner sur cette chaussée — OUI A / NON B$t$),
  ('4cc5ec3f-9d52-5669-be48-ab0ae10e0a19'::uuid, $t$Ces balises indiquent :
• une intersection — OUI A / NON B
• un virage — OUI C / NON D$t$),
  ('2e070cf5-943e-5b0c-a3d7-05f9696e0b15'::uuid, $t$Je dois rouler :
• en feux de position — OUI A / NON B
• en feux de croisement — OUI C / NON D$t$),
  ('7b9a4bae-4cb9-5f44-9017-8fd99da71dc7'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('736bf62f-7f81-5718-ac54-493e247063fd'::uuid, $t$Dans cette rue, la hauteur du véhicule
avec son chargement est limitée à 2,60 m — OUI A / NON B$t$),
  ('3c3c551c-ba85-5166-bf15-8582cf6d7681'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('f7dbd8bc-6cf3-5fcf-8e2a-5c9d39fadd79'::uuid, $t$Je dépasse — OUI A / NON B$t$),
  ('539ecebd-00e7-588a-9123-6f71367035c1'::uuid, $t$L'accotement est stabilisé, je peux stationner — OUI A / NON B$t$),
  ('9e2133ff-a95b-5f29-ba07-321e10d965c0'::uuid, $t$Derrière le véhicule vert, je peux m'arrêter — OUI A / NON B$t$),
  ('14bf32e6-5373-5b2d-945d-8a6e0b0d9abf'::uuid, $t$Pour tourner à gauche,
• je passe avant la voiture orange — OUI A / NON B
• je passe avant la voiture jaune — OUI C / NON D$t$),
  ('21368b25-12d8-5f8d-b489-81bad744199b'::uuid, $t$La circulation est en files ininterrompues
et la file de droite avance plus vite.
Je peux la prendre — OUI A / NON B$t$)
) as v(id, t) where q.id = v.id and q.statement_text = '';

-- Énoncé de chaque diapositive : le seul texte présent dans les fichiers PDF est leur titre
update public.quizzes z set statement_text = v.t from (values
  ('10cc5eb2-ae11-570f-a734-8b05cdb061cc'::uuid, $t$SERIE DE TEST
diappo 5$t$),
  ('9499fe07-f2eb-543e-8e3d-660566396f34'::uuid, $t$SERIE DE TEST
diappo 6$t$),
  ('1f05a40f-0cd3-56c2-b92d-003613e6d40f'::uuid, $t$SERIE DE TEST
diappo 7$t$),
  ('56497152-c5f0-5be6-a194-ee969b821183'::uuid, $t$SERIE DE TEST
diappo 8$t$),
  ('54bc6ef9-4def-5d2f-b531-eae67052af73'::uuid, $t$SERIE DE TEST
diappo 9$t$),
  ('70a9d329-1d40-5d87-b602-688bde18dbf0'::uuid, $t$SERIE DE TEST
diappo 10$t$),
  ('6c1bd7d6-2129-514e-b771-f4510e0a2879'::uuid, $t$SERIE DE TEST
diappo 11$t$),
  ('e06bc618-2bbf-5676-ba11-5de14dcac2f0'::uuid, $t$SERIE DE TEST
diappo 12$t$)
) as v(id, t) where z.id = v.id and z.statement_text = '';

create or replace function public.get_quiz(p_quiz uuid) returns jsonb language plpgsql security definer set search_path = public as $$
declare qz public.quizzes; res jsonb;
begin
  if auth.uid() is null then raise exception 'Connexion requise'; end if;
  select * into qz from public.quizzes where id = p_quiz and (status = 'published' or public.is_admin());
  if not found then raise exception 'Contenu introuvable ou non publié'; end if;
  select jsonb_build_object('id',qz.id,'kind',qz.kind,'title',qz.title,'intro_text',qz.intro_text,'outro_text',qz.outro_text,'duration_min',qz.duration_min,'pass_score',qz.pass_score,'slide_no',qz.slide_no,'statement_text',qz.statement_text,
    'intro_audio',(select path from public.media where id = qz.intro_audio_id),'outro_audio',(select path from public.media where id = qz.outro_audio_id),
    'questions', coalesce((select jsonb_agg(public.q_json(q) order by qq.position) from public.quiz_questions qq join public.questions q on q.id = qq.question_id where qq.quiz_id = qz.id),'[]'::jsonb)) into res;
  return res;
end $$;

-- S'entraîner : ordre d'origine (diapositive puis numéro ; banque par création), plus de tirage au hasard
alter table public.practice_sessions add column if not exists rid text;
create unique index if not exists practice_rid_uidx on public.practice_sessions (user_id, rid) where rid is not null;
drop function if exists public.start_practice(text, int, text, int);
drop function if exists public.start_practice(text, int, text, int, int);
create or replace function public.start_practice(p_source text default 'mix', p_slide int default null, p_category text default null, p_count int default 20, p_from int default 1, p_rid text default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare ids uuid[]; sid uuid; intro text; s record;
begin
  if auth.uid() is null then raise exception 'Connexion requise'; end if;
  -- Même requête (même identifiant) = même séance : un rechargement de page ne crée pas de séance en double
  if p_rid is not null then
    select * into s from public.practice_sessions where user_id = auth.uid() and rid = p_rid;
    if found then ids := s.question_ids; sid := s.id; end if;
  end if;
  if sid is null then
    p_count := greatest(1, least(coalesce(p_count, 20), 200));
    ids := array(select q.id from public.questions q
      left join (select qq.question_id, z.slide_no, qq.position from public.quiz_questions qq join public.quizzes z on z.id = qq.quiz_id where z.slide_no is not null and z.status = 'published') sl on sl.question_id = q.id
      where ((p_source in ('mix','bank') and q.kind = 'bank' and (p_category is null or q.category = p_category))
          or (p_source in ('mix','slides') and q.kind = 'slide' and sl.slide_no is not null)
          or (p_source = 'slide' and q.kind = 'slide' and sl.slide_no = p_slide))
        and exists (select 1 from public.question_options o where o.question_id = q.id and o.is_correct)
      order by sl.slide_no nulls last, sl.position nulls last, q.created_at, q.id
      limit p_count offset greatest(coalesce(p_from, 1) - 1, 0));
    if coalesce(array_length(ids, 1), 0) = 0 then raise exception 'Aucune question disponible pour ce choix'; end if;
    insert into public.practice_sessions(user_id, question_ids, source, rid) values (auth.uid(), ids, p_source, p_rid) returning id into sid;
  end if;
  if p_source = 'slide' then
    select (select m.path from public.media m where m.id = z.intro_audio_id) into intro from public.quizzes z where z.slide_no = p_slide and z.status = 'published';
  end if;
  return jsonb_build_object('session_id', sid, 'intro_audio', intro, 'questions', (select jsonb_agg(public.q_json(q) order by array_position(ids, q.id)) from public.questions q where q.id = any(ids)));
end $$;
revoke execute on function public.start_practice(text,int,text,int,int,text) from public, anon;
grant execute on function public.start_practice(text,int,text,int,int,text) to authenticated;
