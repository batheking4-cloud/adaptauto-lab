import Link from 'next/link'
import { requireRole } from '@/lib/auth'
import { lastDays } from '@/components/Viz'
import Historique, { type Ligne } from './Historique'
import './tableau.css'
const pct = (a: number, b: number) => b ? Math.round(100 * a / b) : 0
const s = (n: number) => n > 1 ? 's' : ''
const Carte = ({ titre, lien, valeur, unite, note, children }: { titre: string; lien: string; valeur: React.ReactNode; unite?: string; note: string; children?: React.ReactNode }) =>
  <div className="glass tb-carte"><div className="tb-tete"><h2>{titre}</h2><Link href={lien} className="tb-bouton">Voir</Link></div>
    <div className="tb-chiffre"><b>{valeur}</b>{unite && <span>{unite}</span>}</div><div className="tb-pied"><p>{note}</p>{children}</div></div>
export default async function Admin() {
  const { sb, profile } = await requireRole('admin')
  const c = (t: string, f?: (q: any) => any) => { let q: any = sb.from(t).select('id', { count: 'exact', head: true }); if (f) q = f(q); return q }
  const since = new Date(Date.now() - 8 * 864e5).toISOString()
  const [st, qs, av, cc, ex, at, an, rec, last] = await Promise.all([c('profiles', q => q.eq('role', 'student')), c('questions', q => q.neq('kind', 'slide')), c('written_slides', q => q.eq('status', 'available')), c('course_chapters', q => q.eq('status', 'published')),
    c('quizzes', q => q.eq('kind', 'exam').is('slide_no', null)), sb.from('attempts').select('score_pct, kind, passed'), sb.from('attempt_answers').select('is_correct, question_id, questions(text, category)'),
    sb.from('attempts').select('created_at').gte('created_at', since), sb.from('attempts').select('id, user_id, kind, score_pct, passed, created_at, quizzes(title)').order('created_at', { ascending: false }).limit(200)])
  const [da, ds] = await Promise.all([c('adapt_demandes', q => q.eq('statut', 'nouvelle')), c('simu_demandes', q => q.eq('statut', 'nouvelle'))])
  const A = (at.data ?? []) as any[]; const avg = A.length ? Math.round(A.reduce((t, x) => t + x.score_pct, 0) / A.length) : 0
  const exams = A.filter(x => x.kind === 'exam'), reussis = exams.filter(x => x.passed).length, rate = pct(reussis, exams.length)
  const qa: Record<string, { t: string; w: number; n: number }> = {}, ca: Record<string, { w: number; n: number }> = {}
  for (const x of (an.data ?? []) as any[]) { const q = qa[x.question_id] ??= { t: x.questions?.text ?? '', w: 0, n: 0 }; q.n++; if (!x.is_correct) q.w++
    const k = x.questions?.category || 'Sans catégorie'; const g = ca[k] ??= { w: 0, n: 0 }; g.n++; if (!x.is_correct) g.w++ }
  const hard = Object.values(qa).filter(x => x.w).sort((a, b) => b.w / b.n - a.w / a.n).slice(0, 4)
  const cats = Object.entries(ca).sort((a, b) => b[1].n - a[1].n).slice(0, 7)
  const L = (last.data ?? []) as any[]; const ids = [...new Set(L.map(x => x.user_id))]
  const { data: pr } = ids.length ? await sb.from('profiles').select('id, full_name').in('id', ids) : { data: [] as any[] }
  const nm = new Map((pr ?? []).map((p: any) => [p.id, p.full_name]))
  const lignes: Ligne[] = L.map((a, i) => ({ id: i, type: a.kind === 'exam' ? 'Examen' : a.kind === 'practice' ? 'Entraînement' : 'Quiz', sujet: a.quizzes?.title ?? (a.kind === 'practice' ? 'Entraînement libre' : 'Contenu supprimé'), eleve: nm.get(a.user_id) || 'Élève', note: a.score_pct,
    statut: a.kind === 'exam' ? (a.passed ? 'Réussi' : 'Échoué') : '', date: new Date(a.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', timeZone: 'Africa/Dakar' }) }))
  const days = lastDays(((rec.data ?? []) as any[]).map(x => x.created_at)), semaine = days.reduce((t, d) => t + d.v, 0), max = Math.max(1, ...days.map(d => d.v))
  const todo: [string, boolean, string][] = [['Inscrire un élève', (st.count ?? 0) > 0, '/admin/eleves'], ['Ouvrir une diapositive d’examen', (av.count ?? 0) > 0, '/admin/diapositives'], ['Publier le cours', (cc.count ?? 0) > 0, '/admin/cours']]
  const nd = todo.filter(t => t[1]).length, first = (profile.full_name || 'administrateur').split(' ')[0]
  const demandes: [string, { count: number | null; error: unknown }, string][] = [['Adaptation', da, '/admin/adaptation'], ['Simulateurs', ds, '/admin/simulateurs']]
  return (<div className="tb">
    <div className="tb-bonjour"><h1>Bonjour {first}</h1>
      <div className="tb-raccourcis">{([['Examen écrit', '/admin/diapositives'], ['MIXAGE', '/admin/mixage'], ['Élèves', '/admin/eleves'], ['Réglages', '/admin/reglages']] as const).map(([l, h]) => <Link key={h} href={h} className="tb-bouton">{l}</Link>)}</div></div>
    <section className="tb-chiffres">
      <Carte titre="Élèves" lien="/admin/eleves" valeur={st.count ?? 0} unite={`inscrit${s(st.count ?? 0)}`} note={`${av.count ?? 0} diapositive${s(av.count ?? 0)} ouverte${s(av.count ?? 0)}`} />
      <Carte titre="Activité" lien="/admin/eleves" valeur={semaine} unite={`partie${s(semaine)}`} note="Sur 7 jours">
        <span className="tb-mini" role="img" aria-label={days.map(d => `${d.l} ${d.v}`).join(', ')}>{days.map(d => <i key={d.l} title={`${d.l} : ${d.v}`} style={{ height: `${Math.max(12, 100 * d.v / max)}%`, opacity: d.v ? 1 : .25 }} />)}</span></Carte>
      <Carte titre="Examens réussis" lien="/admin/q/examens" valeur={`${rate} %`} note={`${reussis} sur ${exams.length} passé${s(exams.length)}`}><span className="tb-jauge"><i style={{ width: `${rate}%` }} /></span></Carte>
      <Carte titre="Moyenne générale" lien="/admin/questions" valeur={`${avg} %`} note={`${qs.count ?? 0} question${s(qs.count ?? 0)}, ${ex.count ?? 0} examen${s(ex.count ?? 0)} blanc${s(ex.count ?? 0)}`}><span className="tb-jauge orange"><i style={{ width: `${avg}%` }} /></span></Carte>
    </section>
    <section className="tb-ligne">
      <div className="glass tb-carte"><div className="tb-tete"><h2>Réponses par catégorie</h2><p className="tb-legende"><span>Justes</span><span>Fausses</span></p></div>
        {cats.length ? <div className="tb-graphe">{cats.map(([k, x]) => <figure key={k}><div role="img" aria-label={`${k} : ${pct(x.n - x.w, x.n)} % de réponses justes`}><i style={{ height: `${pct(x.n - x.w, x.n)}%` }} title={`${pct(x.n - x.w, x.n)} % justes`} /><i style={{ height: `${pct(x.w, x.n)}%` }} title={`${pct(x.w, x.n)} % fausses`} /></div><figcaption title={k}>{k}</figcaption></figure>)}</div>
          : <p className="tb-vide">Le graphique se remplira avec les premières réponses des élèves.</p>}</div>
      <div className="glass tb-carte"><div className="tb-tete"><h2>À traiter</h2></div>
        {demandes.map(([l, r, h]) => <Link key={h} href={h} className="tb-rang"><span>Demandes {l.toLowerCase()}</span><span className={`tb-puce${r.count ? ' attente' : ''}`}>{r.error ? 'indisponible' : `${r.count ?? 0} nouvelle${s(r.count ?? 0)}`}</span></Link>)}
        <div className="tb-tete" style={{ marginTop: 6 }}><h2>Mise en ligne</h2><span className="tb-puce ok">{nd} sur {todo.length}</span></div>
        {todo.map(([l, ok, h]) => <Link key={l} href={h} className="tb-rang"><span className={`tb-coche${ok ? ' on' : ''}`} aria-hidden="true">{ok ? '✓' : ''}</span><span>{l}<span className="sr-only">{ok ? ' : fait' : ' : à faire'}</span></span></Link>)}</div>
    </section>
    <section className="tb-ligne inverse">
      <div className="glass tb-carte"><div className="tb-tete"><h2>Points faibles</h2><Link href="/admin/questions" className="tb-bouton">Questions</Link></div>
        {hard.length ? hard.map(x => <div key={x.t} className="tb-faible"><p>{x.t}</p><small>{pct(x.w, x.n)} % d’erreurs</small></div>) : <p className="tb-vide">Pas encore de données.</p>}</div>
      <Historique lignes={lignes} />
    </section>
  </div>)
}
