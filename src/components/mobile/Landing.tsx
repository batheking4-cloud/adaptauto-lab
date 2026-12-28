'use client'
import Link from 'next/link'
import { useEffect } from 'react'
import InstallButton from './InstallButton'
export default function Landing() {
  useEffect(() => () => document.body.classList.remove('m-full'), [])
  const full = () => { document.body.classList.add('m-full'); setTimeout(() => scrollBy({ top: innerHeight * .9, behavior: 'smooth' }), 50) }
  return <div className="m-land">
    <header><img src="/logo-rond-d.png" alt="AUTO’NOMIE" width={52} height={52} />
      <details><summary aria-label="Menu">≡</summary><div>
        <Link href="/adaptation">Adaptation</Link><Link href="/vehicule">Le véhicule</Link><Link href="/simulateurs">Simulateurs</Link><Link href="/login">Se connecter</Link>
        <a href="tel:+221772846335">Appeler le 77 284 63 35</a><button type="button" onClick={full}>Voir tout le site</button></div></details></header>
    <p>Auto-école à Pikine : apprenez le code et la conduite.</p>
    <h1>Prenez la route en <em>autonomie</em></h1>
    <div className="m-photo" />
    <Link href="/login" className="m-go"><i aria-hidden="true">→</i><span>Commencer<small>Accéder à mon espace élève</small></span></Link>
    <InstallButton />
    <button type="button" onClick={full}>Voir tout le site</button>
  </div>
}
