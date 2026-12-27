export const MENU: [string, string][] = [['/admin/eleves', 'Élèves'], ['/admin/constructeur', 'Constructeur de site'], ['/admin/adaptation', 'Gestion adaptation'], ['/admin/autobot', 'AutoBot'], ['/admin/simulateurs', 'Simulateurs'], ['/admin/textes', 'Textes de l’accueil'], ['/admin/q/examens', 'Examens'], ['/admin/cours', 'Cours'], ['/admin/diapositives', 'Examen écrit'], ['/admin/mixage', 'MIXAGE'], ['/admin/photos', 'Photos et médias'], ['/admin/site', 'Site public'], ['/admin/contenus', 'Contenus accueil'], ['/admin/vehicule', 'Showroom véhicule'], ['/admin/apparence', 'Apparence et couleurs'], ['/admin/reglages', 'Réglages']]
export type Perso = { ordre: string[]; caches: string[]; fond: string; texte: string; arrondi: number }
export const PERSO: Perso = { ordre: MENU.map(m => m[0]), caches: [], fond: '', texte: '', arrondi: -1 }
const hex = (c: string) => /^#[0-9a-f]{6}$/i.test(c) ? c : ''
export function css(p: Perso) {
  // Seules les adresses connues entrent dans la feuille de style
  let s = '.rail nav{display:flex;flex-direction:column}'
  // L’ordre n’est imposé que si l’administrateur l’a changé : sinon le menu garde ses groupes
  const perso = p.ordre.join() !== PERSO.ordre.join() || p.caches.length > 0
  if (perso) s += 'html body .shell.admin .navgrp{display:none}'
  if (perso) p.ordre.forEach((h, i) => { if (MENU.some(m => m[0] === h)) s += `nav a[href="${h}"]{order:${i + 1}${p.caches.includes(h) ? ';display:none!important' : ''}}` })
  if (hex(p.fond)) s += `body{background:${p.fond}!important}`
  if (hex(p.texte)) s += `main h1,main h2{color:${p.texte}!important}`
  if (p.arrondi >= 0) s += `.card,.btn{border-radius:${Math.min(40, Number(p.arrondi) || 0)}px!important}`
  return s
}
