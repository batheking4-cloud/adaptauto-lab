import type { SiteContent } from '../../lib/siteShared'
import Volant from './Volant'
export default function GlassHero({ c, onRegister }: { c: SiteContent; onRegister: () => void }) {
  return (<section id="top" className="hx">
    <div className="hx-copy"><h1>{c.hero.title}</h1><p>{c.hero.subtitle}</p><div className="hx-cta"><button type="button" className="gx-btn" onClick={onRegister}>S’inscrire</button><a className="gx-btn alt" href="#formations">Voir les formations</a></div></div>
    <div className="hx-visual gx-hero"><img src="/eos/front34.webp" alt="Volkswagen EOS d’AUTO’NOMIE" /></div>
    <nav className="hx-thumbs" aria-label="Découvrir">{[['moto', 'Moto'], ['voiture', 'Auto'], ['camion', 'Camion'], ['simulateur', 'Simulateur']].map(([k, l]) => <a key={k} href={k === 'simulateur' ? '#services' : '#formations'}><span className="gx-ph" data-ph={k}>{k === 'simulateur' && <Volant />}</span>{l}</a>)}</nav>
  </section>)
}
