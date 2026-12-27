'use client'
import './v1.css'
import { Fragment, useEffect, useRef, useState } from 'react'
import { coord, intl, type SiteContent, type Photo } from '@/lib/siteShared'
import type { Row } from '@/lib/v1'
import { lienSur } from '@/lib/adapt'
import MiniMap from '../site/MiniMap'
import NavLinks from '../NavLinks'
import type { Simu } from '@/lib/simu'
import { texteDe, type Libelles } from '@/lib/libelles'

function Volant({ size }: { size: number }) {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const el = ref.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cible = 0, a = 0, id = 0, touche = 0
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(), dx = e.clientX - r.x - r.width / 2, dy = e.clientY - r.y - r.height / 2, p = Math.max(0, 1 - Math.hypot(dx, dy) / 380); cible = p * Math.max(-1, Math.min(1, dx / 160)) * 140; touche = performance.now() }
    const fin = () => { cible = 0 }
    const tick = (t: number) => { const auto = matchMedia('(hover: none)').matches && t - touche > 2000 ? Math.sin(t / 1400) * 14 : null; a += ((auto ?? cible) - a) * .07; el.style.transform = `rotate(${a}deg)`; id = requestAnimationFrame(tick) }
    addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', move, { passive: true }); const leve = (e: PointerEvent) => { if (e.pointerType === 'touch') fin() }; addEventListener('pointerup', leve); document.addEventListener('pointerleave', fin)
    id = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(id); removeEventListener('pointermove', move); removeEventListener('pointerdown', move); removeEventListener('pointerup', leve); document.removeEventListener('pointerleave', fin) }
  }, [])
  return <svg ref={ref} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true"><circle cx="24" cy="24" r="20" /><circle cx="24" cy="24" r="5" /><path d="M5 22c6-3 10-3 14 0M43 22c-6-3-10-3-14 0M24 29v15" /></svg>
}
function Compte({ v }: { v: string }) {
  const m = String(v).match(/\d[\d\s]*/), fin = m ? Number(m[0].replace(/\s/g, '')) : 0
  const ref = useRef<HTMLSpanElement>(null), [n, setN] = useState<number | null>(null)
  useEffect(() => {
    if (!m || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const d = performance.now(); const f = (t: number) => { const p = Math.min(1, (t - d) / 1100); setN(p < 1 ? Math.round(fin * (1 - (1 - p) ** 3)) : null); if (p < 1) id = requestAnimationFrame(f) }; id = requestAnimationFrame(f) })
    io.observe(ref.current!); return () => { io.disconnect(); cancelAnimationFrame(id) }
  }, [v])
  return <span ref={ref}>{n === null || !m ? v : String(v).replace(m[0].trim(), n.toLocaleString('fr-FR'))}</span>
}
const SPEC = (t: string) => /moto|permis a\b/i.test(t) ? ['Permis A', 'Formation motocycliste'] : /lourd|camion|permis c\b/i.test(t) ? ['Permis C', 'Conduite des véhicules lourds'] : /permis b\b/i.test(t) ? ['Permis B', 'Formation automobile'] : [t, '']
// Emplacement de /admin/photos ; une image choisie dans le Constructeur reste prioritaire
const slot = (k: string, image?: string) => !image || image.startsWith('/photos/') ? k : undefined
const PERMIS: Record<string, string> = { 'Permis A': 'moto', 'Permis B': 'voiture', 'Permis C': 'camion' }
function Riche({ t }: { t: string }) { return <>{String(t ?? '').split('\n').filter(Boolean).map((l, i) => /^(-|\d+\.) /.test(l) ? <p className="v-li" key={i}>{l.replace(/^- /, '• ')}</p> : <p key={i}>{l}</p>)}</> }
function Faq({ liste }: { liste: Row[] }) {
  const cats = [...new Set(liste.map(f => f.cat || 'Informations pratiques'))], [cat, setCat] = useState(cats[0])
  useEffect(() => { const f = (e: any) => setCat(e.detail); addEventListener('faq-cat', f); return () => removeEventListener('faq-cat', f) }, [])
  return <><p className="v-center">{cats.map(k => <button key={k} className={'v-btn' + (k === cat ? '' : ' line')} aria-pressed={k === cat} onClick={() => setCat(k)}>{k}</button>)}</p><div className="v-faq">{liste.filter(f => (f.cat || 'Informations pratiques') === cat).map((f, i) => <details key={cat + i} open={i === 0}><summary>{f.q}</summary><Riche t={f.r} /></details>)}</div></>
}
function Haut() {
  const [vu, setVu] = useState(false)
  useEffect(() => { const f = () => setVu(scrollY > 500); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <button className={vu ? 'v-haut on' : 'v-haut'} tabIndex={vu ? 0 : -1} aria-label="Revenir en haut" onClick={() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><span aria-hidden="true">😊☝️</span><b aria-hidden="true">↑</b></button>
}
const NAV = [['Formations', 'tarifs'], ['Adaptation', '/adaptation'], ['Simulateur', '/simulateurs'], ['Témoignages', 'avis'], ['FAQ', 'faq'], ['Contact', 'contact']]
export type HomeData = { c: SiteContent; x: Record<string, Row[]>; photos: Photo[]; base: string; simu?: Simu; lib?: Libelles }
export default function Home({ c, x, photos, base, simu, lib, seul, o = {}, corps, pages = [] }: HomeData & { seul?: string; o?: any; corps?: React.ReactNode; pages?: { slug: string; title: string }[] }) {
  const [legal, setLegal] = useState(''), [perf, setPerf] = useState(false), [menu, setMenu] = useState(false), [panneau, setPanneau] = useState(''), piste = useRef<HTMLDivElement>(null), [ecrans, setEcrans] = useState<number[]>([])
  const wa = intl(c.contact.whatsapp), tel = intl(c.contact.phone), P = c.perfectionnement
  const T = (k: string) => texteDe(lib, k)
  const msg = (t: string) => wa ? `https://wa.me/${wa}?text=${encodeURIComponent('Bonjour AUTO’NOMIE, ' + t)}` : '#contact'
  const cta = x.cta[0] ?? {}, foot = x.footer[0] ?? {}
  const avis = x.temoignages.filter(t => t.publie), parts = x.partenaires.filter(p => p.publie && p.nom)
  const vrais = x.stats.filter(s => s.publie && s.valeur)
  const stats = vrais.length ? vrais : [{ valeur: String(c.formations.length), label: 'formations au permis' }, { valeur: String(c.services.length), label: 'pôles de services' }]
  const ag = c.agency.published ? coord(c.agency.lat, c.agency.lng) : null
  const lieux = c.places.filter(p => coord(p.lat, p.lng))
  const glisse = (d: number) => piste.current?.scrollBy({ left: d * piste.current.clientWidth * .8, behavior: 'smooth' })
  const svc: Record<string, [string, string]> = { s1: ['simulateurs', 'simulateur'], s2: ['adaptation', 'commandes-adaptees'], s3: ['mecanique', 'atelier'] }
  const Titre = ({ t, s }: { t: string; s?: string }) => <header className="v-head"><h2>{t}</h2>{s && <p>{s}</p>}</header>
  const S: Record<string, React.ReactNode> = {
    hero: <section className="v-hero"><img data-slot={slot('fond', o.image)} src={o.image || '/photos/hero.jpg'} alt="Une élève au volant accompagnée de son moniteur" />
      <div><h1>{o.titre || c.hero.title}</h1><p>{o.texte || c.hero.subtitle}</p><a className="v-btn" href={msg('je souhaite commencer ma formation.')}>{cta.bouton || 'Commencer ma formation'}</a> <a className="v-btn glass" href="#tarifs">{T('permis')}</a></div></section>,
    stats: <section className="v-sec v-stats">{stats.map((s, i) => <div key={i}><b><Compte v={s.valeur} /></b><span>{s.label}</span></div>)}</section>,
    tarifs: <section className="v-sec v-warm" id="tarifs"><Titre t={o.titre || T('t_tarifs')} s={o.texte || T('s_tarifs')} />
      <div className="v-grid">{c.formations.map(f => <article key={f.id} id={PERMIS[SPEC(f.title)[0]] && 'permis-' + PERMIS[SPEC(f.title)[0]]}>{PERMIS[SPEC(f.title)[0]] && <img className="v-photo" data-slot={PERMIS[SPEC(f.title)[0]]} src={`/photos/${PERMIS[SPEC(f.title)[0]]}.jpg`} alt="" />}<h3 className="v-permis"><em>{SPEC(f.title)[0]}</em>{SPEC(f.title)[1]}</h3><p>{f.desc}</p><strong><Compte v={f.price || 'À confirmer'} /></strong><p>{f.duration}</p><a className="v-btn" href={msg('des informations sur : ' + f.title)}>{T('renseigner')}</a></article>)}</div>
      <div className="v-grid">{c.tarifs.map(t => <article key={t.id}><h3>{t.title}</h3>{t.price && <strong><Compte v={t.price} /></strong>}<ul>{t.included?.map((i, k) => <li key={k}>{i}</li>)}{t.excluded?.map((i, k) => <li key={'n' + k}>Non inclus : {i}</li>)}</ul>{[t.fees, t.payment, t.conditions].filter(Boolean).map((i, k) => <p key={k}>{i}</p>)}</article>)}</div></section>,
    adaptation: <section className="v-sec" id="adaptation"><div className="v-bande"><img data-slot={slot('commandes-adaptees', o.image)} src={o.image || '/photos/commandes-adaptees.jpg'} alt="Commandes de conduite adaptées" /><div><h2>{o.titre || T('t_adaptation')}</h2><p>{o.texte || T('s_adaptation')}</p>
      <a className="v-btn" href={msg('je souhaite parler d’une adaptation de véhicule.')}>{T('etude')}</a></div></div>
      <div className="v-acc v-cols"><details><summary>{T('acc1')}</summary><p>{c.mobility.text}</p></details><details><summary>{T('acc2')}</summary><p>{c.services.find(s => s.id === 's2')?.desc || 'Commandes manuelles d’accélérateur et de frein, dans le respect des normes de sécurité.'}</p></details><details><summary>{T('acc3')}</summary><p>{T('acc3t')}</p></details></div>
    </section>,
    services: <section className="v-sec"><Titre t={o.titre || T('t_services')} />
      <div className="v-rows">{c.services.filter(s => s.title && s.id !== 's2').map(s => { const [id, img] = svc[s.id] ?? [s.id, '']; return <article key={s.id} id={id} className="v-panel">{img ? <img data-slot={img} src={`/photos/${img}.jpg`} alt="" /> : <span />}<h3>{s.title}</h3><p>{s.desc}</p><a className="v-btn line" href={msg('des informations sur : ' + s.title)}>{T('savoir')}</a></article> })}
        {P.title && <article id="perfectionnement" className="v-panel"><img data-slot="perfectionnement" src="/photos/voiture.jpg" alt="" /><h3>{P.title}</h3><div><p>{P.text}</p><button className="v-btn" aria-haspopup="dialog" onClick={() => setPerf(true)}>{T('modalites')}</button></div><a className="v-btn line" href={msg('des informations sur le perfectionnement.')}>{T('savoir')}</a></article>}
        {simu?.actif && <article id="conception-simulateurs" className="v-panel v-simu">{simu.photo ? <img src={simu.photo} alt={simu.alt} /> : <i aria-hidden="true" />}<h3>{simu.titre}</h3><p>{simu.court}</p><div><a className="v-btn" href={lienSur(simu.lien1)}>{simu.bouton1}</a> <a className="v-btn line" href={lienSur(simu.lien2)}>{simu.bouton2}</a></div></article>}</div></section>,
    etapes: <section className="v-sec v-warm"><Titre t={o.titre || T('t_etapes')} /><img className="v-large" data-slot="inscription" alt="" hidden /><ol className="v-rows">{c.steps.map((s, i) => <li key={i} className="v-panel v-etape"><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      {c.documents.length > 0 && <div className="v-acc v-docs" id="documents"><h3>{T('pieces')}</h3>{c.documents.map(d => <details key={d.id} className="v-panel"><summary>{d.name}</summary><dl>{[['À quoi elle sert', d.purpose], ['Où l’obtenir', d.where], ['Comment', d.how], ['Conditions', d.conditions], ['À savoir', d.info]].filter(x => x[1]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></details>)}</div>}</section>,
    avis: <>{avis.length > 0 && <section className="v-sec" id="avis"><Titre t={o.titre || T('t_avis')} />
      <div className="v-car" ref={piste}>{avis.map((t, i) => <figure key={i}><small>{t.exemple ? 'Exemple de démonstration' : t.date}</small><blockquote>{t.texte}</blockquote>{!t.exemple && Number(t.note) > 0 && <p>Note : {t.note} / 5</p>}<figcaption>{t.photo && t.accord ? <img src={t.photo} alt="" /> : <i className="v-ini" aria-hidden="true">{String(t.prenom ?? '?').slice(0, 1)}</i>}<b>{t.prenom}</b><span>{t.formation}</span></figcaption></figure>)}</div>
      <p className="v-center v-fleches"><button aria-label="Témoignage précédent" onClick={() => glisse(-1)}><span>←</span></button><button aria-label="Témoignage suivant" onClick={() => glisse(1)}><span>→</span></button></p></section>}</>,
    partenaires: <>{parts.length > 0 && <section className="v-sec"><Titre t={o.titre || T('t_partenaires')} /><div className="v-grid">{parts.map((p, i) => <article key={i}>{p.logo && <img className="v-part" src={p.logo} alt="" />}<small>{p.type}</small><h3>{p.nom}</h3><p>{p.description}</p>{/^https?:\/\//.test(p.lien) && <a href={p.lien} target="_blank" rel="noopener noreferrer">Visiter le site</a>}</article>)}</div></section>}</>,
    espace: <>{<section className="v-shots">{[1, 2, 3, 4].map(n => <img key={n} src={`${base}/slots/ecran-${n}`} alt="Espace élève" hidden={!ecrans.includes(n)} ref={el => { if (el?.complete && el.naturalWidth && !ecrans.includes(n)) setEcrans(a => a.includes(n) ? a : [...a, n]) }} onLoad={() => setEcrans(a => a.includes(n) ? a : [...a, n])} />)}</section>}</>,
    galerie: <>{photos.length > 0 && <section className="v-sec"><Titre t={o.titre || T('t_galerie')} /><div className="v-grid">{photos.map(p => <figure key={p.id}><img src={`${base}/${p.path}`} alt={p.caption || 'Auto-école'} />{p.caption}</figure>)}</div></section>}</>,
    faq: <section className="v-sec v-color" id="faq"><Titre t={o.titre || T('t_faq')} /><Faq liste={x.faq} /></section>,
    contact: <section className="v-sec v-center" id="contact"><Titre t={o.titre || cta.titre} s={o.texte || cta.texte} /><a className="v-btn" href={msg('je souhaite prendre rendez-vous.')}>{T('contacter')}</a> {tel && <a className="v-btn line" href={'tel:+' + tel}>{T('appeler')}</a>}<p>{c.appointment.text}</p><img className="v-large" data-slot="contact" alt="" hidden />
      {ag && <MiniMap dark={false} height={360} label="Carte de l’agence" markers={[{ id: 'a', lat: ag.lat, lng: ag.lng, label: c.agency.name, sub: c.agency.address, kind: 'agency' }]} selected="a" />}
      {lieux.length > 0 && <ul>{lieux.map(p => <li key={p.id}><a href={`https://www.google.com/maps/search/?api=1&query=${coord(p.lat, p.lng)!.lat},${coord(p.lat, p.lng)!.lng}`}>{p.name}</a> {p.address}<NavLinks {...coord(p.lat, p.lng)!} /></li>)}</ul>}</section>,
  }
  const sous: Record<string, [string, string, string?][]> = {
    tarifs: [...c.formations.map(f => { const [p, d] = SPEC(f.title); return [PERMIS[p] ? `${p} : ${{ moto: 'moto', voiture: 'voiture', camion: 'poids lourd' }[PERMIS[p]]}` : d || p, PERMIS[p] ? '#permis-' + PERMIS[p] : '#tarifs'] as [string, string] }), ...(P.title ? [['Cours de perfectionnement', '#perfectionnement'] as [string, string]] : [])],
    '/adaptation': [['Solutions d’adaptation', '/adaptation#solutions'], ['Commandes adaptées', '#adaptation'], ['Accompagnement personnalisé', '/adaptation#demande']],
    avis: avis.length ? [['Avis et retours des élèves', '#avis']] : [],
    faq: [...new Set(x.faq.map(f => f.cat || 'Informations pratiques'))].map(k => [k, '#faq', k] as [string, string, string]),
    contact: [['Nous contacter', '#contact'], ['WhatsApp', msg('j’ai une question.')], ...(tel ? [['Téléphone', 'tel:+' + tel] as [string, string]] : []), ['Demande de renseignements', msg('je souhaite des renseignements.')]],
    '/vehicule': [['Découvrir le véhicule en 3D', '/vehicule']],
    '/simulateurs': [['Conception de simulateurs', '/simulateurs'], ['Demander un devis', '/simulateurs#devis']],
  }
  if (seul) return <div className="v1">{S[seul]}</div>
  return (<div className="v1" id="accueil">
    <nav className="v-nav"><a className="v-logo" href="#accueil"><Volant size={34} />AUTO’NOMIE</a>
      <div className={menu ? 'v-links open' : 'v-links'} onClick={e => { const l = (e.target as HTMLElement).closest('a'); if (l) { l.blur(); setMenu(false); setPanneau('') } }} onKeyDown={e => { if (e.key === 'Escape') { setPanneau(''); (document.activeElement as HTMLElement)?.blur() } }}>
        {[...NAV, ['Véhicule', '/vehicule']].filter(n => n[1] !== '/simulateurs' || simu?.actif !== false).map(([l, h]) => <div key={h} className={'v-item' + (panneau === h ? ' on' : '')} onPointerLeave={e => e.pointerType === 'mouse' && setPanneau('')}>
          <a href={h.startsWith('/') ? h : '#' + h}>{l}</a>
          {sous[h]?.length > 0 && <><button className="v-chev" aria-expanded={panneau === h} aria-label={`Rubriques : ${l}`} onClick={() => setPanneau(panneau === h ? '' : h)}>▾</button>
            <div className="v-sous" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.x}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.y}px`) }}>{sous[h].map(([t, href, cat], n) => <a key={t} style={{ '--i': n } as React.CSSProperties} href={href} onClick={() => cat && dispatchEvent(new CustomEvent('faq-cat', { detail: cat }))}>{t}</a>)}</div></>}</div>)}
        {pages.map(p => <a key={p.slug} href={'/p/' + p.slug}>{p.title}</a>)}</div>
      <a className="v-btn glass" href="/login">Espace élève</a><button className="v-btn glass v-menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button></nav>
    {corps ?? Object.entries(S).map(([k, v]) => <Fragment key={k}>{v}</Fragment>)}
    <footer className="v-foot">
      <div><a className="v-logo" href="#accueil"><Volant size={48} />AUTO’NOMIE</a><p>{foot.presentation}</p><p>{foot.accroche}</p></div>
      <div><b>Navigation</b>{[['Accueil', 'accueil'], ['Formations', 'tarifs'], ['Adaptation automobile', 'adaptation'], ['Mécanique', 'mecanique'], ['Simulateurs', 'simulateurs'], ['Tarifs', 'tarifs']].map(([l, h]) => <a key={l} href={'#' + h}>{l}</a>)}</div>
      <div><b>Informations</b><a href="#faq">FAQ</a><a href={c.documents.length ? '#documents' : '#contact'}>Documents d’inscription</a><a href="#contact">Contact et localisation</a><a href="/login">Espace élève</a></div>
      <div><b>Contact</b>{tel && <a href={'tel:+' + tel}>{c.contact.phone}</a>}<a href={msg('j’ai une question.')}>WhatsApp</a><p>{c.contact.address}</p><p>{c.contact.hours}</p></div>
      <div className="v-bas"><span>{T('mention')}</span><span>© {new Date().getFullYear()} AUTO’NOMIE</span>{[['mentions', 'Mentions légales'], ['confidentialite', 'Politique de confidentialité'], ['conditions', 'Conditions d’utilisation']].map(([k, l]) => <button key={k} onClick={() => setLegal(k)}>{l}</button>)}</div>
    </footer>
    <Haut />
    {perf && <dialog className="v-panel v-perf" aria-label={P.title} ref={d => { if (d && !d.open) d.showModal() }} onClose={() => setPerf(false)} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}><div>
      <form method="dialog"><button className="v-btn line">Fermer</button></form><h2>{P.title}</h2>{P.price && <strong>{P.price}</strong>}
      <div className="v-perf-blocs">{([['Modalités', P.modalities], ['Conditions', P.conditions], ['À savoir', [P.info]]] as [string, string[]][]).filter(([, l]) => l.some(Boolean)).map(([t, l]) => <section key={t}><h3>{t}</h3><ul>{l.filter(Boolean).map((v, i) => <li key={i}>{v}</li>)}</ul></section>)}</div>
      <div className="v-perf-photos">{[1, 2, 3].map(n => <img key={n} data-slot={`perfectionnement-${n}`} alt="" hidden />)}</div>
      <a className="v-btn" href={msg('des informations sur le perfectionnement.')}>Demander des renseignements</a></div></dialog>}
    {legal && <dialog className="v-panel v-legal" ref={d => { if (d && !d.open) d.showModal() }} onClose={() => setLegal('')}><form method="dialog"><button className="v-btn line">Fermer</button></form><Riche t={x.legal[0]?.[legal]} />{legal === 'mentions' && <p>Création du site : @KernelPanic</p>}</dialog>}
  </div>)
}
