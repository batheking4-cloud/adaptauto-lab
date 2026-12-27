import '../adaptation/adapt.css'
import { notFound } from 'next/navigation'
import { lireSimu } from '@/lib/simu'
import Devis from './Devis'
export const revalidate = 60
export async function generateMetadata() { const s = await lireSimu(); return { title: `${s.titre}, AUTO’NOMIE`, description: s.court } }
export default async function Page() {
  const s = await lireSimu()
  if (!s.actif) notFound()
  const modules = s.modules.filter(m => m.visible), galerie = s.galerie.filter(g => g.url)
  return <main className="ad"><nav><a href="/">← Retour au site</a><a href="#devis">{s.bouton2}</a></nav>
    <section className={s.photo ? 'tete' : ''}><div><span className="sur">{s.titre}</span><h1>{s.accroche}</h1><p>{s.texte}</p><p><b>{s.appel}</b></p><a className="b" href="#devis">{s.bouton2}</a></div>{s.photo && <figure><img src={s.photo} alt={s.alt} /></figure>}</section>
    {modules.length > 0 && <section><div className="g">{modules.map((m, i) => <article key={i} className="c">{m.image && <img src={m.image} alt={m.titre} loading="lazy" />}<h3>{m.titre}</h3><p>{m.texte}</p></article>)}</div></section>}
    {galerie.length > 0 && <section><h2>{s.galerieTitre}</h2><div className="mosaique">{galerie.map((g, i) => <figure key={i}><img src={g.url} alt={g.alt} loading="lazy" /><figcaption>{g.alt}</figcaption></figure>)}</div></section>}
    <section id="devis"><h2>{s.bouton2}</h2><div className="c"><Devis note={s.note} /></div></section></main>
}
