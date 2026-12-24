const bars = (v: number[]) => <div className="bars">{v.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
const row = (t: string, v: string, on = false) => <div className={on ? 'row on' : 'row'} key={t}><span>{t}</span><b>{v}</b></div>
const SEQ: [string, string, React.ReactNode][] = [
  ['Cockpit d’accueil', 'Votre progression, vos objectifs et vos statistiques d’un seul regard.', <><div className="dial"><b>72%</b><small>progression</small></div>{row('Objectif du jour', '20 questions', true)}{row('Série en cours', '5 jours')}</>],
  ['Cours interactifs', 'Des leçons illustrées, des schémas de circulation et des fiches mémo.', <><svg viewBox="0 0 200 120"><path d="M80 0V40H0M120 0V40H200M0 80H80V120M120 120V80H200" /><path className="go" d="M100 120V75Q100 60 130 60H190" /></svg>{row('Priorité à droite', 'Fiche mémo', true)}</>],
  ['Entraînement et quiz', 'Une situation, une réponse, une correction immédiate.', <><p>À une intersection sans panneau, à qui dois-je céder le passage ?</p>{row('A · Aux véhicules venant de droite', '✓', true)}{row('B · Aux véhicules venant de gauche', '')}</>],
  ['Analyse des résultats', 'Suivez votre courbe et ciblez les erreurs à retravailler.', <>{bars([35, 48, 44, 60, 72, 68, 86])}{row('À revoir', 'Signalisation', true)}</>],
  ['Examen blanc', 'Chronomètre général verrouillé et énoncés audio.', <><div className="dial"><b>24:18</b><small>restant</small></div>{row('🔊 Énoncé audio', 'Question 12', true)}</>],
  ['Parcours de révision', 'Un itinéraire jusqu’au jour de l’examen.', <>{row('Signalisation', '✓', true)}{row('Priorités', '✓', true)}{row('Examen blanc', 'Prochaine étape')}{row('Jour J', '○')}</>],
]
export default function Trailer() {
  return (<section className="kt" id="espace"><h2 data-reveal>L’espace élève.<br /><em>Vous êtes aux commandes.</em></h2>
    {SEQ.map(([t, d, ui], i) => <article key={t} data-reveal><div><small>0{i + 1}</small><h3>{t}</h3><p>{d}</p></div><div className="scr" aria-hidden="true">{ui}</div></article>)}
    <p className="note">Aperçus illustratifs : les chiffres sont des exemples.</p><a className="sx-pill pri" href="/login">Ouvrir mon espace</a></section>)
}
