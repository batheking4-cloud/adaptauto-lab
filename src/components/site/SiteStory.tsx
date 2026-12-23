'use client'
import { useEffect, useRef, useState } from 'react'
import { startScroll } from '../../lib/scrollEngine'
import { coord, intl, type SiteContent, type Photo } from '../../lib/siteShared'
import Logo from '../Logo'
import MiniMap from './MiniMap'
const v = (o: Record<string, string | number>) => o as unknown as React.CSSProperties
const NOPRICE = 'Tarif à confirmer auprès de l’agence'
function Car() {
  return (<div className="sx-carbox"><img loading="eager" className="sx-body" src="/eos/side.webp" alt="Volkswagen EOS, vue de profil" width={656} height={227} />
    <img className="sx-wheel w1" src="/eos/wheel.webp" alt="" width={74} height={74} aria-hidden="true" /><img className="sx-wheel w2" src="/eos/wheel.webp" alt="" width={74} height={74} aria-hidden="true" /></div>)
}
const DEMO: [string, string, string][] = [['Cours', 'STOP', 'Je marque l’arrêt, puis je cède le passage.'], ['Quiz', '50', 'Vitesse maximale : 50 km/h.'], ['Examen blanc', '!', 'Danger : je ralentis et j’observe.']]
function Trailer() {
  const [i, setI] = useState(0), [tab, sign, text] = DEMO[i]
  return (<section className="sx-trailer" id="espace"><h2>Votre cockpit d’apprentissage</h2>
    <div className="tabs" role="tablist">{DEMO.map((d, n) => <button key={d[0]} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)}>{d[0]}</button>)}</div>
    <div className="screen" key={tab}><b className={`sign s${i}`}>{sign}</b><p>{text}</p></div>
    <a className="sx-pill pri" href="/login">Ouvrir mon espace</a></section>)
}
export default function SiteStory({ content: c, photos, mediaBase }: { content: SiteContent; photos: Photo[]; mediaBase: string }) {
  const root = useRef<HTMLDivElement>(null), [light, setLight] = useState<number | null>(null), [reg, setReg] = useState(false), [placeSel, setPlaceSel] = useState<string | null>(null), [dark, setDark] = useState(true)
  useEffect(() => (root.current ? startScroll(root.current) : undefined), [])
  useEffect(() => { setDark(document.documentElement.dataset.mode !== 'light'); const f = () => setReg(true); addEventListener('sx:register', f); return () => removeEventListener('sx:register', f) }, [])
  useEffect(() => { if (light === null && !reg) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setLight(null); setReg(false) } if (light !== null && e.key === 'ArrowRight') setLight(i => (i === null ? i : (i + 1) % photos.length)); if (light !== null && e.key === 'ArrowLeft') setLight(i => (i === null ? i : (i + photos.length - 1) % photos.length)) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [light, reg, photos.length])
  const words = c.mobility.text.split(/\s+/).filter(Boolean), wa = intl(c.contact.whatsapp), tel = intl(c.contact.phone), feats = c.vehicle.features.filter(Boolean).slice(0, 5), P = c.perfectionnement
  const ph = (p: Photo) => `${mediaBase}/${p.path}`, ag = coord(c.agency.lat, c.agency.lng), agencyOn = c.agency.published && ag
  const places = c.places.map((p, i) => ({ ...p, pt: coord(p.lat, p.lng), n: i + 1 })), mapped = places.filter(p => p.pt)
  const waMsg = (t: string) => `https://wa.me/${wa}?text=${encodeURIComponent(t)}`
  const goPlace = (id: string) => { setPlaceSel(id); document.getElementById('lieux')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const formations = [...c.formations.map(f => ({ id: f.id, title: f.title, desc: f.desc, duration: f.duration, price: f.price, href: '#tarifs' })), ...(P.title ? [{ id: 'perf', title: P.title, desc: P.text, duration: 'Sur rendez-vous', price: P.price, href: '#perfectionnement' }] : [])]
  return (<div className="sx" ref={root}>
    {/* 1 · ACCUEIL : l'aube se lève, la EOS entre en scène, les roues tournent avec le défilement */}
    <section id="top" className="sx-scene sx-hero" data-scene><div className="sx-stick">
      <div className="sx-sky" /><div className="sx-sun" /><div className="sx-cloud c1" /><div className="sx-cloud c2" /><div className="sx-hills" />
      <div className="sx-copy"><p className="sx-eyebrow">AUTO-ÉCOLE MODERNE ET INCLUSIVE</p><h1>{c.hero.title}</h1><p className="sx-sub">{c.hero.subtitle}</p>
        <div className="sx-cta"><a className="sx-pill pri" href="#vehicule">Découvrir</a><button type="button" className="sx-pill" onClick={() => setReg(true)}>S’inscrire</button></div></div>
      <div className="sx-feu" aria-hidden="true"><i /><i /><i /></div><div className="sx-road"><i className="sx-lane" /></div><div className="sx-car"><Car /><i className="sx-shadow" /></div><div className="sx-hint" aria-hidden="true">Faites défiler ↓</div>
    </div></section>
    <Trailer />
    {/* 2 · LA VOLKSWAGEN EOS */}
    <section id="vehicule" className="sx-scene sx-tour" data-scene><div className="sx-stick">
      <div className="sx-spot" />
      <header className="sx-tourhead"><p className="sx-eyebrow">NOTRE VOITURE OFFICIELLE</p><h2>{c.vehicle.title}</h2><p>{c.vehicle.text}</p></header>
      <div className="sx-views"><img loading="eager" className="sx-v side" src="/eos/side.webp" alt="Volkswagen EOS, vue de profil" width={656} height={227} /><img loading="eager" className="sx-v front" src="/eos/front.webp" alt="Volkswagen EOS, vue de face" width={499} height={387} /><img loading="eager" className="sx-v rear" src="/eos/rear.webp" alt="Volkswagen EOS, vue arrière" width={471} height={385} /></div>
      <div className="sx-labels" aria-hidden="true"><span className="l1">Vue de profil</span><span className="l2">Vue de face</span><span className="l3">Vue arrière</span></div>
      <ul className="sx-feats">{feats.map((f, i) => <li key={i} style={v({ '--s': (i / feats.length).toFixed(3), '--e': ((i + 1) / feats.length).toFixed(3) })}>{f}</li>)}</ul>
      <div className="sx-prog" aria-hidden="true"><i /></div>
    </div></section>
    {/* 3 · INCLUSION */}
    <section id="mobilite" className="sx-scene sx-story" data-scene><div className="sx-stick"><div className="sx-storyin"><p className="sx-eyebrow">INCLUSIVE</p><h2>{c.mobility.title}</h2>
      <p className="sx-words">{words.map((w, i) => <span key={i} style={v({ '--i': (i / words.length).toFixed(3) })}>{w} </span>)}</p><a className="sx-pill pri" href="#contact">Parlons de votre projet</a></div></div></section>
    {/* 4 · FORMATIONS (dont les cours de perfectionnement) */}
    <section id="formations" className="sx-scene sx-rail" data-scene><div className="sx-stick"><header className="sx-sechead"><p className="sx-eyebrow">NOS FORMATIONS</p><h2>{c.about.title}</h2><p>{c.about.text}</p></header>
      <div className="sx-trackwrap"><div className="sx-track" data-track>{formations.map((f, i) => <article key={f.id} className="sx-card"><span className="n">0{i + 1}</span><h3>{f.title}</h3><p>{f.desc}</p><div className="meta"><span>{f.duration}</span><b>{f.price || 'Tarif à confirmer'}</b></div><a className="sx-pill" href={f.href}>En savoir plus</a></article>)}</div></div></div></section>
    {/* 5 · COURS DE PERFECTIONNEMENT */}
    {(c.services ?? []).some(s => s.title) && <section id="services" className="sx-block"><header className="sx-sechead" data-reveal><h2>Services</h2></header>
      <div className="sx-grid3" data-reveal>{(c.services ?? []).filter(s => s.title).map(s => <div key={s.id} className="sx-info"><b>{s.title}</b><span style={{ whiteSpace: 'pre-line' }}>{s.desc || 'Renseignez-vous auprès de l’agence.'}</span></div>)}</div></section>}
    {P.title && <section id="perfectionnement" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">NOUVEAU</p><h2>{P.title}</h2><p>{P.text}</p></header>
      <div className="sx-grid3" data-reveal><div className="sx-info"><b>Tarif</b><span>{P.price || NOPRICE}</span></div>
        <div className="sx-info"><b>Modalités de participation</b>{P.modalities.length ? <ul className="sx-ul">{P.modalities.map((m, i) => <li key={i}>{m}</li>)}</ul> : <span>À confirmer auprès de l’agence.</span>}</div>
        <div className="sx-info"><b>Conditions</b>{P.conditions.length ? <ul className="sx-ul">{P.conditions.map((m, i) => <li key={i}>{m}</li>)}</ul> : <span>À confirmer auprès de l’agence.</span>}</div></div>
      {P.info && <p className="sx-note" data-reveal>{P.info}</p>}<div data-reveal><button type="button" className="sx-pill pri" onClick={() => setReg(true)}>Prendre rendez-vous</button></div></section>}
    {/* 6 · PARCOURS */}
    <section id="parcours" className="sx-scene sx-path" data-scene><div className="sx-stick"><header className="sx-sechead"><p className="sx-eyebrow">VOTRE PARCOURS</p><h2>De l’inscription au permis</h2></header>
      <div className="sx-line"><i className="bar" /><div className="sx-mcar"><img src="/eos/front.webp" alt="" width={499} height={387} /></div></div>
      <ol className="sx-steps">{c.steps.map((s, i) => <li key={s.id ?? i} style={v({ '--t': ((i + .5) / c.steps.length).toFixed(3) })}><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      <div className="sx-final"><button type="button" className="sx-pill pri" onClick={() => setReg(true)}>S’inscrire</button></div></div></section>
    {/* 7 · TARIFS DÉTAILLÉS */}
    <section id="tarifs" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">TARIFS</p><h2>Des formules claires</h2><p>Prix, frais, prestations incluses et modalités de paiement : tout est détaillé ici.</p></header>
      <div className="sx-grid3">{c.tarifs.map(t => <article key={t.id} className={`sx-price${t.highlight ? ' hl' : ''}`} data-reveal><h3>{t.title}</h3>{t.price ? <p className="pr">{t.price}</p> : <p className="pr tbc">{NOPRICE}</p>}
        {t.fees && <p className="fee"><b>Frais supplémentaires :</b> {t.fees}</p>}
        {t.included?.length > 0 && <div><p className="lab">Inclus</p><ul className="ok">{t.included.map((it, i) => <li key={i}>{it}</li>)}</ul></div>}
        {t.excluded?.length > 0 && <div><p className="lab">Non inclus</p><ul className="no">{t.excluded.map((it, i) => <li key={i}>{it}</li>)}</ul></div>}
        {t.payment && <p className="fee"><b>Paiement :</b> {t.payment}</p>}{t.conditions && <p className="fee"><b>Conditions :</b> {t.conditions}</p>}
        <button type="button" className="sx-pill pri" onClick={() => setReg(true)}>Prendre rendez-vous</button></article>)}</div></section>
    {/* 8 · DOCUMENTS ET DÉMARCHES */}
    <section id="documents" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">DOCUMENTS ET DÉMARCHES</p><h2>Préparez votre dossier sereinement</h2><p>Les pièces à fournir, où les obtenir et comment, dans l’ordre.</p></header>
      {c.documents.length ? <ol className="sx-tl">{c.documents.map((d, i) => { const pl = places.find(p => p.id === d.placeId && p.pt); return <li key={d.id} data-reveal><b>{i + 1}</b><div className="sx-doc"><h3>{d.name}</h3>
        {d.purpose && <p><span>À quoi il sert</span>{d.purpose}</p>}{d.where && <p><span>Où l’obtenir</span>{d.where}</p>}{d.how && <p><span>Comment</span>{d.how}</p>}{d.conditions && <p><span>Conditions</span>{d.conditions}</p>}{d.info && <p><span>Bon à savoir</span>{d.info}</p>}
        {pl && <button type="button" className="sx-pill" onClick={() => goPlace(pl.id)}>📍 Voir où l’obtenir : {pl.name}</button>}</div></li> })}</ol>
        : <p className="sx-empty" data-reveal>La liste détaillée des documents et des démarches sera publiée prochainement. En attendant, contactez l’agence : nous vous guidons.</p>}</section>
    {/* 9 · LIEUX (carte) */}
    {mapped.length > 0 && <section id="lieux" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">OÙ FAIRE VOS DÉMARCHES</p><h2>Les lieux utiles</h2></header>
      <div className="sx-places" data-reveal><ul>{places.map(p => <li key={p.id}><button type="button" className={placeSel === p.id ? 'on' : ''} disabled={!p.pt} onClick={() => setPlaceSel(p.id)}><b>{p.n}</b><span><strong>{p.name}</strong>{p.address && <em>{p.address}</em>}{p.hours && <em>🕒 {p.hours}</em>}{p.phone && <em>📞 {p.phone}</em>}{p.info && <em>{p.info}</em>}{!p.pt && <em>Position à venir</em>}</span></button></li>)}</ul>
        <MiniMap dark={dark} height={420} label="Carte des lieux" markers={mapped.map(p => ({ id: p.id, lat: p.pt!.lat, lng: p.pt!.lng, label: p.name, sub: p.address, n: p.n }))} selected={placeSel} onSelect={setPlaceSel} /></div></section>}
    {/* 10 · GALERIE */}
    <section id="galerie" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">GALERIE</p><h2>La vie à l’auto-école</h2></header>
      {photos.length ? <div className="sx-gal">{photos.map((p, i) => <button key={p.id} type="button" className="sx-ph" onClick={() => setLight(i)} aria-label={`Agrandir la photo${p.caption ? ' : ' + p.caption : ''}`}><img src={ph(p)} alt={p.caption || 'Photo de l’auto-école'} loading="eager" decoding="async" />{p.caption && <span>{p.caption}</span>}</button>)}</div>
        : <p className="sx-empty" data-reveal>La galerie de l’auto-école est en préparation : les photos arrivent bientôt.</p>}</section>
    {/* 11 · CONTACT : prendre rendez-vous */}
    <section id="contact" className="sx-block sx-contact"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">CONTACT</p><h2>Prenons rendez-vous</h2><p>{c.appointment.text}</p></header>
      <div className="sx-grid3" data-reveal>
        {wa && <a className="sx-info big" href={waMsg('Bonjour AUTO’NOMIE, je souhaite prendre rendez-vous à l’agence.')} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>Écrire à l’école →</span></a>}
        {tel && <a className="sx-info big" href={`tel:+${tel}`}><b>Appeler</b><span>{c.contact.phone || `+${tel}`}</span></a>}
        <button type="button" className="sx-info big acc" onClick={() => setReg(true)}><b>Rendez-vous</b><span>Prendre rendez-vous à l’agence →</span></button></div>
      {(c.contact.hours || c.contact.address || c.contact.email) && <div className="sx-note" data-reveal>{c.contact.address && <p>📍 {c.contact.address}</p>}{c.contact.hours && <p style={{ whiteSpace: 'pre-line' }}>🕒 {c.contact.hours}</p>}{c.contact.email && <p>✉️ <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a></p>}</div>}
      {agencyOn ? <div className="sx-agency" data-reveal><MiniMap dark={dark} height={380} label="Carte de l’agence AUTO’NOMIE" markers={[{ id: 'agency', lat: ag!.lat, lng: ag!.lng, label: c.agency.name || 'AUTO’NOMIE', sub: c.agency.address, kind: 'agency' }]} selected="agency" />
        <div className="sx-routes">{c.agency.info && <p>{c.agency.info}</p>}<a className="sx-pill pri" href={`https://www.google.com/maps/dir/?api=1&destination=${ag!.lat},${ag!.lng}`} target="_blank" rel="noopener noreferrer">Ouvrir l’itinéraire</a><a className="sx-pill" href={`https://waze.com/ul?ll=${ag!.lat},${ag!.lng}&navigate=yes`} target="_blank" rel="noopener noreferrer">Waze</a></div></div>
        : <p className="sx-empty" data-reveal>La carte de l’agence sera disponible très bientôt.</p>}</section>
    <footer className="sx-foot"><Logo round height={34} /><span>© AUTO’NOMIE · Auto-école moderne et inclusive</span><span className="r"><a href="/login">Espace élève</a></span></footer>
    {reg && <div className="sx-modal" role="dialog" aria-modal="true" aria-labelledby="regt" onClick={() => setReg(false)}><div className="sx-mbox" onClick={e => e.stopPropagation()}><button type="button" className="x" aria-label="Fermer" onClick={() => setReg(false)}>×</button>
      <p className="sx-eyebrow">INSCRIPTION</p><h2 id="regt">Rejoignez AUTO’NOMIE</h2><p className="sub">L’inscription se fait à l’agence : présentez-vous avec vos documents et nous créons votre espace élève.</p>
      <div className="opts"><div className="opt"><span aria-hidden="true">📅</span><h3>Prendre rendez-vous à l’agence</h3><p>Convenons d’un rendez-vous pour vous accueillir, vérifier vos pièces et finaliser votre inscription.</p>{wa ? <a className="sx-pill pri" href={waMsg('Bonjour AUTO’NOMIE, je souhaite prendre rendez-vous à l’agence pour m’inscrire.')} target="_blank" rel="noopener noreferrer">Demander un rendez-vous</a> : tel && <a className="sx-pill pri" href={`tel:+${tel}`}>Appeler l’agence</a>}</div>
        <div className="opt"><span aria-hidden="true">💬</span><h3>Contacter l’école</h3><p>Une question avant de venir ? Écrivez-nous ou appelez-nous directement.</p><div className="row">{wa && <a className="sx-pill" href={waMsg('Bonjour AUTO’NOMIE, j’ai une question sur les inscriptions.')} target="_blank" rel="noopener noreferrer">WhatsApp</a>}{tel && <a className="sx-pill" href={`tel:+${tel}`}>Appeler</a>}</div></div></div>
      <a className="docs" href="#documents" onClick={() => setReg(false)}>Voir les documents à apporter →</a></div></div>}
    {light !== null && photos[light] && <div className="sx-light" role="dialog" aria-modal="true" aria-label="Photo agrandie" onClick={() => setLight(null)}><img src={ph(photos[light])} alt={photos[light].caption || ''} /><button type="button" aria-label="Fermer">×</button>{photos[light].caption && <p>{photos[light].caption}</p>}</div>}
  </div>)
}
