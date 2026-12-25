'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { SECTIONS, Row } from '@/lib/v1'
import { save } from './actions'
export default function Editor({ s, init }: { s: (typeof SECTIONS)[number]; init: Row[] }) {
  const [rows, set] = useState<Row[]>(() => init.map((r, i) => ({ id: r.id ?? `${s.key}-${i}`, ...r }))), [msg, setMsg] = useState('')
  const one = ['cta', 'footer', 'legal'].includes(s.key)
  const up = (i: number, k: string, v: any) => { set(a => a.map((r, j) => j === i ? { ...r, [k]: v } : r)); setMsg('Non enregistré') }
  const move = (i: number) => { set(a => { const b = [...a]; [b[i - 1], b[i]] = [b[i], b[i - 1]]; return b }); setMsg('Non enregistré') }
  const dire = (m: string) => { setMsg(m); alert(m) }
  async function image(i: number, f?: File) {
    if (!f) return; setMsg('Envoi…')
    let blob: Blob
    try { const im = await createImageBitmap(f), k = Math.min(1, 700 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d')!.drawImage(im, 0, 0, cv.width, cv.height); blob = await new Promise((ok, ko) => cv.toBlob(b => b ? ok(b) : ko(), 'image/webp', .85)) }
    catch { return dire('Image illisible. Choisissez une photo JPEG ou PNG.') }
    const sb = createClient(), path = `site/v1/${crypto.randomUUID()}.${blob.type.split('/')[1]}`
    const { error } = await sb.storage.from('media').upload(path, blob, { contentType: blob.type })
    if (error) return dire('Envoi refusé : ' + error.message)
    up(i, s.key === 'partenaires' ? 'logo' : 'photo', sb.storage.from('media').getPublicUrl(path).data.publicUrl)
    setMsg('Photo envoyée : cliquez sur « Enregistrer »')
  }
  return (<details className="card" style={{ padding: 16 }}><summary><b>{s.titre}</b> {msg}</summary>
    {rows.map((r, i) => <fieldset key={r.id} style={{ display: 'grid', gap: 8, padding: 12, margin: '12px 0', border: '1px solid #ccc', borderRadius: 12 }}>
      {s.champs.map(([k, l, t]) => <label key={k} style={{ display: 'grid', gap: 4 }}>{l}
        {t === 'area' ? <textarea className="input" rows={4} value={r[k] ?? ''} onChange={e => up(i, k, e.target.value)} />
          : t === 'check' ? <input type="checkbox" style={{ width: 22, height: 22 }} checked={!!r[k]} onChange={e => up(i, k, e.target.checked)} />
          : t === 'image' ? <>{r[k] && <><img src={r[k]} alt="" width={80} height={80} style={{ objectFit: 'cover', borderRadius: '50%' }} />{k === 'photo' && !r.accord && <b role="alert">Cochez « Accord du client » ci-dessous, sinon la photo reste cachée.</b>}<button type="button" onClick={() => up(i, k, '')}>Retirer l’image</button></>}<input type="file" accept="image/*" onChange={e => { image(i, e.target.files?.[0]); e.target.value = '' }} /></>
          : <input className="input" value={r[k] ?? ''} onChange={e => up(i, k, e.target.value)} />}</label>)}
      {!one && <div style={{ display: 'flex', gap: 12 }}>{i > 0 && <button type="button" onClick={() => move(i)}>Monter</button>}<button type="button" onClick={() => { if (confirm('Supprimer ?')) { set(a => a.filter((_, j) => j !== i)); setMsg('Non enregistré') } }}>Supprimer</button></div>}
    </fieldset>)}
    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>{!one && <button type="button" className="btn" onClick={() => set(a => [...a, { id: crypto.randomUUID() }])}>Ajouter</button>}<button type="button" className="btn" onClick={async () => { setMsg('Enregistrement…'); const m = await save(s.key, rows).catch(() => 'Échec, réessayez.'); if (m.startsWith('✓')) setMsg(m); else dire(m) }}>Enregistrer</button></div>
  </details>)
}
