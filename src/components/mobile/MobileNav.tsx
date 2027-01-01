'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Ico } from '@/components/Shell'
const T = [['Accueil','/eleve','home'],['Cours','/eleve/cours','book'],['S’entraîner','/eleve/s-entrainer','target'],['Résultats','/eleve/resultats','chart'],['Profil','/eleve/profil','users']]
export default function MobileNav() {
  const p = usePathname() ?? ''
  if (p.startsWith('/eleve/jouer') || p.startsWith('/eleve/s-entrainer/jouer')) return null
  return <nav className="mnav" aria-label="Navigation mobile">{T.map(([l,h,k]) => <Link key={h} href={h} className={(h === '/eleve' ? p === h : p.startsWith(h)) ? 'on' : ''}><Ico k={k} />{l}</Link>)}{!p.startsWith('/eleve/coach') && <Link href="/eleve/coach" className="mcoach" aria-label="Mon coach">💬</Link>}</nav>
}
