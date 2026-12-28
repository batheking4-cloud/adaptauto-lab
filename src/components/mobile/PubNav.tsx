'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const T = [['Accueil', '/', '🏠'], ['Adaptation', '/adaptation', '♿'], ['Véhicule', '/vehicule', '🚗'], ['Simulateurs', '/simulateurs', '🎮'], ['Connexion', '/login', '👤']]
export default function PubNav() {
  const p = usePathname() ?? ''
  if (!['/adaptation', '/vehicule', '/simulateurs'].some(x => p.startsWith(x))) return null
  return <nav className="m-pubnav" aria-label="Navigation mobile">{T.map(([l, h, i]) => <Link key={h} href={h} className={h !== '/' && p.startsWith(h) ? 'on' : ''}><span aria-hidden="true">{i}</span>{l}</Link>)}</nav>
}
