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
  const carte = (i: Item, href: string, n?: number) => <a key={i.id} className="c anim" href={href}>{i.data.image ? <img src={i.data.image} alt="" loading="lazy" /> : <span className="deco" aria-hidden="true">{n && n <= 6 && <img data-slot={`adapt-carte-${n}`} alt="" hidden />}</span>}<h3>{i.data.titre}</h3><p>{i.data.resume}</p>{i.type === 'categorie' && !i.data.disponible && <small>Disponibilité à confirmer</small>}</a>
  const S: Record<string, React.ReactNode> = {
    hero: <section className="tete"><div><span className="sur">Mobilité et conduite adaptée</span><h1>{p.titre}</h1><p>{p.sous}</p><a className="b" href={lienSur(p.lien1)}>{p.bouton1}</a><a className="b verre" href={lienSur(p.lien2)}>{p.bouton2}</a></div>
      <figure>{hero ? <img src={base + hero.path} alt={hero.alt || hero.name} /> : <img data-slot="adapt-hero" src="/photos/commandes-adaptees.jpg" alt="Commandes de conduite au volant" />}<figcaption>Photo d’illustration</figcaption></figure></section>,
    solutions: <section id="solutions">{tete('solutions')}<img className="large-photo anim" data-slot="adapt-solutions" alt="" hidden />{cats.length > 0 && <div className="g">{cats.map((c, n) => carte(c, '/adaptation/' + c.slug, n + 1))}</div>}
      <ul className="atouts">{[['Votre besoin d’abord', 'Vous décrivez ce que vous souhaitez pouvoir faire.'], ['Une étude au cas par cas', 'La faisabilité et les démarches sont vérifiées avant tout engagement.'], ['Un échange direct', 'L’équipe vous indique le tarif et la suite à donner.']].map(([t, d]) => <li key={t} className="c anim"><h3>{t}</h3><p>{d}</p></li>)}</ul>
      <div className="mosaique">{[1, 2, 3, 4, 5, 6].map(n => <img key={n} data-slot={`adapt-${n}`} alt="" hidden />)}</div></section>,
    equipements: de('equipement').length > 0 && <section>{tete('equipements')}<div className="g">{de('equipement').map(e => carte(e, '/adaptation/' + e.slug))}</div></section>,
    parcours: de('etape').length > 0 && <section>{tete('parcours')}<img className="large-photo anim" data-slot="adapt-parcours" alt="" hidden /><ol>{de('etape').map(e => <li key={e.id} className="c anim"><h3>{e.data.titre}</h3><p>{e.data.detail}</p></li>)}</ol></section>,
    realisations: <section>{tete('realisations')}<Realisations liste={de('realisation')} cats={cats.map(c => [c.slug, c.data.titre])} />{photosDe('galerie').length > 0 && <div className="g">{photosDe('galerie').map(x => <img key={x.path} src={base + x.path} alt={x.alt || x.name} loading="lazy" />)}</div>}</section>,
    atelier: photosDe('atelier').length > 0 && <section>{tete('atelier')}<div className="g">{photosDe('atelier').map(x => <figure key={x.path} className="anim"><img src={base + x.path} alt={x.alt || x.name} loading="lazy" /><figcaption>{x.alt}</figcaption></figure>)}</div></section>,
    faq: de('faq').length > 0 && <section>{tete('faq')}{[...new Set(de('faq').map(f => f.data.theme || 'Général'))].map(t => <div key={t}><h3>{t}</h3>{de('faq').filter(f => (f.data.theme || 'Général') === t).map(f => <details key={f.id} className="c"><summary>{f.data.titre}</summary><p>{f.data.detail}</p></details>)}</div>)}</section>,
    demande: <section id="demande">{tete('demande')}<img className="large-photo" data-slot="adapt-demande" alt="" hidden /><div className="c"><Demande besoins={cats.map(c => c.data.titre)} note={p.textes.demande} /></div></section>,
  }
  for (const m of de('module')) {
    const d = m.data, pr = d.presentation || '', cote = pr.startsWith('photo-') && d.image
    const photo = d.image && <img src={d.image} alt={d.titre} />
    const bouton = d.bouton && <a className="b" href={lienSur(d.lien)}>{d.bouton}</a>
    const texte = pr === 'cartes' ? <div className="g">{String(d.detail || '').split('\n').filter(l => l.trim()).map((l, n) => <p key={n} className="c anim">{l}</p>)}</div> : <p>{d.detail}</p>
    S['module:' + m.id] = <section>{cote
      ? <div className={`duo ${pr}`}><div><h2>{d.titre}</h2>{texte}{bouton}</div>{photo}</div>
      : <div className={pr === 'bandeau' ? 'bandeau' : undefined}><h2>{d.titre}</h2>{texte}{photo}{pr === 'bandeau' && bouton}</div>}<Medias d={d} titre={d.titre} />{!cote && pr !== 'bandeau' && bouton}</section>
  }
  const ordre = [...p.ordre.filter(k => k in S), ...Object.keys(S).filter(k => !p.ordre.includes(k))]
  return <main className="ad"><img className="fond" data-slot="adapt-fond" src="/photos/voiture.jpg" alt="" aria-hidden="true" /><nav><a href="/">← Retour au site</a><a href="#demande">Demander un accompagnement</a></nav>{ordre.filter(k => !p.caches.includes(k)).map(k => <div key={k}>{S[k]}</div>)}</main>
}
