import Link from 'next/link'
import { requireRole } from '@/lib/auth'
import { Ring, Bars, lastDays } from '@/components/Viz'
import { Gauge, Wave, MiniBars } from '@/components/Dash'
import Logo from '@/components/Logo'
import { Ico } from '@/components/Shell'
const CH = ({ ic, t, s }: { ic: string; t: string; s?: string }) => <div className="chd"><span className="chi" aria-hidden="true">{ic}</span><b>{t}</b>{s && <small>{s}</small>}</div>
export default async function Admin() {
  const { sb, profile } = await requireRole('admin')
  const c = (t: string, f?: (q: any) => any) => { let q: any = sb.from(t).select('id', { count: 'exact', head: true }); if (f) q = f(q); return q }
  const since = new Date(Date.now() - 8 * 864e5).toISOString()
  const [st, qs, av, cc, ex, at, an, rec, last] = await Promise.all([c('profiles', q => q.eq('role', 'student')), c('questions', q => q.neq('kind', 'slide')), c('written_slides', q => q.eq('status', 'available')), c('course_chapters', q => q.eq('status', 'published')),
    c('quizzes', q => q.eq('kind', 'exam').is('slide_no', null)), sb.from('attempts').select('score_pct, kind, passed'), sb.from('attempt_answers').select('is_correct, question_id, questions(text, category)'),
    sb.from('attempts').select('created_at').gte('created_at', since), sb.from('attempts').select('user_id, kind, score_pct, created_at, quizzes(title)').order('created_at', { ascending: false }).limit(6)])
  const [da, ds] = await Promise.all([c('adapt_demandes', q => q.eq('statut', 'nouvelle')), c('simu_demandes', q => q.eq('statut', 'nouvelle'))])
  const demandes = <div className="glass p-5 grid content-start gap-1"><h2 className="font-semibold">Demandes à traiter</h2>{([['Adaptation', da, '/admin/adaptation'], ['Simulateurs', ds, '/admin/simulateurs']] as [string, { count: number | null; error: unknown }, string][]).map(([l, r, h]) => <Link key={h} href={h} className="flex justify-between gap-3 py-2"><span>{l}</span><b>{r.error ? 'indisponible' : `${r.count ?? 0} nouvelle${(r.count ?? 0) > 1 ? 's' : ''}`}</b></Link>)}</div>
  const A = (at.data ?? []) as any[]; const avg = A.length ? Math.round(A.reduce((s, x) => s + x.score_pct, 0) / A.length) : 0
  const exams = A.filter(x => x.kind === 'exam'); const rate = exams.length ? Math.round(100 * exams.filter(x => x.passed).length / exams.length) : 0
  const qa: Record<string, { t: string; w: number; n: number }> = {}, ca: Record<string, { w: number; n: number }> = {}
  for (const x of (an.data ?? []) as any[]) { const q = qa[x.question_id] ??= { t: x.questions?.text ?? '', w: 0, n: 0 }; q.n++; if (!x.is_correct) q.w++
    const k = x.questions?.category ?? '—'; const g = ca[k] ??= { w: 0, n: 0 }; g.n++; if (!x.is_correct) g.w++ }
  const hard = Object.values(qa).filter(x => x.w).sort((a, b) => b.w / b.n - a.w / a.n).slice(0, 4)
  const hardC = Object.entries(ca).filter(([, x]) => x.w).sort((a, b) => b[1].w / b[1].n - a[1].w / a[1].n).slice(0, 3)
  const L = (last.data ?? []) as any[]; const ids = [...new Set(L.map(x => x.user_id))]
  const { data: pr } = ids.length ? await sb.from('profiles').select('id, full_name').in('id', ids) : { data: [] as any[] }
  const nm = (id: string) => (pr ?? []).find((p: any) => p.id === id)?.full_name || 'Élève'
  const todo: [string, boolean, string][] = [['Inscrire un élève', (st.count ?? 0) > 0, '/admin/eleves'], ['Ouvrir une diapositive d’examen', (av.count ?? 0) > 0, '/admin/diapositives'], ['Publier le cours', (cc.count ?? 0) > 0, '/admin/cours']]
  const nd = todo.filter(t => t[1]).length, first = (profile.full_name || 'administrateur').split(' ')[0]
  const week = ((rec.data ?? []) as any[]).map(x => x.created_at), days = lastDays(week)
  const recent = <div className="glass p-5"><h2 className="font-semibold mb-2">Activité récente</h2>{L.length ? L.map((a, i) => <div key={i} className="flex justify-between gap-3 text-sm py-2" style={{ borderBottom: '1px solid var(--line)' }}><span>{nm(a.user_id)} <span className="muted">· {a.quizzes?.title ?? (a.kind === 'practice' ? 'Entraînement' : 'Contenu supprimé')}</span></span><span className="font-semibold">{a.score_pct} %</span></div>) : <p className="muted text-sm">Aucune activité pour l’instant.</p>}</div>
  const weak = <div className="glass p-5 grid content-start gap-2"><h2 className="font-semibold">Points faibles</h2>{hard.length ? hard.map(x => <p key={x.t} className="text-sm">{x.t} <span className="muted">· {Math.round(100 * x.w / x.n)} % d’erreurs</span></p>) : <p className="muted text-sm">Pas encore de données.</p>}{hardC.length > 0 && <p className="muted text-xs pt-1">Catégories : {hardC.map(([k, x]) => `${k} (${Math.round(100 * x.w / x.n)} %)`).join(' · ')}</p>}</div>
  const check = <div className="glass accentcard p-5 grid content-start gap-1"><div className="flex justify-between items-baseline"><h2 className="text-xl font-semibold">Mise en ligne</h2><span className="font-semibold">{nd}/{todo.length}</span></div>{todo.map(([l, ok, h]) => <Link key={l} href={h} className="todo"><span className={`dot${ok ? ' on' : ''}`}>{ok ? '✓' : ''}</span><span>{l}</span></Link>)}</div>
  return (<>
    <div className="hidden lg:block">
      <section className="hero nophoto"><div className="hero-ph" aria-hidden="true"><span className="hero-sil"><Logo round height={210} /></span></div>
        <div className="hero-in"><h1>Bienvenue, {first}</h1><p className="hero-sub">Tableau de bord administrateur</p>
          <form action="/admin/eleves" className="hero-search" role="search"><input name="q" className="input" placeholder="Rechercher un élève (nom ou numéro)…" aria-label="Rechercher un élève" /></form></div></section>
      <div className="pills"><Link href="/admin/diapositives" className="pill pri">🗂️ Examen écrit</Link><Link href="/admin/mixage" className="pill">🔊 MIXAGE</Link><Link href="/admin/eleves" className="pill">🎓 Élèves</Link><Link href="/admin/reglages" className="pill">⚙️ Réglages</Link></div>
      <section className="dash">
        <div className="gl c3"><CH ic="🎓" t="Élèves" s="inscrits" /><div className="big"><b>{st.count ?? 0}</b><small>comptes</small></div><p className="muted text-sm">{qs.count ?? 0} questions · {av.count ?? 0} diapositive{(av.count ?? 0) > 1 ? 's' : ''} ouverte{(av.count ?? 0) > 1 ? 's' : ''}</p></div>
        <div className="gl c3"><CH ic="🎯" t="Activité" s="7 derniers jours" /><MiniBars values={days.map(d => d.v)} labels={days.map(d => d.l)} /><div className="big"><b>{week.length}</b><small>parties</small></div></div>
        <div className="gl c3"><CH ic="📝" t="Examens" s="réussite" /><Wave amp={rate} /><div className="big"><b>{rate}%</b><small>{exams.length} examen{exams.length > 1 ? 's' : ''} réalisé{exams.length > 1 ? 's' : ''}</small></div></div>
        <div className="gl c3 r2 gcol"><div className="gtabs">{([['users', 'Élèves', '/admin/eleves'], ['file', 'Examen écrit', '/admin/diapositives'], ['mic', 'MIXAGE', '/admin/mixage'], ['sliders', 'Réglages', '/admin/reglages']] as const).map(([k, l, h]) => <Link key={h} href={h} className="ric" title={l} aria-label={l}><Ico k={k} size={20} /></Link>)}</div>
          <Gauge value={avg} label="Moyenne générale" /><p className="gcap"><b>Moyenne des élèves</b><small>{A.length} partie{A.length > 1 ? 's' : ''} jouée{A.length > 1 ? 's' : ''}</small></p></div>
        <div className="c5" style={{ display: 'grid' }}>{recent}</div><div className="c4" style={{ display: 'grid' }}>{weak}</div>
        <div className="c5" style={{ display: 'grid' }}>{demandes}</div><div className="c4" style={{ display: 'grid' }}>{check}</div>
      </section></div>
    <div className="lg:hidden grid gap-5">
      <div><p className="muted text-sm">Tableau de bord</p><h1 className="text-2xl font-semibold tracking-tight">Bonjour {first}</h1></div>
      <div className="mtiles">{([['Élèves', st.count, '🎓', '/admin/eleves'], ['Questions', qs.count, '❓', '/admin/questions'], ['Diapositives', av.count, '🗂️', '/admin/diapositives'], ['Examens', ex.count, '📝', '/admin/q/examens']] as [string, number | null, string, string][]).map(([l, v, i, h]) =>
        <Link key={l} href={h} className="glass mtile"><span className="ico" aria-hidden="true">{i}</span><b>{v ?? 0}</b><span className="muted text-sm">{l}</span></Link>)}</div>
      <div className="hscroll"><div className="snapc"><div className="glass p-5 grid place-items-center gap-2"><p className="muted text-sm justify-self-start">Moyenne générale</p><Ring value={avg} label="de réussite" size={150} /></div></div>
        <div className="snapc"><div className="glass p-5 grid gap-3"><div><p className="muted text-sm">Activité</p><p className="text-4xl font-semibold">{week.length}<span className="muted text-base font-normal"> parties / 7 jours</span></p></div><Bars data={days} /></div></div></div>
      {demandes}{check}
      <div className="secthead"><h2 className="font-semibold">Actions rapides</h2></div>
      <div className="grid grid-cols-2 gap-3">{[['🗂️', 'Examen écrit', '/admin/diapositives'], ['🔊', 'Audios de l’examen', '/admin/mixage'], ['🎓', 'Élèves', '/admin/eleves'], ['⚙️', 'Réglages', '/admin/reglages']].map(([i, l, h]) => <Link key={h} href={h} className="glass mact"><span aria-hidden="true">{i}</span>{l}</Link>)}</div>
      {weak}{recent}</div></>)
}
