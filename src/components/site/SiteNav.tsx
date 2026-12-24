'use client'
import { useEffect, useState } from 'react'
import Logo from '../Logo'
const LINKS: [string, string][] = [['Formations', '#formations'], ['Véhicule', '#vehicule'], ['Tarifs', '#tarifs'], ['Documents', '#documents'], ['Galerie', '#galerie'], ['Contact', '#contact']]
const openRegister = () => dispatchEvent(new CustomEvent('sx:register'))
export default function SiteNav() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), [logged, setLogged] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { let off = false; import('@/lib/supabase/client').then(m => m.createClient().auth.getSession()).then(r => { if (!off && r.data.session) setLogged(true) }).catch(() => {}); return () => { off = true } }, [])
  return (<>
    <nav className={`sx-nav${solid || open ? ' solid' : ''}`} aria-label="Navigation du site">
      <a href="#top" className="sx-brand" aria-label="AUTO’NOMIE, accueil"><Logo round height={38} /><span>AUTO’NOMIE</span></a>
      <div className="sx-links">{LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
      <div className="sx-right">
        <button type="button" className="sx-mini hide-m sx-btnlink" onClick={openRegister}>S’inscrire</button>
        {logged ? <a className="sx-pill pri" href="/espace">Mon espace</a> : <a className="sx-pill" href="/login">Espace élève</a>}
        <button type="button" className="sx-burger" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}><i /><i /><i /></button>
      </div></nav>
    <nav className="gx-rail" aria-label="Accès rapides">{([['⌂', 'Accueil', '#top'], ['◎', 'Permis', '#formations'], ['◇', 'Véhicule', '#vehicule'], ['▤', 'Tarifs', '#tarifs'], ['▣', 'Galerie', '#galerie'], ['✆', 'Contact', '#contact']]).map(([i, l, h]) => <a key={h} href={h} aria-label={l}>{i}<span>{l}</span></a>)}</nav>
    {open && <div className="sx-sheet" onClick={() => setOpen(false)}>{LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}<hr /><a href="/login">Espace élève : se connecter</a><button type="button" className="sx-btnlink" onClick={openRegister}>S’inscrire</button></div>}
  </>)
}
