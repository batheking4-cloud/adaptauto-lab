export const SLOTS: [string, string, string][] = [
  ['fond', 'Accueil : grand fond', '2400 × 1400'], ['accueil', 'Accueil : image du panneau', '1600 × 800'],
  ['moto', 'Permis A', '1200 × 750'], ['voiture', 'Permis B', '1200 × 750'], ['camion', 'Permis C', '1200 × 750'], ['simulateur', 'Simulateur', '1200 × 750'], ['commandes-adaptees', 'Adaptation', '1200 × 750'], ['atelier', 'Mécanique', '1200 × 750'],
  ['ecran-1', 'Capture : accueil élève', '1170 × 2000'], ['ecran-2', 'Capture : menu des cours', '1170 × 2000'], ['ecran-3', 'Capture : mini quiz', '1170 × 2000'], ['ecran-4', 'Capture : résultats', '1170 × 2000']]
export const STATIC: [string, string, string][] = [['/logo.png', 'logo', 'Logo principal'], ['/logo-rond.png', 'logo-rond', 'Logo rond'], ...['front34', 'side', 'front', 'rear34', 'rear'].map(v => [`/eos/${v}.webp`, `eos-${v}`, `EOS : ${v}`] as [string, string, string])]
SLOTS.push(...STATIC.map(([, k, l]) => [k, l, k.startsWith('logo') ? '800 × 800, PNG transparent' : '1600 × 900, fond transparent'] as [string, string, string]), ['connexion', 'Connexion : illustration', '1200 × 1400'])
export const slotCss = (base: string) => SLOTS.filter(s => !s[0].startsWith('ecran')).map(([k]) => k === 'fond'
  ? `.gx-hero::before{background-image:url("${base}/slots/fond"),url(/photos/fond.jpg),linear-gradient(160deg,#d2d2d7,#efe6dc)}`
  : `.gx-ph[data-ph="${k}"]::after{background-image:url("${base}/slots/${k}"),url(/photos/${k}.jpg)}`).join('')
