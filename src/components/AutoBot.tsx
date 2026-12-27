'use client'
import './autobot.css'
import BotImg from './BotImg'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { waLink } from '@/lib/wa'
import type { Bot } from '@/lib/bot'
type M = { role: 'user' | 'assistant'; content: string }
export default function AutoBot() {
  const path = usePathname() ?? '', cache = /^\/(admin|eleve|login|connexion)/.test(path)
  const [cfg, setCfg] = useState<{ bot: Bot; tel: string; wa: string } | null>(null), [open, setOpen] = useState(false), [bulle, setBulle] = useState(false)
  const [msgs, setMsgs] = useState<M[]>([]), [q, setQ] = useState(''), [busy, setBusy] = useState(false), [ok, setOk] = useState(false), [range, setRange] = useState(false)
  const conv = useRef(''), fin = useRef<HTMLDivElement>(null)
  const lire = (k: string) => { try { return sessionStorage.getItem(k) } catch { return null } }
  const ecrire = (k: string, v: string) => { try { sessionStorage.setItem(k, v) } catch {} }
  useEffect(() => {
    if (cache || cfg) return
    fetch('/api/autobot').then(r => r.json()).then(setCfg).catch(() => {})
    conv.current = lire('bot-conv') || crypto.randomUUID(); ecrire('bot-conv', conv.current)
    try { setMsgs(JSON.parse(lire('bot-msgs') || '[]')) } catch {}
    setOk(!!lire('bot-ok')); if (!lire('bot-vu')) setBulle(true)
  }, [cache, cfg])
  useEffect(() => { fin.current?.scrollIntoView({ block: 'nearest' }) }, [msgs, busy, open])
  // Téléphone : AutoBot s’écarte pendant le défilement et la bulle se ferme seule, pour ne pas cacher les boutons
  useEffect(() => {
    if (!matchMedia('(max-width:1023px)').matches) return
    let t: ReturnType<typeof setTimeout>
    const defile = () => { setRange(true); setBulle(false); clearTimeout(t); t = setTimeout(() => setRange(false), 900) }
    addEventListener('scroll', defile, { passive: true })
    return () => { removeEventListener('scroll', defile); clearTimeout(t) }
  }, [])
  useEffect(() => {
    if (!bulle || !matchMedia('(max-width:1023px)').matches) return
    const t = setTimeout(() => { setBulle(false); ecrire('bot-vu', '1') }, 6000)
    return () => clearTimeout(t)
  }, [bulle])
  if (cache || !cfg?.bot.actif) return null
  const { bot } = cfg, wa = waLink(cfg.wa, 'Bonjour AUTO’NOMIE, j’ai une question.')
  const fermerBulle = () => { setBulle(false); ecrire('bot-vu', '1') }
  async function envoyer(texte: string) {
    if (!texte.trim() || busy) return
    const suite: M[] = [...msgs, { role: 'user', content: texte.trim() }]; setMsgs(suite); setQ(''); setBusy(true)
    let reponse = 'Je n’arrive pas à répondre pour le moment. Contactez notre équipe.'
    try { const r = await fetch('/api/autobot', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ conv: conv.current, messages: suite }) }); reponse = (await r.json()).reponse || reponse } catch {}
    const tout: M[] = [...suite, { role: 'assistant', content: reponse }]; setMsgs(tout); ecrire('bot-msgs', JSON.stringify(tout.slice(-30))); setBusy(false)
  }
  const image = /^(\/(?!\/)|https:\/\/)/.test(bot.image) ? bot.image : '/autobot.webp'
  return <div className="bot" style={bot.couleur ? { '--bot': bot.couleur } as React.CSSProperties : undefined}>
    {open && <div className="bot-win" role="dialog" aria-label={bot.nom} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <header><b>{bot.nom}</b><button aria-label="Effacer la conversation" onClick={() => { setMsgs([]); ecrire('bot-msgs', '[]') }}>Effacer</button><button aria-label="Fermer" onClick={() => setOpen(false)}>✕</button></header>
      <div className="bot-fil" aria-live="polite"><p>{bot.accueil}</p>{msgs.map((m, i) => <p key={i} className={m.role}>{m.content}</p>)}{busy && <p className="points" aria-label="AutoBot réfléchit"><i /><i /><i /></p>}<div ref={fin} /></div>
      {!ok ? <div className="bot-ok"><small>{bot.notice}</small><button onClick={() => { setOk(true); ecrire('bot-ok', '1') }}>J’ai compris, discuter</button></div> : <>
        {!msgs.length && <div className="bot-sug">{bot.suggestions.split('\n').filter(Boolean).map(s => <button key={s} onClick={() => envoyer(s)}>{s}</button>)}</div>}
        <form onSubmit={e => { e.preventDefault(); envoyer(q) }}><input autoFocus value={q} maxLength={600} onChange={e => setQ(e.target.value)} aria-label="Votre question" placeholder="Votre question…" /><button disabled={busy}>Envoyer</button></form></>}
      <nav>{wa && <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}{cfg.tel && <a href={'tel:' + cfg.tel.replace(/\s/g, '')}>Appeler</a>}<a href="/adaptation#demande">Demande ou rendez-vous</a></nav>
    </div>}
    {!open && bulle && <div className="bot-bulle"><span>{bot.bulle}</span><button aria-label="Fermer la bulle" onClick={fermerBulle}>✕</button></div>}
    <button className={`bot-fab${busy ? ' pense' : ''}${range ? ' range' : ''}`} aria-label={`Discuter avec ${bot.nom}`} aria-expanded={open} onClick={() => { setOpen(!open); fermerBulle() }}>
      <span className={image === '/autobot.webp' ? 'duo' : undefined}><BotImg src={image} couleur={bot.couleur} />{image === '/autobot.webp' && <><BotImg className="salut" src="/autobot-salut.webp" couleur={bot.couleur} /><i style={{ left: '50.2%', top: '20.4%' }} /><i style={{ left: '71.4%', top: '19.8%' }} /></>}</span></button>
  </div>
}
