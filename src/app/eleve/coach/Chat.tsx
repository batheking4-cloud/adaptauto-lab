'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
type M = { role: 'user' | 'assistant'; content: string; liens?: { titre: string; url: string }[] }
export default function Chat({ user, idees }: { user: string; idees: string[] }) {
  const [convs, setConvs] = useState<M[][]>([[]]), [i, setI] = useState(0), [q, setQ] = useState(''), [busy, setBusy] = useState(false)
  const fin = useRef<HTMLDivElement>(null), cle = 'coach:' + user, msgs = convs[i] ?? []
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(cle) ?? 'null'); if (v?.length) setConvs(v) } catch {} }, [cle])
  useEffect(() => { fin.current?.scrollIntoView({ block: 'nearest' }) }, [msgs.length, busy])
  const garder = (n: number, m: M[]) => setConvs(c => { const v = c.map((x, j) => j === n ? m.slice(-30) : x); try { localStorage.setItem(cle, JSON.stringify(v)) } catch {} return v })
  async function envoyer(t: string) {
    if (!t.trim() || busy) return
    const n = i, suite: M[] = [...msgs, { role: 'user', content: t.trim() }]
    garder(n, suite); setQ(''); setBusy(true)
    let r: M = { role: 'assistant', content: 'Connexion perdue. Réessaie.' }
    try { const d = await (await fetch('/api/coach', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: suite }) })).json(); r = { role: 'assistant', content: d.reponse, liens: d.liens } } catch {}
    garder(n, [...suite, r]); setBusy(false)
  }
  return <div className="co">
    <header><h1>Mon coach</h1><button type="button" disabled={busy || !msgs.length} onClick={() => { setConvs(c => [[], ...c.filter(x => x.length)].slice(0, 10)); setI(0) }}>+ Nouvelle</button></header>
    {convs.length > 1 && <select aria-label="Anciennes conversations" value={i} disabled={busy} onChange={e => setI(Number(e.target.value))}>{convs.map((c, j) => <option key={j} value={j}>{c[0]?.content.slice(0, 40) || 'Nouvelle conversation'}</option>)}</select>}
    {!msgs.length && <><p>Je réponds à partir des cours d’AUTO’NOMIE. N’écris pas d’informations personnelles.</p>{idees.map(x => <button key={x} type="button" className="co-idee" onClick={() => envoyer(x)}>{x}</button>)}</>}
    {msgs.map((m, j) => <div key={j} className={`co-b ${m.role}`}>{m.content}{m.liens?.map(l => <Link key={l.url} href={l.url}>📘 {l.titre}</Link>)}</div>)}
    {busy && <div className="co-b assistant" role="status">Le coach écrit…</div>}
    <div ref={fin} />
    <form onSubmit={e => { e.preventDefault(); envoyer(q) }}><input value={q} onChange={e => setQ(e.target.value)} placeholder="Ta question sur le code" aria-label="Ta question" maxLength={600} /><button disabled={busy || !q.trim()} aria-label="Envoyer">➤</button></form>
  </div>
}
