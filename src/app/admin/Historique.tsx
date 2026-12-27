'use client'
import { useState } from 'react'
import AIco from '@/components/AIco'
export type Ligne = { id: number; type: string; sujet: string; eleve: string; note: number; statut: '' | 'Réussi' | 'Échoué'; date: string }
export default function Historique({ lignes }: { lignes: Ligne[] }) {
  const [q, setQ] = useState(''), [type, setType] = useState(''), [tout, setTout] = useState(false)
  const t = q.trim().toLowerCase(), f = lignes.filter(l => (!type || l.type === type) && (!t || `${l.sujet} ${l.eleve}`.toLowerCase().includes(t)))
  const exporter = () => {
    // Les guillemets sont doublés et les formules neutralisées (un nom d’élève ne doit rien exécuter dans Excel)
    const c = (v: unknown) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`
    const csv = '\ufeff' + [['Type', 'Sujet', 'Élève', 'Note (%)', 'Statut', 'Date'], ...f.map(l => [l.type, l.sujet, l.eleve, l.note, l.statut, l.date])].map(r => r.map(c).join(';')).join('\r\n')
    const u = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a')
    a.href = u; a.download = 'resultats-autonomie.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000)
  }
  return (<section className="glass tb-carte tb-histo">
    <div className="tb-tete"><h2>Historique des résultats</h2><div className="tb-outils">
      <input className="input" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Élève ou sujet" aria-label="Filtrer par élève ou sujet" />
      <select className="input" value={type} onChange={e => setType(e.target.value)} aria-label="Filtrer par type"><option value="">Tous les types</option>{[...new Set(lignes.map(l => l.type))].map(x => <option key={x}>{x}</option>)}</select>
      <button type="button" className="tb-export" onClick={exporter} disabled={!f.length}><AIco k="export" size={16} />Exporter</button></div></div>
    {f.length ? <div className="tb-defile"><table><thead><tr><th>Type</th><th>Sujet</th><th>Élève</th><th>Note</th><th>Date</th></tr></thead>
      <tbody>{f.slice(0, tout ? 200 : 8).map(l => <tr key={l.id}><td>{l.type}</td><td>{l.sujet}</td><td>{l.eleve}</td><td><span className={`tb-puce${l.statut === 'Réussi' ? ' ok' : l.statut ? ' ko' : ''}`}>{l.note} %{l.statut && `, ${l.statut.toLowerCase()}`}</span></td><td>{l.date}</td></tr>)}</tbody></table></div>
      : <p className="muted text-sm">{lignes.length ? 'Aucun résultat ne correspond à ce filtre.' : 'Les résultats apparaîtront ici dès qu’un élève aura terminé un quiz ou un examen.'}</p>}
    {f.length > 8 && <button type="button" className="tb-bouton" onClick={() => setTout(!tout)}>{tout ? 'Afficher moins' : `Tout afficher (${f.length})`}</button>}
  </section>)
}
