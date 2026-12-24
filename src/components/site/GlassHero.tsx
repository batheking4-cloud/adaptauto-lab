import type { SiteContent } from '../../lib/siteShared'
export default function GlassHero({ c, onRegister }: { c: SiteContent; onRegister: () => void }) {
  return (<section id="top" className="gx-hero am-hero">
    <p className="am-kick">{c.hero.title}</p><b className="am-word" aria-hidden="true">MOBILITÉ</b>
    <img className="am-car" src="/eos/front34.webp" alt="Véhicule AUTO’NOMIE" />
    <div className="am-glass am-left"><ul>{c.formations.map(f => <li key={f.id}><a href="#formations">{f.title}<b>{f.price}</b></a></li>)}</ul></div>
    <div className="am-glass am-right"><h1>AUTO’NOMIE</h1><p>{c.hero.subtitle}</p><button type="button" className="gx-btn" onClick={onRegister}>S’inscrire</button> <a className="gx-btn" href="/login">Espace élève</a></div>
    <nav className="am-thumbs" aria-label="Découvrir">{[['moto', 'Moto'], ['voiture', 'Auto'], ['camion', 'Camion'], ['simulateur', 'Simulateur']].map(([k, l]) => <a key={k} href={k === 'simulateur' ? '#services' : '#formations'}><span className="gx-ph" data-ph={k} />{l}</a>)}</nav>
  </section>)
}
