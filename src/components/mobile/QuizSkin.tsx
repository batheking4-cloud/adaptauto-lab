'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const H: Record<string, [string, string, string, string]> = {
  '/eleve/s-entrainer': ['Prêt pour un quiz ?', 'Entraînement du jour', 'Choisis ta série et roule.', '/eleve/erreurs'],
  '/eleve/cours': ['En route vers le code !', 'Tes leçons', 'Une leçon à la fois, à ton rythme.', '/eleve/s-entrainer'],
}
export default function QuizSkin() {
  const p = usePathname() ?? ''
  if (!/^\/eleve\/(s-entrainer|examen-ecrit|quiz|jouer|cours|erreurs|parcours|resultats)/.test(p)) return null
  const h = H[p]
  return <>
    <span className="m-quiz" hidden />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&display=swap" />
    {h && <header className="m-qhero"><h2>{h[0]}</h2><div>
      <p><b>{h[1]}</b>{h[2]}<Link href={h[3]}>{p.endsWith('cours') ? 'M’entraîner' : 'Revoir mes erreurs'}</Link></p>
      <span className="m-feu" aria-hidden="true"><i /><i /><i /></span><span className="m-panneau" aria-hidden="true">🛑</span><span className="m-auto" aria-hidden="true">🚗</span>
    </div></header>}
  </>
}
