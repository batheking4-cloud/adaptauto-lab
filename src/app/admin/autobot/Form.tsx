'use client'
import { useState } from 'react'
import Media from '@/lib/cms/Media'
import BotImg from '@/components/BotImg'
import type { Bot } from '@/lib/bot'
import { oublier, purger, reglages, savoir, testerIA } from './actions'
export default function Form({ pub0, cfg0, savoir0, inconnues, stats, cle }: { pub0: Bot; cfg0: any; savoir0: any[]; inconnues: any[]; stats: number[]; cle: boolean }) {
  const [p, setP] = useState(pub0), [c, setC] = useState(cfg0), [k, setK] = useState(savoir0), [msg, setMsg] = useState('')
  const dire = (a: Promise<string>) => a.catch(() => 'Échec, réessayez.').then(m => { setMsg(m); return m })
  const maj = (id: string, v: any) => setK(l => l.map(x => x.id === id ? { ...x, ...v } : x))
  const ajouter = (question = '') => setK(l => [{ id: crypto.randomUUID(), question, reponse: '', publie: true }, ...l])
  const champ = (l: string, v: any, f: (s: string) => void, long = false) => <label style={{ display: 'grid', gap: 4 }}>{l}{long ? <textarea className="input" rows={3} value={v} onChange={e => f(e.target.value)} /> : <input className="input" value={v} onChange={e => f(e.target.value)} />}</label>
  return <><h1>AutoBot</h1><p>{cle ? 'Intelligence artificielle configurée.' : 'Mode sans IA : ajoutez GEMINI_API_KEY (gratuite) dans Vercel.'} Questions conservées : {stats[0]}, dont {stats[1]} sur 7 jours.</p><button className="btn" onClick={() => { setMsg('Test en cours…'); dire(testerIA()) }}>Tester l’IA</button><p role="status">{msg}</p>
    <div className="card" style={{ padding: 16, display: 'grid', gap: 10 }}>
      <label><input type="checkbox" checked={p.actif} onChange={e => setP({ ...p, actif: e.target.checked })} /> AutoBot activé</label>
      {([['nom', 'Nom'], ['bulle', 'Bulle de bienvenue'], ['accueil', 'Message d’accueil'], ['suggestions', 'Services proposés (une question par ligne)'], ['notice', 'Information de confidentialité']] as const).map(([key, l]) => <div key={key}>{champ(l, p[key], v => setP({ ...p, [key]: v }), key === 'suggestions' || key === 'notice')}</div>)}
      <fieldset style={{ display: 'grid', gap: 10, padding: 12 }}><legend>Couleur d’AutoBot</legend>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button type="button" className="btn" style={{ width: 'auto' }} aria-pressed={!p.couleur} onClick={() => setP({ ...p, couleur: '' })}>D’origine</button>
          {([['#d5202e', 'Rouge'], ['#ee7410', 'Orange'], ['#e0a800', 'Or'], ['#15955a', 'Vert'], ['#0f9aa8', 'Turquoise'], ['#7443c9', 'Violet'], ['#c92f7d', 'Rose'], ['#59636e', 'Graphite']] as const).map(([c, n]) => <button type="button" key={c} title={n} aria-label={n} aria-pressed={p.couleur === c} onClick={() => setP({ ...p, couleur: c })} style={{ width: 36, height: 36, borderRadius: '50%', background: c, border: '2px solid #fff', boxShadow: p.couleur === c ? `0 0 0 3px ${c}` : '0 1px 4px #0006' }} />)}
          <label>Autre <input type="color" value={p.couleur || '#1d4f91'} onChange={e => setP({ ...p, couleur: e.target.value })} /></label></div>
        <div style={{ width: 130 }}><BotImg src={p.image} couleur={p.couleur} /></div><small>Cliquez sur « Enregistrer » pour appliquer sur le site.</small></fieldset>
      <b>Mascotte</b><Media value={p.image} onChange={v => setP({ ...p, image: v || '/autobot.webp' })} />
      {champ('Instructions de comportement', c.instructions, v => setC({ ...c, instructions: v }), true)}
      {champ('Modèle d’IA (Anthropic)', c.modele, v => setC({ ...c, modele: v }))}
      {champ('Conservation des conversations (jours)', c.conservation_jours, v => setC({ ...c, conservation_jours: +v }))}
      {champ('Réponses IA maximum par 24 h', c.limite_jour, v => setC({ ...c, limite_jour: +v }))}
      <button className="btn" onClick={() => dire(reglages(p, c))}>Enregistrer</button></div>
    <h2>Questions sans réponse</h2>{inconnues.length ? inconnues.map(q => <p key={q.id}>{q.question} <button onClick={() => ajouter(q.question)}>Répondre</button></p>) : <p>Aucune.</p>}
    <h2>Connaissances et réponses</h2><button className="btn" onClick={() => ajouter()}>Ajouter</button>
    {k.map(x => <div key={x.id} className="card" style={{ padding: 14, display: 'grid', gap: 8 }}>{champ('Question', x.question, v => maj(x.id, { question: v }))}{champ('Réponse', x.reponse, v => maj(x.id, { reponse: v }), true)}
      <label><input type="checkbox" checked={x.publie} onChange={e => maj(x.id, { publie: e.target.checked })} /> Utilisée par AutoBot</label>
      <span><button onClick={() => dire(savoir(x))}>Enregistrer</button> <button onClick={async () => { if (confirm('Supprimer ?') && !await dire(oublier(x.id))) setK(l => l.filter(y => y.id !== x.id)) }}>Supprimer</button></span></div>)}
    <button onClick={() => confirm('Effacer toutes les conversations ?') && dire(purger())}>Effacer les conversations</button></>
}
