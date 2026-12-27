'use client'
import { useState } from 'react'
import { CHAMPS, DEFAUT, PALETTES, css, tokens, type Theme } from '@/lib/theme'
import { saveTheme } from './actions'
export default function Form({ init }: { init: Theme }) {
  const [t, set] = useState(init), [msg, setMsg] = useState(''), v = tokens(t)
  const maj = (n: Theme) => { set(n); setMsg('Non enregistré') }
  return <div style={{ display: 'grid', gap: 16 }}><h1>Apparence et couleurs</h1>
    <p className="muted text-sm">Ces couleurs concernent l’accueil et l’espace élève.</p>
    <div style={{ display: 'flex', gap: 8 }}>{(['dark', 'light'] as const).map(m => <button key={m} type="button" className="ad-choix" aria-pressed={t.mode === m} onClick={() => maj({ ...t, mode: m, custom: {} })}>{t.mode === m ? '✓ ' : ''}Mode {m === 'dark' ? 'sombre' : 'clair'}</button>)}</div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{Object.entries(PALETTES).map(([n, c]) => <button key={n} type="button" className="ad-choix" aria-pressed={t.palette === n} onClick={() => maj({ ...t, palette: n, custom: {} })}><span style={{ width: 16, height: 16, borderRadius: 8, background: c[0], display: 'inline-block' }} /> {t.palette === n ? '✓ ' : ''}{n}</button>)}</div>
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>{CHAMPS.map(([k, l]) => <label key={k}>{l}<br /><input type="color" value={v[k]} onChange={e => maj({ ...t, custom: { ...t.custom, [k]: e.target.value } })} /></label>)}</div>
    <div style={{ background: v.bg, color: v.text, padding: 24, borderRadius: 16, border: '1px solid #888' }}><div style={{ background: v.card, padding: 20, borderRadius: 16 }}><h2 style={{ color: v.link }}>Aperçu : Permis B</h2><p>Formation automobile</p><span style={{ background: v.btn, color: v.on, padding: '10px 20px', borderRadius: 99 }}>Commencer</span> <b style={{ color: v.a }}>Accent</b> <b style={{ borderBottom: `4px solid ${v.s}` }}>Secondaire</b></div></div>
    <p>Une couleur de texte ou de carte illisible est corrigée automatiquement.</p>
    <div style={{ display: 'flex', gap: 8 }}><button type="button" className="btn" onClick={async () => { setMsg('Enregistrement…'); const r = await saveTheme(t).catch(() => 'Échec.'); setMsg(r); if (r.startsWith('✓')) { const s = document.getElementById('theme'); if (s) s.textContent = css(t) } }}>Enregistrer</button><button type="button" className="btn btn-ghost" onClick={() => maj(DEFAUT)}>Restaurer par défaut</button><span role="status">{msg}</span></div>
  </div>
}
