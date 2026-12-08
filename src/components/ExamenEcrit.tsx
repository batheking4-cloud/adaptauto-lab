'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
type Slide = { slide_no: number; series: string; quiz_id: string | null; status: string; question_count: number }
type Best = { correct: number; total: number; passed: boolean | null; n: number }
const WARN: [string, string, string][] = [
  ['📵', 'Le téléphone doit être complètement éteint', 'Avant d’entrer dans la salle, le téléphone doit être totalement éteint.'],
  ['✈️', 'Le mode avion ne suffit pas', 'Le mode avion ne remplace pas l’extinction : un téléphone allumé est strictement interdit, même en mode avion.'],
  ['🕐', 'Ne consulte jamais l’heure sur ton téléphone', 'Le téléphone est censé être éteint : tu ne peux donc pas t’en servir pour voir l’heure pendant l’épreuve.'],
]
const STEPS: [string, string, string, string][] = [
  ['🏫', 'Organisation de la salle', 'La salle d’examen est organisée en 12 rangées de chaises.', 'info'],
  ['🪑', 'Ton numéro de place = ta diapositive', 'Chaque candidat a une place déterminée. La diapositive qu’il reçoit correspond à sa position : place n°7 = diapositive n°7.', 'info'],
  ['📚', 'Le déroulement des diapositives', 'Tu ne sais pas à l’avance laquelle te sera attribuée : tu dois maîtriser les 12 diapositives.', 'info'],
  ['📝', 'Nombre de questions par diapositive', 'Chaque diapositive comporte exactement 25 questions.', 'info'],
  ['⏱️', 'Durée de l’épreuve : 15 minutes', 'Un chronomètre général démarre dès le début de l’examen. Il ne peut pas être arrêté (même si tu actualises la page ou mets l’audio en pause) et l’examen se termine automatiquement à 0.', 'must'],
  ['⚠️', 'Nombre de fautes autorisées', 'Tu peux faire au maximum 4 erreurs.', 'must'],
  ['🏁', 'Réussite ou échec', 'Admis : de 0 à 4 erreurs, soit au minimum 21 bonnes réponses sur 25. Échoué : dès 5 erreurs.', 'fail'],
]
function Room() {
  const order = [7, 3, 11, 5, 9, 1, 12, 4, 8, 2, 10, 6]; const [k, setK] = useState(0)
  useEffect(() => { const t = setInterval(() => setK(x => (x + 1) % order.length), 3200); return () => clearInterval(t) }, [])
  const seat = order[k]
  return (<div className="glass p-5 grid gap-5">
    <div className="flex justify-between items-center gap-3 flex-wrap"><p className="font-semibold">🚪 Entrée → ta place → ta diapositive</p>
      <p key={seat} className="font-semibold" style={{ color: 'var(--accent)', animation: 'pop .4s ease both' }}>Place n°{seat} → Diapositive {String(seat).padStart(2, '0')}</p></div>
    <div className="room">{Array.from({ length: 12 }, (_, i) => i + 1).map(n => (<div key={n} className={`seat${n === seat ? ' on' : ''}`}><span className="muted" style={{ fontSize: 10 }}>Rangée {n}</span><span className="chair" aria-hidden="true">🪑</span><b>{n}</b>
      {n === seat && <span key={'c' + seat} className="cand" aria-hidden="true">🧑‍🎓</span>}{n === seat && <span key={'s' + seat} className="sl" aria-hidden="true">📄 {String(n).padStart(2, '0')}</span>}</div>))}</div>
    <p className="muted text-sm">12 rangées de chaises · une place = une diapositive.</p></div>)
}
type Other = { id: string; title: string; description: string; duration_min: number | null; pass_score: number }
export default function ExamenEcrit({ slides, best, accepted, others = [] }: { slides: Slide[]; best: Record<string, Best>; accepted: boolean; others?: Other[] }) {
  const [step, setStep] = useState<'intro' | 'grid'>(accepted ? 'grid' : 'intro')
  function start() { document.cookie = 'ecrit_ok=1; path=/; max-age=7200; samesite=lax'; setStep('grid'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const list: Slide[] = Array.from({ length: 12 }, (_, i) => slides.find(s => s.slide_no === i + 1) ?? { slide_no: i + 1, series: `B${i + 1}`, quiz_id: null, status: 'soon', question_count: 0 })
  const card = ([ic, t, d, k]: [string, string, string, string], n: number) => (<div key={t} className={`glass rule ${k}`} style={{ animationDelay: `${n * .07}s` }}><span className="ri" aria-hidden="true">{ic}</span>
    <div><p className="muted" style={{ fontSize: 11, letterSpacing: '.12em' }}>ÉTAPE {n + 1}</p><p className="font-semibold">{t}</p><p className="muted text-sm" style={{ lineHeight: 1.6 }}>{d}</p></div></div>)
  if (step === 'intro') return (
    <main className="max-w-4xl mx-auto p-3 sm:p-5 pb-8 grid gap-6">
      <Link href="/eleve" className="back">← Retour</Link>
      <header className="grid gap-2 text-center"><p className="muted text-sm" style={{ letterSpacing: '.14em' }}>EXAMEN BLANC · ÉPREUVE ÉCRITE</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight" style={{ textTransform: 'uppercase' }}>Conditions de l’examen écrit au Sénégal</h1></header>
      <section aria-labelledby="warn" className="grid gap-3"><h2 id="warn" className="font-semibold" style={{ color: '#ff453a', letterSpacing: '.06em' }}>⚠ AVERTISSEMENTS IMPORTANTS : À NE JAMAIS OUBLIER</h2>
        {WARN.map(([ic, t, d], i) => <div key={t} className="glass rule fail" style={{ animationDelay: `${i * .08}s` }}><span className="ri" aria-hidden="true">{ic}</span><div><p className="font-semibold">{t}</p><p className="muted text-sm" style={{ lineHeight: 1.6 }}>{d}</p></div></div>)}</section>
      <section aria-labelledby="flow" className="grid gap-3"><h2 id="flow" className="font-semibold" style={{ letterSpacing: '.06em' }}>DÉROULEMENT DE L’ÉPREUVE</h2>
        {STEPS.slice(0, 2).map((r, i) => card(r, i))}<Room />{STEPS.slice(2).map((r, i) => card(r, i + 2))}</section>
      <button className="btn" onClick={start} style={{ fontSize: 17, padding: '16px 22px' }}>J’AI COMPRIS — COMMENCER</button></main>)
  return (
    <main className="max-w-5xl mx-auto p-3 sm:p-5 pb-8 grid gap-5">
      <Link href="/eleve" className="back">← Retour</Link>
      <header className="grid gap-1"><h1 className="text-3xl font-semibold tracking-tight">Choisis ta diapositive</h1>
        <p className="muted">Le jour J, tu ne sais pas laquelle tu recevras : entraîne-toi sur les 12. 25 questions · 4 erreurs maximum.</p></header>
      <section className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">{list.map((s, i) => { const on = s.status === 'available' && !!s.quiz_id; const b = s.quiz_id ? best[s.quiz_id] : undefined
        const inner = (<><span className="muted text-xs" style={{ letterSpacing: '.12em' }}>DIAPOSITIVE</span><span className="num">{String(s.slide_no).padStart(2, '0')}</span><span className="muted text-xs">Série {s.series}</span>
          {on ? (b ? <span className="text-sm" style={{ color: b.passed ? '#30d158' : '#ff6b6b', fontWeight: 700 }}>Meilleur : {b.correct}/{b.total} · {b.passed ? 'ADMIS' : 'ÉCHOUÉ'}</span> : <span className="text-sm" style={{ color: 'var(--accent)', fontWeight: 700 }}>Commencer →</span>)
            : <span className="text-sm" style={{ fontWeight: 700 }}>🔒 {s.status === 'incomplete' ? `Incomplète · ${s.question_count}/25` : 'Bientôt disponible'}</span>}</>)
        return on ? <Link key={s.slide_no} href={`/eleve/jouer/${s.quiz_id}`} className="glass slidecard" style={{ animationDelay: `${i * .05}s` }}>{inner}</Link>
          : <div key={s.slide_no} className="glass slidecard off" aria-disabled="true" style={{ animationDelay: `${i * .05}s` }}>{inner}</div> })}</section>
      {others.length > 0 && <section className="grid gap-3"><h2 className="text-xl font-semibold">Autres examens blancs</h2>{others.map(o => <Link key={o.id} href={`/eleve/jouer/${o.id}`} className="glass p-5 block" style={{ textDecoration: 'none', color: 'inherit' }}><p className="font-semibold">{o.title}</p><p className="muted text-sm">{o.description}{o.duration_min ? ` ${o.duration_min} min ·` : ''} réussite à {o.pass_score} %</p></Link>)}</section>}
      <button className="back" onClick={() => setStep('intro')}>↺ Revoir les conditions</button></main>)
}
