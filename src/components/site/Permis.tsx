import type { Formation } from '../../lib/siteShared'
const key = (t: string) => /moto|permis a\b/i.test(t) ? 'moto' : /lourd|camion|permis c\b/i.test(t) ? 'camion' : /permis b\b/i.test(t) ? 'voiture' : 'formation'
export default function Permis({ items, wa }: { items: Formation[]; wa: string }) {
  return (<section id="formations" className="gx-permis"><h2>Nos formations</h2><div>{items.map(f => (
    <article key={f.id}><div className="gx-ph" data-ph={key(f.title)}><span>{f.title}</span></div>
      <h3>{f.title}</h3><p>{f.desc}</p><p className="gx-price">{f.price || 'Tarif à confirmer'}</p>
      <p><a className="gx-btn alt" href="#tarifs">Voir les détails</a> <a className="gx-btn" href={`https://wa.me/${wa}?text=${encodeURIComponent('Bonjour, je souhaite des informations sur : ' + f.title)}`}>Nous contacter</a></p>
    </article>))}</div></section>)
}
