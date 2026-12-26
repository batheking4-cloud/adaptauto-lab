import './adapt.css'
import { lire, lienSur, type Item } from '@/lib/adapt'
import { Demande, Medias, Realisations } from './Parts'
export const revalidate = 60
export const metadata = { title: 'Adaptation automobile et conduite handicap, AUTO’NOMIE', description: 'Solutions d’adaptation automobile pour les personnes à mobilité réduite.' }
export default async function Adaptation() {
  const { page: p, items, photos, base } = await lire()
  const de = (t: string) => items.filter(i => i.type === t), cats = de('categorie'), photosDe = (s: string) => photos.filter(x => x.section === 'adaptation-' + s)
  const hero = photosDe('hero')[0]
  const tete = (k: string) => <><h2>{p.titres[k]}</h2>{p.textes[k] && k !== 'demande' && <p>{p.textes[k]}</p>}</>
  const carte = (i: Item, href: string) => <a key={i.id} className="c anim" href={href}>{i.data.image && <img src={i.data.image} alt="" loading="lazy" />}<h3>{i.data.titre}</h3><p>{i.data.resume}</p>{i.type === 'categorie' && !i.data.disponible && <small>Disponibilité à confirmer</small>}</a>
  const S: Record<string, React.ReactNode> = {
    hero: <section><h1>{p.titre}</h1><p>{p.sous}</p><a className="b" href={lienSur(p.lien1)}>{p.bouton1}</a><a className="b" href={lienSur(p.lien2)}>{p.bouton2}</a>{hero && <img src={base + hero.path} alt={hero.alt || hero.name} />}</section>,
    solutions: cats.length > 0 && <section id="solutions">{tete('solutions')}<div className="g">{cats.map(c => carte(c, '/adaptation/' + c.slug))}</div></section>,
    equipements: de('equipement').length > 0 && <section>{tete('equipements')}<div className="g">{de('equipement').map(e => carte(e, '/adaptation/' + e.slug))}</div></section>,
    parcours: de('etape').length > 0 && <section>{tete('parcours')}<ol>{de('etape').map(e => <li key={e.id} className="c anim"><h3>{e.data.titre}</h3><p>{e.data.detail}</p></li>)}</ol></section>,
    realisations: <section>{tete('realisations')}<Realisations liste={de('realisation')} cats={cats.map(c => [c.slug, c.data.titre])} />{photosDe('galerie').length > 0 && <div className="g">{photosDe('galerie').map(x => <img key={x.path} src={base + x.path} alt={x.alt || x.name} loading="lazy" />)}</div>}</section>,
    atelier: photosDe('atelier').length > 0 && <section>{tete('atelier')}<div className="g">{photosDe('atelier').map(x => <figure key={x.path} className="anim"><img src={base + x.path} alt={x.alt || x.name} loading="lazy" /><figcaption>{x.alt}</figcaption></figure>)}</div></section>,
    faq: de('faq').length > 0 && <section>{tete('faq')}{[...new Set(de('faq').map(f => f.data.theme || 'Général'))].map(t => <div key={t}><h3>{t}</h3>{de('faq').filter(f => (f.data.theme || 'Général') === t).map(f => <details key={f.id} className="c"><summary>{f.data.titre}</summary><p>{f.data.detail}</p></details>)}</div>)}</section>,
    demande: <section id="demande">{tete('demande')}<Demande besoins={cats.map(c => c.data.titre)} note={p.textes.demande} /></section>,
  }
  for (const m of de('module')) S['module:' + m.id] = <section>{<h2>{m.data.titre}</h2>}<p>{m.data.detail}</p>{m.data.image && <img src={m.data.image} alt={m.data.titre} />}<Medias d={m.data} titre={m.data.titre} />{m.data.bouton && <a className="b" href={lienSur(m.data.lien)}>{m.data.bouton}</a>}</section>
  const ordre = [...p.ordre.filter(k => k in S), ...Object.keys(S).filter(k => !p.ordre.includes(k))]
  return <main className="ad"><nav><a href="/">AUTO’NOMIE</a><a href="#demande">Demander un accompagnement</a></nav>{ordre.filter(k => !p.caches.includes(k)).map(k => <div key={k}>{S[k]}</div>)}</main>
}
