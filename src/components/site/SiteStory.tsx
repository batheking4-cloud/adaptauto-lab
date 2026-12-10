'use client'
import { useEffect, useRef, useState } from 'react'
import { startScroll } from '../../lib/scrollEngine'
import type { SiteContent, Photo } from '../../lib/siteContent'
import Logo from '../Logo'
const v = (o: Record<string, string | number>) => o as unknown as React.CSSProperties
function Car() {
  return (<div className="sx-carbox"><img className="sx-body" src="/eos/side.webp" alt="Volkswagen EOS, vue de profil" width={1790} height={590} />
    <img className="sx-wheel w1" src="/eos/wheel.webp" alt="" width={279} height={279} aria-hidden="true" /><img className="sx-wheel w2" src="/eos/wheel.webp" alt="" width={279} height={279} aria-hidden="true" /></div>)
}
export default function SiteStory({ content: c, photos, mediaBase }: { content: SiteContent; photos: Photo[]; mediaBase: string }) {
  const root = useRef<HTMLDivElement>(null), [light, setLight] = useState<number | null>(null)
  useEffect(() => (root.current ? startScroll(root.current) : undefined), [])
  useEffect(() => { if (light === null) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setLight(null); if (e.key === 'ArrowRight') setLight(i => (i === null ? i : (i + 1) % photos.length)); if (e.key === 'ArrowLeft') setLight(i => (i === null ? i : (i + photos.length - 1) % photos.length)) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [light, photos.length])
  const words = c.mobility.text.split(/\s+/).filter(Boolean), digits = c.contact.whatsapp.replace(/\D/g, '')
  const feats = c.vehicle.features.filter(Boolean).slice(0, 5)
  const ph = (p: Photo) => `${mediaBase}/${p.path}`
  return (<div className="sx" ref={root}>
    {/* 1 · ACCUEIL : l'aube se lève, la EOS entre en scène, les roues tournent avec le défilement */}
    <section id="top" className="sx-scene sx-hero" data-scene><div className="sx-stick">
      <div className="sx-sky" /><div className="sx-sun" /><div className="sx-cloud c1" /><div className="sx-cloud c2" /><div className="sx-hills" />
      <div className="sx-copy"><p className="sx-eyebrow">AUTO-ÉCOLE MODERNE ET INCLUSIVE</p><h1>{c.hero.title}</h1><p className="sx-sub">{c.hero.subtitle}</p>
        <div className="sx-cta"><a className="sx-pill pri" href="#vehicule">Découvrir</a><a className="sx-pill" href="/login?mode=signup">Rejoindre l’auto-école</a></div></div>
      <div className="sx-road"><i className="sx-lane" /></div><div className="sx-car"><Car /><i className="sx-shadow" /></div><div className="sx-hint" aria-hidden="true">Faites défiler ↓</div>
    </div></section>
    {/* 2 · LA VOLKSWAGEN EOS : profil → face → arrière, piloté par le défilement */}
    <section id="vehicule" className="sx-scene sx-tour" data-scene><div className="sx-stick">
      <div className="sx-spot" />
      <header className="sx-tourhead"><p className="sx-eyebrow">NOTRE VOITURE OFFICIELLE</p><h2>{c.vehicle.title}</h2><p>{c.vehicle.text}</p></header>
      <div className="sx-views"><img className="sx-v side" src="/eos/side.webp" alt="Volkswagen EOS, vue de profil, toit ouvert" width={1790} height={590} /><img className="sx-v front" src="/eos/front.webp" alt="Volkswagen EOS, vue de face" width={796} height={616} /><img className="sx-v rear" src="/eos/rear.webp" alt="Volkswagen EOS, vue arrière" width={775} height={616} /></div>
      <div className="sx-labels" aria-hidden="true"><span className="l1">Vue de profil</span><span className="l2">Vue de face</span><span className="l3">Vue arrière</span></div>
      <ul className="sx-feats">{feats.map((f, i) => <li key={i} style={v({ '--s': (i / feats.length).toFixed(3), '--e': ((i + 1) / feats.length).toFixed(3) })}>{f}</li>)}</ul>
      <div className="sx-prog" aria-hidden="true"><i /></div>
    </div></section>
    {/* 3 · INCLUSION : le texte se révèle mot à mot */}
    <section id="mobilite" className="sx-scene sx-story" data-scene><div className="sx-stick"><div className="sx-storyin"><p className="sx-eyebrow">INCLUSIVE</p><h2>{c.mobility.title}</h2>
      <p className="sx-words">{words.map((w, i) => <span key={i} style={v({ '--i': (i / words.length).toFixed(3) })}>{w} </span>)}</p><a className="sx-pill pri" href="#contact">Parlons de votre projet</a></div></div></section>
    {/* 4 · FORMATIONS : rail horizontal piloté par le défilement vertical */}
    <section id="formations" className="sx-scene sx-rail" data-scene><div className="sx-stick"><header className="sx-sechead"><p className="sx-eyebrow">NOS FORMATIONS</p><h2>{c.about.title}</h2><p>{c.about.text}</p></header>
      <div className="sx-trackwrap"><div className="sx-track" data-track>{c.formations.map((f, i) => <article key={f.id} className="sx-card"><span className="n">0{i + 1}</span><h3>{f.title}</h3><p>{f.desc}</p><div className="meta"><span>{f.duration}</span><b>{f.price}</b></div><a className="sx-pill" href="#inscription">S’inscrire</a></article>)}</div></div></div></section>
    {/* 5 · PARCOURS : la voiture avance le long des étapes */}
    <section id="parcours" className="sx-scene sx-path" data-scene><div className="sx-stick"><header className="sx-sechead"><p className="sx-eyebrow">VOTRE PARCOURS</p><h2>De l’inscription au permis</h2></header>
      <div className="sx-line"><i className="bar" /><div className="sx-mcar"><Car /></div></div>
      <ol className="sx-steps">{c.steps.map((s, i) => <li key={i} style={v({ '--t': ((i + .5) / c.steps.length).toFixed(3) })}><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      <div className="sx-final"><a className="sx-pill pri" href="/login?mode=signup">Créer mon espace élève</a></div></div></section>
    {/* 6 · TARIFS */}
    <section id="tarifs" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">TARIFS</p><h2>Des formules claires</h2></header>
      <div className="sx-grid3">{c.tarifs.map(t => <article key={t.id} className={`sx-price${t.highlight ? ' hl' : ''}`} data-reveal><h3>{t.title}</h3><p className="pr">{t.price}</p><ul>{t.items.map((it, i) => <li key={i}>{it}</li>)}</ul><a className="sx-pill pri" href="#contact">Demander des précisions</a></article>)}</div></section>
    {/* 7 · INSCRIPTION */}
    <section id="inscription" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">COMMENT S’INSCRIRE ?</p><h2>Simple, en quelques étapes</h2></header>
      <div className="sx-two"><ol className="sx-list" data-reveal>{c.steps.map((s, i) => <li key={i}><b>{i + 1}</b><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
        <div className="sx-docs" data-reveal><h3>Documents à fournir</h3><ul>{c.docs.map((d, i) => <li key={i}>{d}</li>)}</ul></div></div></section>
    {/* 8 · GALERIE */}
    <section id="galerie" className="sx-block"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">GALERIE</p><h2>La vie à l’auto-école</h2></header>
      {photos.length ? <div className="sx-gal">{photos.map((p, i) => <button key={p.id} type="button" className="sx-ph" data-reveal onClick={() => setLight(i)} aria-label={`Agrandir la photo${p.caption ? ' : ' + p.caption : ''}`}><img src={ph(p)} alt={p.caption || 'Photo de l’auto-école'} loading="lazy" decoding="async" />{p.caption && <span>{p.caption}</span>}</button>)}</div>
        : <p className="sx-empty" data-reveal>Les photos de l’auto-école arrivent bientôt.</p>}</section>
    {/* 9 · CONTACT */}
    <section id="contact" className="sx-block sx-contact"><header className="sx-sechead" data-reveal><p className="sx-eyebrow">CONTACT</p><h2>Prêt à prendre la route ?</h2></header>
      <div className="sx-grid3" data-reveal>
        {digits && <a className="sx-info" href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>Écrivez-nous</span></a>}
        {c.contact.phone && <a className="sx-info" href={`tel:${c.contact.phone.replace(/\s/g, '')}`}><b>Téléphone</b><span>{c.contact.phone}</span></a>}
        {c.contact.email && <a className="sx-info" href={`mailto:${c.contact.email}`}><b>E-mail</b><span>{c.contact.email}</span></a>}
        {c.contact.address && <div className="sx-info"><b>Adresse</b><span>{c.contact.address}</span></div>}
        {c.contact.hours && <div className="sx-info"><b>Horaires</b><span style={{ whiteSpace: 'pre-line' }}>{c.contact.hours}</span></div>}
        <a className="sx-info acc" href="/login?mode=signup"><b>Espace élève</b><span>Créer mon compte ou me connecter →</span></a></div></section>
    <footer className="sx-foot"><Logo round height={34} /><span>© ADAPT’AUTO · Auto-école moderne et inclusive</span><span className="r"><a href="/login">Espace élève</a> · <a href="/connexion-admin">Administration</a></span></footer>
    {light !== null && photos[light] && <div className="sx-light" role="dialog" aria-modal="true" aria-label="Photo agrandie" onClick={() => setLight(null)}><img src={ph(photos[light])} alt={photos[light].caption || ''} /><button type="button" aria-label="Fermer">×</button>{photos[light].caption && <p>{photos[light].caption}</p>}</div>}
  </div>)
}
