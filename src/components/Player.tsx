'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { clockStart, clockLeft, clockClear } from '@/lib/examClock'
import ShareWin from './ShareWin'
type Opt = { id: string; text: string }
type Q = { id: string; text: string; qtype: string; options: Opt[]; image_path?: string | null; audio_path?: string | null; audio_text?: string | null; statement_text?: string | null; autoplay?: boolean }
export type Quiz = { id: string; kind: string; title: string; intro_text: string; outro_text: string; duration_min: number | null; pass_score: number; questions: Q[]; intro_audio?: string | null; outro_audio?: string | null; slide_no?: number | null; statement_text?: string | null }
type Det = { question_id: string; text: string; selected: string[]; correct_ids: string[]; is_correct: boolean; explanation: string; options: Opt[]; image_path?: string | null }
type Res = { score_pct: number; correct: number; wrong: number; total: number; passed: boolean | null; pass_score: number; details: Det[] }
type Fb = { is_correct: boolean; correct_ids: string[]; explanation: string; correction_audio_path?: string | null }
const reseau = (m: string) => /fetch|network|load failed/i.test(m) && matchMedia('(pointer: coarse)').matches ? 'Connexion perdue. Vérifie ton réseau puis réessaie.' : m
const DECOR: [string, number, number][] = [['🚗', 6, 22], ['🚦', 90, 30], ['🛑', 12, 62], ['⚠️', 84, 70], ['🚸', 50, 12]]
function Car({ mood }: { mood: string }) {
  return (<svg className={`gcar ${mood}`} viewBox="0 0 160 90" aria-hidden="true">
    <rect x="10" y="38" width="140" height="34" rx="14" fill="#e5383b" /><path d="M38 38 56 14H104L126 38Z" fill="#e5383b" />
    <path d="M50 38 62 20H82V38Z" fill="#d9efff" /><path d="M88 38V20H101L116 38Z" fill="#d9efff" />
    <circle cx="68" cy="31" r="6" fill="#fff" /><circle cx="70" cy="31" r="3" fill="#222" /><circle cx="97" cy="31" r="6" fill="#fff" /><circle cx="99" cy="31" r="3" fill="#222" />
    <path d={mood === 'sad' ? 'M72 58Q83 50 94 58' : 'M72 52Q83 62 94 52'} stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <circle cx="146" cy="52" r="6" fill="#ffe27a" /><circle cx="44" cy="74" r="13" fill="#2b2d33" /><circle cx="44" cy="74" r="6" fill="#cfd3da" /><circle cx="116" cy="74" r="13" fill="#2b2d33" /><circle cx="116" cy="74" r="6" fill="#cfd3da" /></svg>)
}
export default function Player({ quiz, practice = false, preview = false, back = '/eleve', notice, session, restart }: { quiz: Quiz; practice?: boolean; preview?: boolean; back?: string; notice?: string; session?: string; restart?: string }) {
  const sb = createClient(); const router = useRouter(); const exam = quiz.kind === 'exam' && !practice
  const [phase, setPhase] = useState<'intro' | 'play' | 'end'>('intro'); const [i, setI] = useState(0); const [sel, setSel] = useState<string[]>([])
  const [fb, setFb] = useState<Fb | null>(null); const answers = useRef<any[]>([]); const [res, setRes] = useState<Res | null>(null)
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [left, setLeft] = useState((quiz.duration_min ?? 0) * 60)
  const [paused, setPaused] = useState(false); const [mood, setMood] = useState<'idle' | 'happy' | 'sad'>('idle'); const done = useRef(false)
  const [locked, setLocked] = useState(false); const lockRef = useRef(false); const [audioNote, setAudioNote] = useState(''); const curSrc = useRef<string | null>(null); const failedFor = useRef<string | null>(null); const watchdog = useRef<any>(null)
  const q = quiz.questions[i]
  const isSlideQ = !!q?.image_path?.startsWith('/diapos/')
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`
  // Audio automatique : file d'attente (audio de présentation de la diapositive, puis audio de la question), un seul fichier à la fois.
  // Pendant l'audio de présentation les réponses sont verrouillées ; elles ne se débloquent qu'à sa fin effective (ou en cas d'erreur, pour ne jamais bloquer l'élève).
  const aud = useRef<HTMLAudioElement | null>(null); const queue = useRef<string[]>([]); const skipFirst = useRef(false); const [audioState, setAudioState] = useState<'none' | 'playing' | 'paused'>('none')
  const introPath = quiz.intro_audio ?? null
  const unlock = () => { lockRef.current = false; setLocked(false); clearTimeout(watchdog.current) }
  const lockForIntro = () => { lockRef.current = true; setLocked(true); clearTimeout(watchdog.current); watchdog.current = setTimeout(() => { setAudioNote('L’audio n’a pas démarré : tu peux continuer.'); unlock() }, 8000) }
  const attemptRef = useRef(0)
  function playSrc(a: HTMLAudioElement, path: string) { curSrc.current = path; failedFor.current = null; const my = ++attemptRef.current; a.src = base + path; a.currentTime = 0; a.play().catch(e => { if (my !== attemptRef.current) return; if (e?.name === 'NotAllowedError') { setAudioState('paused'); setAudioNote('Touche « Reprendre l’audio » pour écouter.'); clearTimeout(watchdog.current); if (path === introPath) unlock() } else failCurrent() }) } // un rejet tardif d'une ancienne lecture est ignoré
  function failCurrent() {
    if (failedFor.current === curSrc.current) return; failedFor.current = curSrc.current
    setAudioNote('Audio indisponible : tu peux continuer.'); if (curSrc.current === introPath) unlock()
    const a = aud.current; const nx = queue.current.shift(); if (a && nx) playSrc(a, nx); else setAudioState('none')
  }
  function ensureAudio() {
    if (!aud.current) {
      const a = new Audio()
      a.onplay = () => { if (!a.src.startsWith('data:')) setAudioState('playing') }; a.onplaying = () => clearTimeout(watchdog.current)
      a.onpause = () => setAudioState(a.ended || a.src.startsWith('data:') ? 'none' : 'paused')
      a.onerror = () => { if (!a.src.startsWith('data:')) failCurrent() }
      a.onended = () => { if (a.src.startsWith('data:')) return; if (curSrc.current === introPath) unlock(); const nx = queue.current.shift(); if (nx) playSrc(a, nx); else setAudioState('none') }
      aud.current = a
    }
    return aud.current
  }
  function playList(paths: (string | null | undefined)[]) {
    const a = ensureAudio(); const list = paths.filter(Boolean) as string[]
    queue.current = []; a.pause(); setAudioNote('')
    if (!list.length) { setAudioState('none'); unlock(); return }
    if (introPath && list[0] === introPath) lockForIntro(); else unlock()
    queue.current = list.slice(1); playSrc(a, list[0])
  }
  const stopAudio = () => { queue.current = []; aud.current?.pause(); setAudioState('none'); clearTimeout(watchdog.current) }
  const navRef = useRef<HTMLDivElement>(null)
  // Centre la pastille de la question courante UNIQUEMENT dans la barre de navigation (jamais dans la page ni dans la carte)
  useEffect(() => { const n = navRef.current, c = n?.querySelector<HTMLElement>('[data-cur]'); if (n && c && n.scrollWidth > n.clientWidth + 1) n.scrollTo({ left: c.offsetLeft - n.clientWidth / 2 + c.offsetWidth / 2, behavior: 'smooth' }) }, [i, phase])
  const togglePause = () => { const a = aud.current; if (!a) return; if (a.paused) a.play().catch(() => failCurrent()); else a.pause() }
  const PlayBtn = (path: string | null | undefined, label: string) => path ? <button type="button" className="gpill" onClick={() => playList([path])}>🔊 {label}</button> : null
  const pauseCtl = audioState !== 'none' ? <button type="button" className="gpill" onClick={togglePause} aria-label={audioState === 'playing' ? 'Mettre l’audio en pause' : 'Reprendre l’audio'}>{audioState === 'playing' ? '⏸ Pause audio' : '▶ Reprendre l’audio'}</button> : null
  useEffect(() => { if (phase !== 'play') return; if (skipFirst.current) { skipFirst.current = false; return } playList([q?.audio_path]) }, [i, phase])
  useEffect(() => { if (phase === 'end') stopAudio() }, [phase])
  useEffect(() => () => { aud.current?.pause(); clearTimeout(watchdog.current) }, [])
  useEffect(() => { if (phase !== 'play') return; for (const k of [i + 1, i + 2]) { const p = quiz.questions[k]?.image_path; if (p) { const im = new Image(); im.src = p.startsWith('/') ? p : base + p } } }, [i, phase])
  async function finish() {
    if (done.current) return; done.current = true; setBusy(true); stopAudio(); if (exam && !preview) clockClear(window.localStorage, tkey)
    if (session) {
      const { data, error } = await sb.rpc('finish_practice', { p_session: session, p_answers: answers.current.map((a: any) => ({ question_id: a.question_id, selected: a.selected })) })
      if (error) { setErr(reseau(error.message)); done.current = false } else { setRes(data as Res); setPhase('end'); router.refresh() }
      return setBusy(false)
    }
    if (practice) { const c = answers.current.filter((a: any) => a.ok).length, n = quiz.questions.length; setRes({ score_pct: Math.round(100 * c / Math.max(1, n)), correct: c, wrong: n - c, total: n, passed: null, pass_score: 0, details: [] }); setPhase('end'); return setBusy(false) }
    const { data, error } = await sb.rpc('submit_attempt', { p_quiz: quiz.id, p_answers: answers.current, p_preview: preview })
    if (error) { setErr(reseau(error.message)); done.current = false } else { setRes(data as Res); setPhase('end'); router.refresh(); if (quiz.slide_no) document.cookie = 'ecrit_ok=; path=/; max-age=0' }
    setBusy(false)
  }
  const tkey = `adaptauto_exam_t0_${quiz.id}`, totalMs = (quiz.duration_min ?? 0) * 60000, t0 = useRef(0)
  // Chronomètre général : calculé à partir de l'heure de départ mémorisée, donc impossible à arrêter (pause, actualisation, audio, onglet en arrière-plan)
  useEffect(() => { if (phase !== 'play' || !exam || !quiz.duration_min) return; const tick = () => setLeft(clockLeft(t0.current, totalMs, Date.now())); tick(); const t = setInterval(tick, 500); return () => clearInterval(t) }, [phase])
  useEffect(() => { if (phase === 'play' && exam && quiz.duration_min && left <= 0) { answers.current = withCurrent(); finish() } }, [left])
  function withCurrent() { const a = answers.current.filter(x => x.question_id !== q?.id); return q ? [...a, { question_id: q.id, selected: sel }] : a }
  const toggle = (id: string) => { if (fb || paused || lockRef.current) return; setSel(q.qtype === 'multiple' ? (sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]) : [id]) }
  async function validate() {
    if (lockRef.current) return
    setBusy(true); setErr(''); const { data, error } = await sb.rpc('check_answer', { p_question: q.id, p_selected: sel, p_record: practice && !session }); setBusy(false)
    if (error) return setErr(reseau(error.message))
    setFb(data); setMood(data.is_correct ? 'happy' : 'sad')
    answers.current = [...answers.current.filter(x => x.question_id !== q.id), { question_id: q.id, selected: sel, ok: data.is_correct }]
  }
  function next() {
    if (lockRef.current) return
    setMood('idle')
    if (!exam) { setFb(null); setSel([]); if (i + 1 >= quiz.questions.length) return void finish(); return setI(i + 1) }
    answers.current = withCurrent()
    if (i + 1 >= quiz.questions.length) { const un = quiz.questions.filter(x => !(answers.current.find(a => a.question_id === x.id)?.selected?.length)).length; if (confirm(un ? `Valider définitivement ? ${un} question(s) sans réponse compteront comme erreurs.` : 'Valider définitivement vos réponses ?')) finish(); return }
    setI(i + 1); setSel(answers.current.find(x => x.question_id === quiz.questions[i + 1].id)?.selected ?? [])
  }
  function jump(k: number) {
    if (lockRef.current) return answers.current = withCurrent(); setI(k); setSel(answers.current.find(x => x.question_id === quiz.questions[k].id)?.selected ?? []) }
  function prev() {
    if (lockRef.current) return answers.current = withCurrent(); setI(i - 1); setSel(answers.current.find(x => x.question_id === quiz.questions[i - 1].id)?.selected ?? []) }
  function start() { if (exam && quiz.duration_min) { t0.current = clockStart(preview ? null : window.localStorage, tkey, totalMs, Date.now()); setLeft(clockLeft(t0.current, totalMs, Date.now())) }
    skipFirst.current = true; if (!quiz.intro_audio && !quiz.questions[0]?.audio_path) { const a = ensureAudio(); a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; a.play().catch(() => {}) } playList([quiz.intro_audio, quiz.questions[0]?.audio_path]); setPhase('play') }
  const mm = String(Math.max(0, Math.floor(left / 60))).padStart(2, '0') + ':' + String(Math.max(0, left % 60)).padStart(2, '0')
  const win = !!res && (res.passed ?? res.score_pct >= 70)
  const slide = !!quiz.slide_no; const maxErr = quiz.questions.length - Math.ceil(quiz.pass_score * quiz.questions.length / 100)
  const title = session ? 'S’entraîner' : practice ? 'Mes erreurs' : quiz.title
  const scene = (card: React.ReactNode, extra?: React.ReactNode) => (
    <div className="gscene">
      {DECOR.map(([e, x, y], k) => <span key={k} className="gfloat" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * .7}s` }}>{e}</span>)}
      <span className="gcloud" aria-hidden="true" style={{ top: '9%' }} /><span className="gcloud" aria-hidden="true" style={{ top: '30%', animationDelay: '-25s', width: 110 }} />
      <div className="gtop"><Link href={back} className="gpill">← Retour</Link>{notice && <span className="gpill">{notice}</span>}</div>
      <div className="gwrap"><div className="gtitle">{title}</div><div className="gcard">{card}
        <div className={`groad${mood === 'happy' ? ' fast' : ''}`} aria-hidden="true" /><Car mood={mood} /><div className="gsign" aria-hidden="true"><b /><i /></div></div></div>{extra}</div>)
  if (!quiz.questions.length) return scene(<p className="gq">Ce contenu ne contient aucune question.</p>)
  if (phase === 'intro') return scene(<div className="grid gap-4 justify-items-center"><p className="gcount">{quiz.questions.length} QUESTIONS{exam && quiz.duration_min ? ` · ${quiz.duration_min} MIN · RÉUSSITE ${quiz.pass_score} %` : ''}{slide ? ` · ${maxErr} ERREURS MAXIMUM · PAS DE CORRECTION PENDANT L’ÉPREUVE` : ''}{session ? ' · CORRECTION IMMÉDIATE' : ''}</p>
    {quiz.statement_text && <p style={{ whiteSpace: 'pre-line', fontWeight: 800, color: '#33415c' }}>{quiz.statement_text}</p>}
    <h2 className="gq">{quiz.intro_text || (exam ? 'Examen blanc : pas de correction pendant l’épreuve.' : 'Réponds, puis la correction apparaît tout de suite.')}</h2>
    {(quiz.intro_audio || quiz.questions.some(x => x.audio_path)) && <p className="gcount">🔊 LES ÉNONCÉS AUDIO SE LANCENT AUTOMATIQUEMENT</p>}{exam && quiz.duration_min ? <p className="gcount">⏱ CHRONOMÈTRE GÉNÉRAL DE {quiz.duration_min} MIN : IL NE PEUT PAS ÊTRE ARRÊTÉ</p> : null}<button className="gprimary" onClick={start}>Démarrer</button></div>)
  if (phase === 'end' && res) return scene(<div className="grid gap-3 justify-items-center">
    {win && <div className="confetti" aria-hidden="true">{Array.from({ length: 18 }, (_, k) => <i key={k} style={{ ['--l' as string]: `${(k * 37) % 100}%`, ['--h' as string]: (k * 47) % 360, ['--d' as string]: `${(k % 6) * .35}s` }} />)}</div>}
    <p className="gcount" style={slide ? { fontSize: 30, fontWeight: 900, color: win ? '#2fbf71' : '#e5383b' } : undefined}>{slide ? (res.passed ? 'ADMIS' : 'ÉCHOUÉ') : session ? 'ENTRAÎNEMENT TERMINÉ' : res.passed === null ? 'RÉSULTAT' : res.passed ? 'EXAMEN RÉUSSI' : 'EXAMEN NON RÉUSSI'}</p>
    <p style={{ fontSize: 'clamp(40px,10vh,84px)', fontWeight: 900, color: win ? '#2fbf71' : '#e5383b', lineHeight: 1, animation: 'pop .6s ease both' }}>{slide ? `${res.correct} / ${res.total}` : `${res.score_pct} %`}</p>
    <p className="gq" style={{ margin: 0 }}>{res.correct} bonnes · {res.wrong} mauvaises · {res.total} questions</p>
    {session && <p className="gq" style={{ margin: 0, fontSize: 20 }}>Score : {res.correct} / {res.total} · réussite : {res.score_pct} %</p>}
    {slide && <p className="gq" style={{ margin: 0, fontSize: 20 }}>{res.wrong} erreur{res.wrong > 1 ? 's' : ''} · limite : {maxErr} erreurs maximum</p>}{res.passed !== null && !slide && <p className="gcount">SEUIL {res.pass_score} %</p>}
    {!exam && quiz.outro_text && <p style={{ fontWeight: 700 }}>{quiz.outro_text}</p>}{PlayBtn(quiz.outro_audio, 'Écouter la conclusion')}{preview && <p className="gcount">APERÇU : NON ENREGISTRÉ</p>}
    {win && !preview && <ShareWin label={slide ? `Examen blanc · ${quiz.title}` : title} pct={res.score_pct} correct={res.correct} total={res.total} exam={exam} />}
    <div className="gcta">{session && restart && <a className="gprimary" href={restart} style={{ textDecoration: 'none' }}>Recommencer un entraînement</a>}
      {session && <Link href="/eleve/s-entrainer" className="gpill">Changer de série</Link>}
      <Link href={quiz.slide_no ? `/eleve/erreurs?quiz=${quiz.id}` : '/eleve/erreurs'} className={session ? 'gpill' : 'gprimary'} style={{ textDecoration: 'none' }}>M’entraîner sur mes erreurs</Link><Link href={back} className="gpill">Retour</Link></div></div>,
    res.details.length > 0 && <div className="gdetails">{res.details.map((d, n) => <div key={d.question_id} className="gwhite"><p style={{ fontWeight: 800 }}>{n + 1}. {d.text}</p>{d.image_path && <img src={d.image_path.startsWith('/') ? d.image_path : base + d.image_path} alt={`Question ${n + 1}`} loading="lazy" style={{ width: '100%', maxWidth: 560, borderRadius: 14 }} />}
      {d.options.map(o => { const good = d.correct_ids.includes(o.id), pick = d.selected.includes(o.id); return <p key={o.id} style={{ color: good ? '#1f9d55' : pick ? '#e5383b' : 'inherit' }}>{good ? '✓' : pick ? '✗' : '•'} {o.text}{pick ? ' (votre réponse)' : ''}</p> })}
      <p style={{ color: '#6b7280', fontSize: 14 }}>{d.is_correct ? 'Bonne réponse.' : 'Réponse incorrecte.'} {d.explanation}</p></div>)}</div>)
  const goodLetters = fb ? q.options.filter(o => fb.correct_ids.includes(o.id)).map(o => o.text).join(', ') : ''
  const lockNote = locked ? <p className="gnote" role="status">🔊 Écoute l’énoncé : les réponses seront disponibles à la fin de l’audio.</p> : audioNote ? <p className="gnote warn" role="status">{audioNote}</p> : null
  return scene(<div className="gq-wrap">
    <div className="ghead"><span className="gcount">{i + 1} / {quiz.questions.length}</span><div className="gbar"><i style={{ width: `${(i + (fb ? 1 : 0)) / quiz.questions.length * 100}%` }} /></div>{pauseCtl}
      {exam && quiz.duration_min ? <span className={`gcorner gtimer${left <= 120 ? ' low' : ''}`} role="timer" aria-label="Temps restant">⏱ {mm}</span> : !exam && <button className="gcorner" onClick={() => setPaused(true)} aria-label="Pause">❚❚</button>}</div>
    {exam && <div className="gnav" ref={navRef} role="group" aria-label="Navigation entre les questions">{quiz.questions.map((x, k) => { const a = k === i ? sel.length > 0 : answers.current.some(r => r.question_id === x.id && r.selected.length > 0); return <button key={x.id} type="button" disabled={locked} data-cur={k === i ? '1' : undefined} onClick={() => jump(k)} aria-label={`Question ${k + 1}${a ? ' (répondue)' : ''}`} className={`gchipn${k === i ? ' cur' : a ? ' ans' : ''}`}>{k + 1}</button> })}</div>}
    {lockNote}
    <div className="gstage">{q.image_path ? <img key={q.id} loading="eager" decoding="sync" onError={e => { const im = e.currentTarget, n = Number(im.dataset.n || 0); if (n < 2) { im.dataset.n = String(n + 1); const u = im.src.split('?')[0]; setTimeout(() => { im.src = `${u}?r=${n + 1}` }, 1200 * (n + 1)) } }} src={/^(\/|https?:|data:)/.test(q.image_path) ? q.image_path : base + q.image_path} alt={isSlideQ ? `${q.text} : lisez les propositions A, B, C, D` : 'Illustration de la question'} /> : <h2 className="gq" key={q.id}>{q.text}</h2>}</div>
    {(q.statement_text || q.audio_text) && <div className="gdet">
      {q.statement_text && <details className="gtxt"><summary>Voir le texte de la question</summary><p style={{ whiteSpace: 'pre-line' }}>{q.statement_text}</p></details>}
      {q.audio_text && <details className="gtxt"><summary>Voir le texte de l’audio</summary><p>{q.audio_text}</p></details>}
    </div>}
    {q.qtype === 'multiple' && <p className="gcount">{isSlideQ ? 'COCHEZ TOUTES LES LETTRES CORRECTES' : 'PLUSIEURS RÉPONSES POSSIBLES'}</p>}
    <div className="gans" style={isSlideQ ? { gridTemplateColumns: `repeat(${Math.min(4, q.options.length)},1fr)`, maxWidth: Math.min(520, 130 * q.options.length) } : undefined}>{q.options.map((o, k) => { const on = sel.includes(o.id), good = fb?.correct_ids.includes(o.id)
      return <button key={o.id} type="button" disabled={!!fb || locked} aria-pressed={on} onClick={() => toggle(o.id)} className={`gbtn${fb ? (good ? ' ok' : on ? ' ko' : '') : on ? ' sel' : ''}`} style={{ animation: `rise .4s ease ${k * .05}s both` }}>{q.qtype === 'multiple' ? (on ? '☑ ' : '☐ ') : ''}{o.text}</button> })}</div>
    {fb && <div className="gfb"><span className={`gchip ${fb.is_correct ? 'ok' : 'ko'}`} role="status">{fb.is_correct ? 'Bravo !' : 'Oups !'}</span><div><p style={{ fontWeight: 900, color: fb.is_correct ? '#1f9d55' : '#e5383b' }}>{fb.is_correct ? 'Bonne réponse !' : 'Ce n’est pas la bonne réponse.'}{!fb.is_correct && <span style={{ color: '#1f2a37' }}> Bonne réponse : {goodLetters}</span>}</p>
      {fb.explanation && <p style={{ color: '#475569', fontSize: 14 }}>{fb.explanation}</p>}{PlayBtn(fb.correction_audio_path, 'Écouter la correction')}</div></div>}
    {err && <p role="alert" style={{ color: '#e5383b' }}>{err}</p>}
    <div className="gcta">{exam && i > 0 && <button className="gpill" disabled={locked} onClick={prev}>Précédente</button>}
      {!exam && !fb && <button className="gprimary" disabled={!sel.length || busy || locked} onClick={validate}>Valider</button>}
      {(exam || fb) && <button className="gprimary" disabled={busy || locked} onClick={next}>{i + 1 >= quiz.questions.length ? (exam ? 'Terminer' : 'Résultat') : 'Suivant'}</button>}</div>
    {paused && <div className="gpause"><div className="grid gap-4 justify-items-center"><p className="gq" style={{ margin: 0 }}>Pause</p><button className="gprimary" onClick={() => setPaused(false)}>Reprendre</button></div></div>}</div>)
}
