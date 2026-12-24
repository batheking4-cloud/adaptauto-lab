import type { SiteContent } from '../../lib/siteShared'
export default function GlassHero({ c, onRegister }: { c: SiteContent; onRegister: () => void }) {
  return (<section id="top" className="gx-hero"><div className="gx-panel">
    <div className="gx-main">
      <h1>{c.hero.title}</h1><p>{c.hero.subtitle}</p>
      <p><button type="button" className="gx-btn" onClick={onRegister}>S’inscrire</button> <a className="gx-btn alt" href="/login">Espace élève</a></p>
      <div className="gx-ph wide" data-ph="accueil"><span>Photo à fournir : accueil.jpg</span></div>
    </div>
    <aside className="gx-side">
      <h2>Formations</h2>{c.formations.map(f => <a key={f.id} href="#formations"><b>{f.title}</b><small>{f.price}</small></a>)}
      <h2>Contact</h2><a href={`tel:${c.contact.phone.replace(/\s/g, '')}`}><b>{c.contact.phone}</b><small>Appeler l’auto-école</small></a>
    </aside>
  </div></section>)
}
