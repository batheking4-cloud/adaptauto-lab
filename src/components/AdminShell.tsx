'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import Avatar from './Avatar'
import AIco from './AIco'
import './admin.css'
export type Alertes = { adaptation: number; simulateurs: number }
// Menu de l’administration : [titre du groupe, pages]. Toutes les pages existantes y figurent.
const GROUPES: [string, [string, string, string][]][] = [
  ['Accueil', [['Tableau de bord', '/admin', 'home']]],
  ['Formation', [['Élèves', '/admin/eleves', 'users'], ['Cours', '/admin/cours', 'book'], ['Examens', '/admin/q/examens', 'check'], ['Examen écrit', '/admin/diapositives', 'file'], ['MIXAGE', '/admin/mixage', 'son']]],
  ['Services', [['Gestion adaptation', '/admin/adaptation', 'access'], ['Simulateurs', '/admin/simulateurs', 'wheel'], ['AutoBot', '/admin/autobot', 'bot']]],
  ['Site web', [['Constructeur de site', '/admin/constructeur', 'blocs'], ['Textes de l’accueil', '/admin/textes', 'texte'], ['Contenus accueil', '/admin/contenus', 'file'], ['Photos et médias', '/admin/photos', 'image'], ['Site public', '/admin/site', 'globe'], ['Showroom véhicule', '/admin/vehicule', 'car']]],
  ['Système', [['Apparence et couleurs', '/admin/apparence', 'palette'], ['Réglages', '/admin/reglages', 'sliders'], ['Personnaliser', '/admin/personnaliser', 'sliders']]],
]
export default function AdminShell({ name, avatar, alertes, children }: { name: string; avatar: string | null; alertes?: Alertes; children: React.ReactNode }) {
  const p = usePathname() ?? ''
  const [mini, setMini] = useState(false), [cloche, setCloche] = useState(false)
  useEffect(() => { try { setMini(localStorage.getItem('menu-admin') === 'mini') } catch {} }, [])
  useEffect(() => setCloche(false), [p])
  const plier = () => { setMini(!mini); try { localStorage.setItem('menu-admin', mini ? '' : 'mini') } catch {} }
  const na = alertes?.adaptation ?? 0, ns = alertes?.simulateurs ?? 0, total = na + ns
  return (<div className={`shell admin${mini ? ' mini' : ''}`}>
    <aside className="rail" aria-label="Navigation principale">
      <div className="ad-marque"><Link href="/admin" aria-label="Tableau de bord AUTO’NOMIE"><Logo round height={34} /><span><em>Auto’</em>Nomie</span></Link>
        <button type="button" className="ad-plier" onClick={plier} aria-expanded={!mini} aria-label={mini ? 'Agrandir le menu' : 'Réduire le menu'}><AIco k="chevron" size={16} /></button></div>
      <nav>{GROUPES.map(([g, pages], n) => [<small key={g} className="navgrp">{g}</small>, ...pages.map(([l, h, k]) => {
        const on = h === '/admin' ? p === h : p.startsWith(h), nb = h === '/admin/adaptation' ? na : h === '/admin/simulateurs' ? ns : 0
        return <Link key={h} href={h} className={`ric lbl${on ? ' on' : ''}`} title={l} aria-current={on ? 'page' : undefined}><AIco k={k} /><span>{l}</span>{nb > 0 && <i className="ad-nb">{nb}</i>}</Link>
      })])}</nav>
      <div className="ad-bas">
        <Link href="/" className="ric lbl" title="Site d’accueil"><AIco k="globe" /><span>Site d’accueil</span></Link>
        <form action="/auth/signout" method="post"><button className="ric lbl" title="Se déconnecter"><AIco k="out" /><span>Se déconnecter</span></button></form>
      </div>
    </aside>
    <div className="shell-main">
      <header className="ad-haut">
        <Link href="/admin" className="ad-logo-m" aria-label="Tableau de bord"><Logo round height={38} /></Link>
        <form action="/admin/eleves" className="ad-cherche" role="search"><AIco k="search" size={18} /><input name="q" placeholder="Rechercher un élève (nom ou numéro)…" aria-label="Rechercher un élève" /></form>
        <Link href="/" className="ad-rond ad-site" aria-label="Voir le site" title="Voir le site"><AIco k="globe" /></Link>
        <div className="ad-cloche"><button type="button" className="ad-rond" onClick={() => setCloche(!cloche)} aria-expanded={cloche} aria-label={`Demandes nouvelles : ${total}`}><AIco k="cloche" />{total > 0 && <i className="ad-nb">{total}</i>}</button>
          {cloche && <div className="ad-pop"><b>Demandes nouvelles</b><Link href="/admin/adaptation">Adaptation<span>{na}</span></Link><Link href="/admin/simulateurs">Simulateurs<span>{ns}</span></Link></div>}</div>
        <div className="ad-moi"><Avatar path={avatar} name={name} size={38} /><span><b>{name}</b><small>Administrateur</small></span></div>
      </header>
      <div className="ad-page">{children}</div>
    </div></div>)
}
