export type Item = { id: string; titre: string; texte: string; photos?: string[]; pos?: string; vue?: string; on?: boolean; v?: string }
export type Showroom = { title: string; text: string; points: Item[]; panels: Item[]; specs: Item[]; gallery: Item[] }
export const VUES: Record<string, [string, string, string, string]> = { // libellé, orbite, cible, champ
  trois: ['Trois quarts', '215deg 76deg 90%', 'auto auto auto', '30deg'], avant: ['Avant', '180deg 82deg 90%', 'auto auto auto', '30deg'],
  cote: ['Latérale', '270deg 84deg 90%', 'auto auto auto', '30deg'], arriere: ['Arrière', '0deg 80deg 90%', 'auto auto auto', '30deg'],
  habitacle: ['Habitacle', '0deg 85deg 0.1m', '0m 1.15m 0.45m', '80deg'], bord: ['Tableau de bord', '0deg 75deg 0.1m', '0m 1.12m -0.15m', '60deg'],
}
const p = (id: string, titre: string, pos: string, vue: string, texte: string): Item => ({ id, titre, pos, vue, texte, photos: [] })
const i = (id: string, titre: string, texte: string): Item => ({ id, titre, texte, photos: [], on: true })
export const DEF: Showroom = {
  title: 'Volkswagen Jetta GLI 2025', text: 'Tournez autour de la berline, zoomez et touchez les points pour la découvrir.',
  points: [
    p('avant', 'Face avant', '0 0.55 -2.22', 'avant', 'Calandre, bouclier et logo de la berline.'),
    p('phares', 'Phares', '-0.65 0.72 -2.05', 'avant', 'Blocs optiques avant et signature lumineuse.'),
    p('roue', 'Roues', '-0.9 0.34 -1.27', 'cote', 'Jantes et pneumatiques. La pression et l’usure se contrôlent avant de rouler.'),
    p('porte', 'Portières', '-0.92 0.8 0.05', 'cote', 'Quatre portes pour accéder à l’habitacle.'),
    p('poste', 'Poste de conduite', '-0.4 1.05 -0.4', 'bord', 'Volant, compteurs et écran central.'),
    p('sieges', 'Sièges', '-0.4 0.95 0.3', 'habitacle', 'Réglez l’assise, le dossier et l’appuie-tête avant de démarrer.'),
    p('toit', 'Toit', '0 1.46 0.2', 'trois', 'Toit fixe de berline. L’équipement vitré de notre véhicule reste à confirmer.'),
    p('arriere', 'Arrière', '0 0.95 2.42', 'arriere', 'Feux arrière et coffre séparé.'),
  ],
  panels: [
    i('general', 'Présentation', 'La Jetta GLI est la version sportive de la berline compacte Jetta.'),
    i('design', 'Design extérieur', 'Berline à quatre portes avec coffre distinct.'),
    i('confort', 'Habitacle et confort', 'Cinq places dans la configuration constructeur.'),
    i('equip', 'Équipements', 'La liste des équipements de notre véhicule reste à confirmer.'),
  ],
  specs: [['Moteur', '2.0 TSI turbo essence'], ['Puissance', '228 ch (hp)'], ['Couple', '350 Nm'], ['Transmission', 'Traction avant'], ['Boîte', 'À confirmer (manuelle 6 ou DSG 7)'], ['Longueur', '4,75 m'], ['Largeur sans rétroviseurs', '1,80 m'], ['Hauteur', '1,46 m'], ['Empattement', '2,68 m'], ['Coffre', '399 L']].map(([titre, v], n) => ({ id: 's' + n, titre, texte: '', v })),
  gallery: ['Vue avant', 'Vue arrière', 'Vue latérale', 'Trois quarts', 'Habitacle', 'Tableau de bord', 'Coffre', 'Toit'].map((t, n) => i('g' + n, t, '')),
}
