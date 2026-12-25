'use client'
import './cms.css'
import type { Config } from '@puckeditor/core'
import Media from './Media'
import { useContext } from 'react'
import Home from '@/components/v1/Home'
import { Donnees } from './contexte'
import { SECTIONS } from './accueil'
function SectionAccueil({ p }: { p: any }) {
  const d = useContext(Donnees)
  return d ? <Home {...d} seul={p.section} o={p} /> : <div className="cms-vide">Section de l’accueil : à placer sur la page « accueil ».</div>
}
function Fenetre({ p }: { p: any }) {
  return <><button type="button" className="cms-btn" onClick={e => (e.currentTarget.nextElementSibling as HTMLDialogElement).showModal()}>{p.bouton}</button><dialog className="cms-dlg"><h2>{p.titre}</h2><p>{p.texte}</p><form method="dialog"><button className="cms-btn">Fermer</button></form></dialog></>
}
const lien = (h = '') => /^(\/(?!\/)|#|https:\/\/|tel:|mailto:)/.test(h) ? h : '#'
const text = (label: string) => ({ type: 'text' as const, label, contentEditable: true })
const area = (label: string) => ({ type: 'textarea' as const, label, contentEditable: true })
const image = (label: string) => ({ type: 'custom' as const, label, render: ({ value, onChange }: any) => <Media value={value} onChange={onChange} /> })
const choix = (label: string, o: [string, any][]) => ({ type: 'select' as const, label, options: o.map(([l, value]) => ({ label: l, value })) })
const num = (label: string, max: number) => ({ type: 'number' as const, label, min: 0, max })
const couleur = (label: string) => ({ type: 'custom' as const, label, render: ({ value, onChange }: any) => <div><b>{label}</b><br /><input type="color" value={value || '#000000'} onChange={e => onChange(e.target.value)} /> <button type="button" onClick={() => onChange('')}>Par défaut</button></div> })
const styleFields = {
  fond: couleur('Couleur de fond'), fond2: couleur('Second ton (dégradé)'), encre: couleur('Couleur du texte'), fondImage: image('Image de fond'),
  police: choix('Police', [['Moderne', 'system-ui'], ['Classique', 'Georgia, serif'], ['Arrondie', 'Trebuchet MS, sans-serif']]),
  align: choix('Alignement', [['Gauche', 'left'], ['Centre', 'center'], ['Droite', 'right']]),
  taille: num('Taille du titre, ordinateur (px)', 96), tailleM: num('Taille du titre, téléphone (px)', 60),
  marge: num('Espace intérieur, ordinateur (px)', 200), margeM: num('Espace intérieur, téléphone (px)', 100),
  arrondi: num('Arrondi (px)', 60), verre: choix('Effet verre et ombre', [['Non', ''], ['Oui', 'verre']]),
  anim: choix('Animation', [['Aucune', ''], ['Apparition', 'fade'], ['Montée', 'up'], ['Descente', 'down'], ['Zoom', 'zoom'], ['Flottement', 'float'], ['Soulèvement au survol', 'lift'], ['Apparition au défilement', 'reveal'], ['Image qui tourne au survol', 'spin']]),
  duree: num('Durée de l’animation (dixièmes de seconde)', 100),
  ecran: choix('Visible sur', [['Tous les écrans', ''], ['Ordinateur seulement', 'pc'], ['Téléphone seulement', 'tel']]),
}
const styleDef = { fond: '', fond2: '', encre: '', fondImage: '', police: 'system-ui', align: 'left', taille: 40, tailleM: 28, marge: 48, margeM: 24, arrondi: 0, verre: '', anim: '', duree: 8, ecran: '' }
const hex = (c: string) => /^#[0-9a-f]{6}$/i.test(c) ? c : ''
function Boite({ p, children, nu }: { p: any; children: React.ReactNode; nu?: boolean }) {
  const a = hex(p.fond), b = hex(p.fond2), img = /^https:\/\/[^"\\)]+$/.test(p.fondImage || '') ? `url("${p.fondImage}")` : ''
  return <section className={`${nu ? 'cms-nu' : 'cms-b'} ${p.verre} ${p.anim} ${p.ecran}`} style={{ backgroundColor: a || undefined, backgroundImage: img || (a && b ? `linear-gradient(135deg,${a},${b})` : undefined), color: hex(p.encre) || undefined, fontFamily: p.police, textAlign: p.align, borderRadius: p.arrondi, '--t': p.taille + 'px', '--tm': p.tailleM + 'px', '--m': p.marge + 'px', '--mm': p.margeM + 'px', '--d': (p.duree || 8) / 10 + 's' } as any}>{children}</section>
}
const bloc = (label: string, fields: any, defaults: any, body: (p: any) => React.ReactNode) => ({ label, fields: { ...fields, ...styleFields }, defaultProps: { ...styleDef, ...defaults }, render: (p: any) => <Boite p={p}>{body(p)}</Boite> })
const liste = (label: string, fields: any, resume: string) => ({ type: 'array' as const, label, arrayFields: fields, getItemSummary: (i: any) => (typeof i[resume] === 'string' && i[resume]) || label })
export const config: Config = {
  root: { fields: {} },
  components: {
    Accueil: { label: 'Section de l’accueil', fields: { section: choix('Section', SECTIONS.map(([v, l]) => [l, v])), titre: { type: 'text', label: 'Titre (vide = actuel)' }, texte: { type: 'textarea', label: 'Texte (vide = actuel)' }, image: image('Image (bannière, adaptation)'), fond: styleFields.fond, encre: styleFields.encre, anim: styleFields.anim, duree: styleFields.duree, ecran: styleFields.ecran }, defaultProps: { ...styleDef, police: '', marge: 0, margeM: 0, section: 'hero', titre: '', texte: '', image: '' }, render: (p: any) => <Boite p={{ ...p, align: undefined }} nu><SectionAccueil p={p} /></Boite> },
    Fenetre: bloc('Bouton avec fenêtre', { bouton: text('Bouton'), titre: { type: 'text', label: 'Titre de la fenêtre' }, texte: { type: 'textarea', label: 'Texte de la fenêtre' } }, { bouton: 'En savoir plus', titre: 'Titre', texte: 'Détails' }, p => <Fenetre p={p} />),
    Hero: bloc('Bannière', { titre: text('Titre'), texte: area('Texte'), bouton: text('Bouton'), href: { type: 'text', label: 'Lien du bouton' } }, { titre: 'Votre titre', texte: 'Votre texte', bouton: '', href: '', align: 'center', marge: 96 }, p => <><h1>{p.titre}</h1><p>{p.texte}</p>{p.bouton && <a className="cms-btn" href={lien(p.href)}>{p.bouton}</a>}</>),
    Texte: bloc('Texte', { titre: text('Titre'), texte: area('Texte') }, { titre: 'Titre', texte: 'Votre paragraphe' }, p => <><h2>{p.titre}</h2><p>{p.texte}</p></>),
    Image: bloc('Image', { src: image('Image'), alt: { type: 'text', label: 'Texte alternatif' }, legende: text('Légende'), hauteur: num('Hauteur (px, 0 = automatique)', 900), cadrage: choix('Cadrage', [['Centre', 'center'], ['Haut', 'top'], ['Bas', 'bottom'], ['Gauche', 'left'], ['Droite', 'right']]) }, { src: '', alt: '', legende: '', hauteur: 0, cadrage: 'center' }, p => <figure>{p.src ? <img src={p.src} alt={p.alt} style={{ height: p.hauteur || 'auto', objectPosition: p.cadrage }} /> : <div className="cms-vide">Choisissez une image</div>}<figcaption>{p.legende}</figcaption></figure>),
    Cartes: bloc('Cartes, tarifs, témoignages', { titre: text('Titre'), colonnes: num('Colonnes', 4), cartes: liste('Carte', { titre: { type: 'text' }, texte: { type: 'textarea' }, prix: { type: 'text' }, image: image('Image') }, 'titre') }, { titre: 'Nos offres', colonnes: 3, cartes: [{ titre: 'Permis B', texte: 'Description', prix: '' }] }, p => <><h2>{p.titre}</h2><div className="cms-grid" style={{ '--c': p.colonnes || 3 } as any}>{p.cartes?.map((c: any, i: number) => <article key={i}>{c.image && <img src={c.image} alt="" />}<h3>{c.titre}</h3><p>{c.texte}</p><strong>{c.prix}</strong></article>)}</div></>),
    Faq: bloc('Questions fréquentes', { titre: text('Titre'), questions: liste('Question', { q: { type: 'text' }, r: { type: 'textarea' } }, 'q') }, { titre: 'Questions fréquentes', questions: [{ q: 'Une question ?', r: 'La réponse.' }] }, p => <><h2>{p.titre}</h2>{p.questions?.map((x: any, i: number) => <details key={i}><summary>{x.q}</summary><p>{x.r}</p></details>)}</>),
  },
}
