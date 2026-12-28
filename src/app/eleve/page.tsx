import StudentDocs from '@/components/StudentDocs'
import Link from 'next/link'
import { requireRole } from '@/lib/auth'
import { Ring, Bars, lastDays } from '@/components/Viz'
import { Gauge, Spark, Wave, Equalizer, MiniBars } from '@/components/Dash'
import Avatar, { avatarUrl } from '@/components/Avatar'
import AvatarUploader from '@/components/AvatarUploader'
import { Ico } from '@/components/Shell'
const CH = ({ ic, t, s }: { ic: string; t: string; s?: string }) => <div className="chd"><span className="chi" aria-hidden="true">{ic}</span><b>{t}</b>{s && <small>{s}</small>}</div>
export default async function Eleve() {
  const { sb, user, profile } = await requireRole('student')
  const [{ data: att }, { data: pub }, { data: err }, { data: secs }, { data: cprog }, { data: st }] = await Promise.all([
    sb.from('attempts').select('quiz_id, score_pct, correct, wrong, kind, passed, created_at, quizzes(title)').eq('user_id', user.id).order('created_at', { ascending: false }),
    sb.from('quizzes').select('id, title, kind').eq('status', 'published').is('slide_no', null).eq('kind', 'exam').order('created_at'), sb.rpc('get_error_questions'),
    sb.from('course_sections').select('id, chapter_id'), sb.from('course_progress').select('section_id').eq('user_id', user.id), sb.from('app_settings').select('students_can_edit_avatar').eq('id', 1).maybeSingle()])
  const a = (att ?? []) as any[], p = pub ?? [], done = new Set(a.map(x => x.quiz_id))
  const exams = a.filter(x => x.kind === 'exam'), sc = secs ?? [], secIds = new Set(sc.map(s => s.id)), doneSec = new Set((cprog ?? []).map(r => r.section_id).filter(id => secIds.has(id)))
  const avg = a.length ? Math.round(a.reduce((s, x) => s + x.score_pct, 0) / a.length) : 0
  const rate = exams.length ? Math.round(100 * exams.filter(x => x.passed).length / exams.length) : avg
  const coursePct = sc.length ? Math.round(100 * doneSec.size / sc.length) : 0
  const chVals = [...new Set(sc.map(s => s.chapter_id))].map(c => { const all = sc.filter(s => s.chapter_id === c); return Math.round(100 * all.filter(s => doneSec.has(s.id)).length / all.length) })
  const prog = p.length ? Math.round(100 * p.filter(x => done.has(x.id)).length / p.length) : 0
  const next = p.find(x => !done.has(x.id)) ?? p[0], nerr = Array.isArray(err) ? err.length : 0
  const nq = a.filter(x => x.kind === 'practice' || x.kind === 'game').length, ne = exams.length, best = a.length ? Math.max(...a.map(x => x.score_pct)) : 0
  const first = (profile.full_name || '').split(' ')[0] || 'à toi', url = avatarUrl(profile.avatar_path), canEdit = st?.students_can_edit_avatar ?? true
  const days = lastDays(a.map(x => x.created_at)), trend = a.slice(0, 8).reverse().map(x => x.score_pct), exScores = exams.slice(0, 7).reverse().map(x => x.score_pct)
  const upl = <AvatarUploader userId={user.id} path={profile.avatar_path ?? null} name={profile.full_name} canEdit={canEdit} />
  const cont = <div className="glass accentcard p-5 grid content-between gap-4" style={{ minHeight: 170 }}>{next ? <><div><p className="muted text-sm">{done.has(next.id) ? 'À rejouer' : 'Pour continuer'}</p><p className="text-2xl font-semibold">{next.title}</p></div>
    <Link href={`/eleve/jouer/${next.id}`} className="btn" style={{ background: '#fff', color: 'var(--accent)', width: 'fit-content' }}>Passer l’examen →</Link></> : <><div><p className="muted text-sm">Prêt à progresser ?</p><p className="text-2xl font-semibold">S’entraîner avec correction immédiate</p></div>
    <Link href="/eleve/s-entrainer" className="btn" style={{ background: '#fff', color: 'var(--accent)', width: 'fit-content' }}>S’entraîner →</Link></>}</div>
  const recent = <div className="glass p-5"><h2 className="font-semibold mb-2">Derniers résultats</h2>{a.length ? a.slice(0, 5).map((x, i) => <div key={i} className="flex justify-between gap-3 text-sm py-2" style={{ borderBottom: '1px solid var(--line)' }}><span>{x.quizzes?.title ?? (x.kind === 'practice' ? 'Entraînement (S’entraîner)' : 'Contenu supprimé')} <span className="muted">· {x.correct} bonnes / {x.wrong} mauvaises</span></span><span className="font-semibold">{x.score_pct} %</span></div>) : <p className="muted text-sm">Pas encore de résultat. Lance un premier entraînement !</p>}</div>
  return (<>
    <div className="m-home">
      <Link href="/eleve/profil" className="m-top"><Avatar path={profile.avatar_path ?? null} name={profile.full_name} size={52} /><span>Content de te revoir,<b>{first}</b></span></Link>
      <p className="m-title">Prêt à prendre<br />la route ?</p>
      <div className="m-hero"><b>Continue ton apprentissage</b></div>
      <div className="m-stats"><Link href="/eleve/cours"><b>{coursePct}%</b>Cours suivis</Link><Link href="/eleve/resultats"><b>{avg}%</b>Moyenne</Link><Link href="/eleve/erreurs"><b>{nerr}</b>Erreurs</Link></div>
      <div className="m-row">{[['Mes cours','/eleve/cours','p11_1'],['S’entraîner','/eleve/s-entrainer','p14_1'],['Examen blanc','/eleve/examen-ecrit','p19_1'],['Mes erreurs','/eleve/erreurs','p22_1']].map(([l,h,i]) => <Link key={h} href={h} className="m-card" style={{ backgroundImage: `linear-gradient(#0000,#000d),url(/cours/${i}.jpg)` }}>{l}</Link>)}</div>
      <div className="glass p-5 grid gap-2"><b>Cours suivis : {coursePct} %</b><div className="m-bar"><i style={{ width: `${coursePct}%` }} /></div></div>
      {cont}{recent}<StudentDocs userId={user.id} />
    </div>
    <div className="m-old hidden lg:block">
      <section className={`hero${url ? '' : ' nophoto'}`}>
        <div className="hero-ph" style={url ? { backgroundImage: `url(${url})` } : undefined} aria-hidden="true">{!url && <span className="hero-sil"><Avatar size={200} /></span>}</div>
        <div className="hero-in"><h1>Bonjour {first} 👋</h1><p className="hero-sub">Prêt à t’entraîner ?</p>
          <form action="/eleve/cours" className="hero-search" role="search"><input name="q" className="input" placeholder="Rechercher une leçon : feux, priorité, ligne continue…" aria-label="Rechercher une leçon" /></form></div>
        <div className="hero-edit"><details><summary className="pill">📷 Ma photo</summary><div className="gl hero-pop">{upl}</div></details></div>
      </section>
      <div className="pills"><Link href="/eleve/s-entrainer" className="pill pri">🎯 S’entraîner</Link><Link href="/eleve/examen-ecrit" className="pill">📝 Examen blanc</Link><Link href="/eleve/erreurs" className="pill">↺ Mes erreurs ({nerr})</Link></div>
      <section className="dash">
        <div className="gl c3"><CH ic="🎯" t="Activité" s="7 derniers jours" /><MiniBars values={days.map(d => d.v)} labels={days.map(d => d.l)} /><div className="big"><b>{a.length}</b><small>parties</small></div></div>
        <div className="gl c3"><CH ic="📈" t="Progression" s="derniers scores" /><Spark values={trend} /><div className="big"><b>{avg}%</b><small>score moyen</small></div></div>
        <div className="gl c3"><CH ic="📝" t="Examens" s="7 derniers" /><MiniBars values={exScores} labels={exScores.map(x => String(x))} /><div className="big"><b>{ne}</b><small>examens passés</small></div></div>
        <div className="gl c3 r2 gcol"><div className="gtabs">{([['book', 'Cours', '/eleve/cours'], ['exam', 'Examen blanc', '/eleve/examen-ecrit'], ['target', 'S’entraîner', '/eleve/s-entrainer'], ['chart', 'Résultats', '/eleve/resultats']] as const).map(([k, l, h]) => <Link key={h} href={h} className="ric" title={l} aria-label={l}><Ico k={k} size={20} /></Link>)}</div>
          <Gauge value={rate} label="Taux de réussite" /><p className="gcap"><b>Prêt pour l’examen ?</b><small>{exams.length ? 'Réussite aux examens blancs' : 'Score moyen (aucun examen passé)'}</small></p></div>
        <div className="gl c5"><CH ic="⭐" t="Score global" /><Wave amp={avg} /><div className="trio"><div><b>{a.reduce((s, x) => s + x.correct, 0)}</b><small>bonnes réponses</small></div><div><b>{a.reduce((s, x) => s + x.wrong, 0)}</b><small>mauvaises</small></div><div><b>{best}%</b><small>meilleur score</small></div></div></div>
        <div className="gl c4"><CH ic="📖" t="Cours" s="par chapitre" /><Equalizer values={chVals} /><div className="big"><b>{coursePct}%</b><small>du cours terminé</small></div><Link href="/eleve/cours" className="link" style={{ width: 'fit-content' }}>Reprendre le cours →</Link></div>
      </section>
    </div>
    <div className="m-old lg:hidden grid gap-5">
      <section className={`mhero${url ? '' : ' nophoto'}`}><div className="hero-ph" style={url ? { backgroundImage: `url(${url})` } : undefined} aria-hidden="true" /><div style={{ position: 'relative' }}><p className="hero-sub">Mon espace</p><h1 className="text-2xl font-semibold" style={{ color: url ? '#fff' : undefined }}>Bonjour {first} 👋</h1></div></section>
      <details className="glass p-4"><summary className="cursor-pointer font-semibold">📷 Ma photo</summary><div className="mt-3">{upl}</div></details>
      {cont}
      <div className="mtiles">{([['Entraînements', nq, '🎯', '/eleve/s-entrainer'], ['Examens', ne, '📝', '/eleve/examen-ecrit'], ['Meilleur score', best + ' %', '🏆', '/eleve/resultats'], ['Erreurs', nerr, '🎯', '/eleve/erreurs']] as [string, string | number, string, string][]).map(([l, v, i, h]) =>
        <Link key={l} href={h} className="glass mtile"><span className="ico" aria-hidden="true">{i}</span><b>{v}</b><span className="muted text-sm">{l}</span></Link>)}</div>
      <div className="hscroll"><div className="snapc"><div className="glass p-5 grid place-items-center gap-2"><p className="muted text-sm justify-self-start">Ma progression</p><Ring value={prog} label="des contenus" size={150} /></div></div>
        <div className="snapc"><div className="glass p-5 grid gap-3"><div><p className="muted text-sm">Mon activité</p><p className="text-4xl font-semibold">{a.length}<span className="muted text-base font-normal"> parties</span></p></div><Bars data={days} /></div></div></div>
      <div className="secthead"><h2 className="font-semibold">Accès rapide</h2></div>
      <div className="grid grid-cols-2 gap-3">{[['📝', 'Examen blanc', '/eleve/examen-ecrit'], ['🎯', 'S’entraîner', '/eleve/s-entrainer'], ['📖', 'Mes cours', '/eleve/cours'], ['📊', 'Résultats', '/eleve/resultats'], ['🎯', 'Mes erreurs', '/eleve/erreurs']].map(([i, l, h]) => <Link key={h} href={h} className="glass mact"><span aria-hidden="true">{i}</span>{l}</Link>)}</div>
      {recent}<StudentDocs userId={user.id} /></div></>)
}
