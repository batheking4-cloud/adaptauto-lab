import Link from 'next/link'
import Avatar from '@/components/Avatar'
import Reprendre from './Reprendre'
type Cat = { categorie: string; total: number; erreurs: number; serie: number }
type Props = { sb: any; user: string; prenom: string; nom: string; photo: string | null; faits: number; total: number; examens: { score_pct: number }[] }
export default async function Cockpit({ sb, user, prenom, nom, photo, faits, total, examens }: Props) {
  const { data, error } = await sb.rpc('mes_categories')
  const cats: Cat[] = Array.isArray(data) ? data : []
  const faibles = cats.filter(c => c.erreurs > 0).slice(0, 3), f = faibles[0]
  const pct = total ? Math.round(100 * faits / total) : 0
  const der = examens.slice(0, 5), pret = der.length ? Math.round(der.reduce((s, e) => s + e.score_pct, 0) / der.length) : null
  const heure = Number(new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Africa/Dakar' }).format(new Date()).replace(/\D/g, ''))
  const lien = f ? `/eleve/s-entrainer/jouer?source=bank&cat=${encodeURIComponent(f.categorie)}&n=10` : ''
  return <>
    <Link href="/eleve/profil" className="m-top"><Avatar path={photo} name={nom} size={52} /><span>{heure >= 18 ? 'Bonsoir' : 'Bonjour'},<b>{prenom}</b></span></Link>
    <div className="glass ck-main">
      <div className="ck-rond" style={{ background: `conic-gradient(#ff7a1a ${pct}%, #2b2b30 0)` }} role="img" aria-label={`Cours terminés : ${pct} %`}><span>{pct}%<small>des cours</small></span></div>
      <div><b>Mon apprentissage</b><p>{faits} leçon{faits > 1 ? 's' : ''} terminée{faits > 1 ? 's' : ''} · {total - faits} restante{total - faits > 1 ? 's' : ''}</p></div>
      <div className="ck-pret"><small>Préparation à l’examen (estimation, pas une garantie)</small><b>{pret === null ? 'Pas encore d’examen blanc' : `${pret} % sur ${der.length} examen${der.length > 1 ? 's' : ''} récent${der.length > 1 ? 's' : ''}`}</b></div>
    </div>
    <Reprendre user={user} />
    <div className="glass ck-carte"><small>Mes difficultés</small>
      {error ? <p>Bientôt disponible.</p> : faibles.length ? faibles.map(c => <p key={c.categorie} className="ck-ligne"><span>{c.categorie}</span><em>{c.erreurs} erreur{c.erreurs > 1 ? 's' : ''} sur {c.total}</em></p>) : <p>Aucune erreur enregistrée pour le moment.</p>}</div>
    {f && <>
      <Link href={lien} className="ck-reco"><small>Recommandation du jour</small><b>10 questions : {f.categorie} →</b></Link>
      <div className="glass ck-carte"><small>Prochain objectif</small><b>Réussir 10 questions de suite : {f.categorie}</b><div className="m-bar"><i style={{ width: `${Math.min(f.serie, 10) * 10}%` }} /></div><p>{Math.min(f.serie, 10)} / 10</p></div>
    </>}
  </>
}
