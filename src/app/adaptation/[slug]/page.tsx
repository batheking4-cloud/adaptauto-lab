import '../adapt.css'
import { notFound } from 'next/navigation'
import { lire } from '@/lib/adapt'
import { Medias } from '../Parts'
export const revalidate = 60
const RUBRIQUES: [string, string][] = [['detail', 'En détail'], ['caracteristiques', 'Caractéristiques'], ['fonctionnement', 'Fonctionnement'], ['utilite', 'Utilité'], ['avantages', 'Avantages'], ['conditions', 'Conditions d’installation'], ['technique', 'Informations techniques'], ['compatibilites', 'Compatibilités validées'], ['faq', 'Questions fréquentes']]
export default async function Fiche({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, { items } = await lire()
  const i = items.find(x => x.slug === slug && (x.type === 'categorie' || x.type === 'equipement'))
  if (!i) notFound()
  const d = i.data, cat = items.find(x => x.type === 'categorie' && x.slug === d.categorie)
  const lies = items.filter(x => x.type === 'equipement' && x.id !== i.id && x.data.categorie === (i.type === 'categorie' ? i.slug : d.categorie))
  return <main className="ad"><nav><a href="/">← Retour au site</a><a href="/adaptation#solutions">Toutes les solutions</a></nav><section>
    <small><a href="/adaptation">Adaptation</a>{cat && <> › <a href={'/adaptation/' + cat.slug}>{cat.data.titre}</a></>}</small>
    <h1>{d.titre}</h1><p>{d.resume}</p>{d.image && <img src={d.image} alt={d.titre} />}
    {RUBRIQUES.map(([k, l]) => d[k] && <div key={k} className="c anim" style={{ margin: '14px 0' }}><h2>{l}</h2><p>{d[k]}</p></div>)}
    <Medias d={d} titre={d.titre} /><a className="b" href="/adaptation#demande">Demander des renseignements</a>
    {lies.length > 0 && <><h2>Équipements liés</h2><div className="g">{lies.map(e => <a key={e.id} className="c" href={'/adaptation/' + e.slug}><h3>{e.data.titre}</h3></a>)}</div></>}
  </section></main>
}
