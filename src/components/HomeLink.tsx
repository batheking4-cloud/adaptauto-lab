'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
// /login a déjà son propre « Retour au site »
const PAGES = ['/reset-password', '/lien-invalide', '/mot-de-passe-modifie']
export default function HomeLink() {
  return PAGES.includes(usePathname() ?? '') ? <Link href="/" className="homelink">← Site d’accueil</Link> : null
}
