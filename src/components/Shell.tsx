'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import Avatar from './Avatar'
const P: Record<string, React.ReactNode> = {
  home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>, book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>,
  exam: <><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="1" /><path d="m9 14 2 2 4-4" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>, chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  redo: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>, users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M17 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>, mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  sliders: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  out: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
}
export const Ico = ({ k, size = 22 }: { k: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[k]}</svg>
const STUDENT: [string, string, string][] = [['Accueil', '/eleve', 'home'], ['Cours', '/eleve/cours', 'book'], ['Examen blanc', '/eleve/examen-ecrit', 'exam'], ['S’entraîner', '/eleve/s-entrainer', 'target'], ['Résultats', '/eleve/resultats', 'chart'], ['Mes erreurs', '/eleve/erreurs', 'redo']]
const ADMIN: [string, string, string][] = [['Tableau de bord', '/admin', 'home'], ['Élèves', '/admin/eleves', 'users'], ['Constructeur de site', '/admin/constructeur', 'exam'], ['Gestion adaptation', '/admin/adaptation', 'globe'], ['AutoBot', '/admin/autobot', 'mic'], ['Simulateurs', '/admin/simulateurs', 'globe'], ['Textes de l’accueil', '/admin/textes', 'file'], ['Examens', '/admin/q/examens', 'exam'], ['Cours', '/admin/cours', 'book'], ['Examen écrit', '/admin/diapositives', 'file'], ['MIXAGE', '/admin/mixage', 'mic'], ['Photos et médias', '/admin/photos', 'file'], ['Site public', '/admin/site', 'globe'],['Contenus accueil', '/admin/contenus', 'file'], ['Apparence et couleurs', '/admin/apparence', 'sliders'],  ['Réglages', '/admin/reglages', 'sliders'], ['Showroom véhicule', '/admin/vehicule', 'globe'], ['Personnaliser', '/admin/personnaliser', 'sliders']]
export default function Shell({ role, name, avatar, children }: { role: 'admin' | 'student'; name: string; avatar: string | null; children: React.ReactNode }) {
  const p = usePathname() ?? ''
  const [shut, setShut] = useState(false)
  if (p.startsWith('/eleve/jouer') || p.startsWith('/eleve/erreurs') || p.startsWith('/eleve/s-entrainer/jouer')) return <>{children}</>
  const items = role === 'admin' ? ADMIN : STUDENT, home = items[0][1]
  return (<div className={`shell${role === 'admin' ? ' admin' : ''}`}>
    <aside className={shut ? 'rail shut' : 'rail'} onClick={e => { if ((e.target as Element).closest('a,button')) { setShut(true); (document.activeElement as HTMLElement | null)?.blur() } }} onMouseLeave={() => setShut(false)} aria-label="Navigation principale">
      <Link href={home} aria-label="Accueil AUTO’NOMIE"><Logo round height={48} /></Link>
      <nav>{items.map(([l, h, k], i) => { const on = i === 0 ? p === h : p.startsWith(h); const grp = role === 'admin' ? ({ '/admin/eleves': 'Formation', '/admin/photos': 'Site web', '/admin/reglages': 'Système' } as Record<string, string>)[h] : ''; return [grp && <small key={grp} className="navgrp">{grp}</small>, <Link key={h} href={h} className={`ric lbl${on ? ' on' : ''}`} aria-label={l} aria-current={on ? 'page' : undefined}><Ico k={k} /><span>{l}</span></Link>] })}</nav>
      <Link href="/" className="ric lbl rail-out"><Ico k="globe" /><span>Site d’accueil</span></Link>
      <form action="/auth/signout" method="post" ><button className="ric lbl" aria-label="Se déconnecter"><Ico k="out" /><span>Se déconnecter</span></button></form>
    </aside>
    <div className="shell-main">
      <div className="topuser"><span style={{ textAlign: 'right' }}><b>{name}</b><small>{role === 'admin' ? 'Administrateur' : 'Élève'}</small></span><Avatar path={avatar} name={name} size={44} /></div>
      <div className="mtop"><Logo round height={38} /><span className="flex items-center gap-2"><Link href="/" className="back" aria-label="Site d’accueil"><Ico k="globe" size={16} />Accueil</Link><b className="text-sm">{name}</b><Avatar path={avatar} name={name} size={36} /></span></div>
      {children}
    </div></div>)
}
