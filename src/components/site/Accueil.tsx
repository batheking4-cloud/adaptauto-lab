'use client'
import './accueil.css'
import { useState } from 'react'
import { coord, intl, type SiteContent, type Photo } from '../../lib/siteShared'
import Logo from '../Logo'
import MiniMap from './MiniMap'
import { Ecrans } from './Extras'

const NAV = [['Formations', 'formations'], ['Étapes', 'parcours'], ['Tarifs', 'tarifs'], ['Questions', 'faq'], ['Contact', 'contact']]
const VUES = [['front34', 'trois quarts avant'], ['side', 'profil'], ['rear34', 'trois quarts arrière']]

export default function Accueil({ content: c, photos, mediaBase }: { content: SiteContent; photos: Photo[]; mediaBase: string }) {
  const [step, setStep] = useState(0), [vue, setVue] = useState(0), [menu, setMenu] = useState(false), [lieu, setLieu] = useState<string | null>(null)
  const wa = intl(c.contact.whatsapp), tel = intl(c.contact.phone), P = c.perfectionnement
  const msg = (t: string) => wa ? `https://wa.me/${wa}?text=${encodeURIComponent(t)}` : '#contact'
  const rdv = msg('Bonjour AUTO’NOMIE, je souhaite prendre rendez-vous à l’agence.')
  const reste = c.steps.slice(2)
  const steps = [...c.steps.slice(0, 2), ...(reste.length ? [{ title: reste[0].title, text: reste.map(s => s.text).join(' ') }] : [])]
  const prix = c.formations.filter(f => /\d/.test(f.price)).sort((a, b) => Number(a.price.replace(/\D/g, '')) - Number(b.price.replace(/\D/g, '')))[0]
  const places = c.places.map(p => ({ ...p, pt: coord(p.lat, p.lng) })), mapped = places.filter(p => p.pt)
  const ag = c.agency.published ? coord(c.agency.lat, c.agency.lng) : null
  const faq = [
    ['Comment s’inscrire ?', c.appointment.text],
    ['Quels permis préparez-vous ?', c.formations.map(f => f.title).join(', ') + '.'],
    ['Je suis à mobilité réduite, puis-je apprendre à conduire ?', c.mobility.text],
    ['Sur quel véhicule apprend-on ?', `${c.vehicle.title}. ${c.vehicle.text}`],
    ['Comment réviser le code ?', 'Votre espace élève réunit les cours, les quiz et les examens blancs. L’auto-école crée votre accès après vérification de vos pièces.'],
  ]
  const Head = ({ t, s }: { t: string; s?: string }) => <header className="an-head"><h2>{t}</h2>{s && <p>{s}</p>}</header>
  return (<div className="an" id="top">
    <nav className="an-nav" aria-label="Navigation du site">
      <a href="#top" className="an-brand"><Logo round height={36} />AUTO’NOMIE</a>
      <div className={menu ? 'an-links open' : 'an-links'} onClick={() => setMenu(false)}>{NAV.map(([l, h]) => <a key={h} href={'#' + h}>{l}</a>)}</div>
      <a className="an-btn small" href="/login">Espace élève</a>
      <button type="button" className="an-burger" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
    </nav>

    <section className="an-hero">
      <h1>{c.hero.title}</h1><p>{c.hero.subtitle}</p>
      <a className="an-btn" href={rdv}>Prendre rendez-vous</a>
      <div className="an-stage"><img src={`/eos/${VUES[vue][0]}.webp`} alt={`Volkswagen EOS, ${VUES[vue][1]}`} /></div>
      <div className="an-tabs">{VUES.map(([k, l], i) => <button type="button" key={k} aria-pressed={i === vue} onClick={() => setVue(i)}>{l}</button>)}</div>
    </section>

    <section id="parcours" className="an-sec"><Head t="De l’inscription au volant" />
      <div className="an-steps">
        <ol>{steps.map((s, i) => <li key={i}><button type="button" aria-expanded={i === step} onClick={() => setStep(i)}><b>{i + 1}</b><span>{s.title}</span></button>{i === step && <p>{s.text}</p>}</li>)}</ol>
        <div className="an-panneau" key={step}><strong>{step + 1}</strong><span>{steps[step]?.title}</span></div>
      </div></section>

    <section id="mobilite" className="an-sec an-band"><Head t={c.mobility.title} s={c.mobility.text} /><img src="/photos/commandes-adaptees.jpg" alt="Commandes de conduite adaptées" /></section>

    <section className="an-stats">
      <div><b>{c.formations.length}</b><span>formations au permis</span></div>
      {prix && <div><b>{prix.price}</b><span>à partir de, {prix.title}</span></div>}
      <div><b>{c.services.length}</b><span>pôles : {c.services.map(s => s.title.toLowerCase()).join(', ')}</span></div>
    </section>

    <section id="formations" className="an-sec"><Head t="Choisissez votre permis" />
      <div className="an-grid">{c.formations.map(f => <article key={f.id}>
        <div className="an-photo" style={{ backgroundImage: `url(/photos/${/moto|permis a\b/i.test(f.title) ? 'moto' : /lourd|camion|permis c\b/i.test(f.title) ? 'camion' : 'voiture'}.jpg)` }} />
        <h3>{f.title}</h3><p>{f.desc}</p>
        <dl><div><dt>Tarif</dt><dd>{f.price || 'À confirmer'}</dd></div><div><dt>Durée</dt><dd>{f.duration}</dd></div></dl>
        <a className="an-btn" href={msg('Bonjour, je souhaite des informations sur : ' + f.title)}>Nous contacter</a></article>)}</div></section>


    <section className="an-sec"><Head t="Nos autres services" />
      <div className="an-grid">{c.services.filter(s => s.title).map(s => <article key={s.id}><h3>{s.title}</h3>{s.desc && <p>{s.desc}</p>}<a className="an-btn line" href={msg('Bonjour, je souhaite des informations sur : ' + s.title)}>Nous contacter</a></article>)}
        {P.title && <article><h3>{P.title}</h3><p>{P.text}</p>{[P.price, ...P.modalities, ...P.conditions, P.info].filter(Boolean).map((t, i) => <p key={i}>{t}</p>)}<a className="an-btn line" href={rdv}>Prendre rendez-vous</a></article>}</div></section>

    <section id="tarifs" className="an-sec"><Head t="Tarifs" s="Prix, frais, prestations et paiement." />
      <div className="an-grid">{c.tarifs.map(t => <article key={t.id} className={t.highlight ? 'hl' : ''}><h3>{t.title}</h3><p className="an-prix">{t.price || 'À confirmer à l’agence'}</p>
        <ul>{t.included?.map((x, i) => <li key={i}>{x}</li>)}{t.excluded?.map((x, i) => <li key={'n' + i} className="no">Non inclus : {x}</li>)}</ul>
        {t.fees && <p>Frais : {t.fees}</p>}{t.payment && <p>Paiement : {t.payment}</p>}{t.conditions && <p>Conditions : {t.conditions}</p>}
        <a className="an-btn" href={rdv}>Prendre rendez-vous</a></article>)}</div></section>

    <Ecrans base={mediaBase} />

    {c.documents.length > 0 && <section id="documents" className="an-sec"><Head t="Votre dossier" />
      <div className="an-faq">{c.documents.map(d => <details key={d.id}><summary>{d.name}</summary>{[d.purpose, d.where, d.how, d.conditions, d.info].filter(Boolean).map((t, i) => <p key={i}>{t}</p>)}</details>)}</div></section>}

    {mapped.length > 0 && <section id="lieux" className="an-sec"><Head t="Les lieux utiles" />
      <ul>{places.map(p => <li key={p.id}>{[p.name, p.address, p.hours, p.phone, p.info].filter(Boolean).join(', ')}</li>)}</ul>
      <MiniMap dark={false} height={400} label="Carte des lieux" markers={mapped.map((p, i) => ({ id: p.id, lat: p.pt!.lat, lng: p.pt!.lng, label: p.name, sub: p.address, n: i + 1 }))} selected={lieu} onSelect={setLieu} /></section>}

    {photos.length > 0 && <section id="galerie" className="an-sec"><Head t="La vie à l’auto-école" />
      <div className="an-grid">{photos.map(p => <a key={p.id} href={`${mediaBase}/${p.path}`} target="_blank" rel="noopener"><img className="an-photo" src={`${mediaBase}/${p.path}`} alt={p.caption || 'Photo de l’auto-école'} />{p.caption}</a>)}</div></section>}

    <section id="faq" className="an-sec"><Head t="Vos questions" />
      <div className="an-faq">{faq.map(([q, r]) => <details key={q} name="faq"><summary>{q}</summary><p>{r}</p></details>)}</div></section>

    <section id="contact" className="an-sec an-contact"><Head t="Prenons rendez-vous" s={c.appointment.text} />
      <p><a className="an-btn" href={rdv}>Écrire sur WhatsApp</a> {tel && <a className="an-btn line" href={`tel:+${tel}`}>Appeler {c.contact.phone}</a>}</p>
      {ag && <><MiniMap dark={false} height={360} label="Carte de l’agence" markers={[{ id: 'agency', lat: ag.lat, lng: ag.lng, label: c.agency.name, sub: c.agency.address, kind: 'agency' }]} selected="agency" /><p><a href={`https://www.google.com/maps/dir/?api=1&destination=${ag.lat},${ag.lng}`}>Ouvrir l’itinéraire</a></p></>}</section>

    <footer className="an-foot">
      <div><b>AUTO’NOMIE</b><p>{c.hero.subtitle}</p></div>
      <div><b>Le site</b>{NAV.map(([l, h]) => <a key={h} href={'#' + h}>{l}</a>)}</div>
      <div><b>Contact</b>{[c.contact.phone, c.contact.address, c.contact.hours].filter(Boolean).map(t => <p key={t}>{t}</p>)}{c.contact.email && <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>}<a href="/login">Espace élève</a></div>
      <small>© 2026 AUTO’NOMIE</small>
    </footer>
  </div>)
}
