'use client'
import { useEffect, useState } from 'react'
import Logo from '../Logo'
const LINKS: [string, string][] = [['Formations', '#formations'], ['Véhicule', '#vehicule'], ['Tarifs', '#tarifs'], ['S’inscrire', '#inscription'], ['Galerie', '#galerie'], ['Contact', '#contact']]
export default function SiteNav() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), [logged, setLogged] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { let off = false; import('@/lib/supabase/client').then(m => m.createClient().auth.getSession()).then(r => { if (!off && r.data.session) setLogged(true) }).catch(() => {}); return () => { off = true } }, [])
  return (<>
    <nav className={`sx-nav${solid || open ? ' solid' : ''}`} aria-label="Navigation du site">
      <a href="#top" className="sx-brand" aria-label="ADAPT’AUTO, accueil"><Logo round height={38} /><span>ADAPT’AUTO</span></a>
      <div className="sx-links">{LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
      <div className="sx-right">
        <a className="sx-mini hide-m" href="/connexion-admin">Admin</a>
        {logged ? <a className="sx-pill pri" href="/espace">Mon espace</a> : <><a className="sx-mini hide-m" href="/login">Connexion / Inscription</a><a className="sx-pill" href="/login">Espace élève</a></>}
        <button type="button" className="sx-burger" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}><i /><i /><i /></button>
      </div></nav>
    {open && <div className="sx-sheet" onClick={() => setOpen(false)}>{LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}<hr /><a href="/login">Espace élève : connexion</a><a href="/login?mode=signup">Inscription élève</a><a href="/connexion-admin" className="m">Accès administrateur</a></div>}
  </>)
}
