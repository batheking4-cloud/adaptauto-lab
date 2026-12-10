'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { saveSiteSection, refreshSite } from '@/app/admin/siteActions'
import type { SiteContent, Photo } from '@/lib/siteContent'
type K = keyof SiteContent
const uid = () => Math.random().toString(36).slice(2, 9), lines = (s: string) => s.split('\n').map(x => x.trim()).filter(Boolean)
const MEDIA = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`
function F({ label, value, onChange, area, rows = 3, ph }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; rows?: number; ph?: string }) {
  return <label className="grid gap-1"><span className="muted text-sm">{label}</span>{area ? <textarea className="input" rows={rows} value={value} placeholder={ph} onChange={e => onChange(e.target.value)} /> : <input className="input" value={value} placeholder={ph} onChange={e => onChange(e.target.value)} />}</label>
}
async function prepare(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height); return await new Promise<Blob>((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('Image illisible.')), 'image/jpeg', 0.86))
}
export default function SiteEditor({ initial, photos: p0 }: { initial: SiteContent; photos: Photo[] }) {
  const sb = createClient(), router = useRouter()
  const [c, setC] = useState<SiteContent>(initial), [st, setSt] = useState<Record<string, string>>({}), [photos, setPhotos] = useState<Photo[]>(p0), [gmsg, setGmsg] = useState(''), [busy, setBusy] = useState(false)
  const set = (k: K, v: any) => setC(o => ({ ...o, [k]: v })), obj = (k: K, f: string, v: any) => set(k, { ...(c[k] as any), [f]: v })
  const save = async (k: K) => { setSt(s => ({ ...s, [k]: 'Enregistrement…' })); const r = await saveSiteSection(k, c[k]); setSt(s => ({ ...s, [k]: r.ok ? '✓ Enregistré : visible sur le site' : '✗ ' + r.error })) }
  const Sec = ({ k, title, hint, children }: { k: K; title: string; hint?: string; children: React.ReactNode }) => (<details className="glass p-5"><summary className="cursor-pointer font-semibold text-lg">{title}</summary>
    <div className="grid gap-3 mt-4">{hint && <p className="muted text-sm">{hint}</p>}{children}<div className="flex items-center gap-3 flex-wrap"><button type="button" className="btn" style={{ width: 'auto', padding: '10px 22px' }} onClick={() => save(k)}>Enregistrer</button>{st[k] && <span role="status" className="text-sm" style={{ color: st[k].startsWith('✗') ? '#ff6b6b' : 'var(--muted)' }}>{st[k]}</span>}</div></div></details>)
  const List = ({ k, blank, row }: { k: 'formations' | 'tarifs' | 'steps'; blank: () => any; row: (it: any, upd: (f: string, v: any) => void) => React.ReactNode }) => {
    const arr = c[k] as any[], put = (a: any[]) => set(k, a)
    return (<div className="grid gap-3">{arr.map((it, i) => (<div key={it.id ?? i} className="grid gap-2 p-3" style={{ borderRadius: 18, boxShadow: 'var(--in)' }}>
      {row(it, (f, v) => put(arr.map((x, j) => j === i ? { ...x, [f]: v } : x)))}
      <div className="flex gap-2 flex-wrap"><button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => { const a = [...arr]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; put(a) }}>↑</button><button type="button" className="btn btn-ghost" disabled={i === arr.length - 1} onClick={() => { const a = [...arr]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; put(a) }}>↓</button><button type="button" className="btn-danger" onClick={() => put(arr.filter((_, j) => j !== i))}>Supprimer</button></div></div>))}
      <button type="button" className="btn btn-ghost" style={{ width: 'fit-content' }} onClick={() => put([...arr, blank()])}>+ Ajouter</button></div>)
  }
  const after = async () => { await refreshSite(); router.refresh() }
  async function upload(files: FileList | null) {
    if (!files?.length) return; setBusy(true); setGmsg('')
    try { let pos = Math.max(0, ...photos.map(p => p.position ?? 0)); const added: Photo[] = []
      for (const f of Array.from(files)) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) { setGmsg(`« ${f.name} » : format refusé (JPG, PNG ou WebP).`); continue }
        const blob = await prepare(f), path = `site/gallery/${crypto.randomUUID()}.jpg`
        const up = await sb.storage.from('media').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error
        const ins = await sb.from('gallery_photos').insert({ path, caption: '', position: ++pos }).select('id, path, caption, position').single()
        if (ins.error) { await sb.storage.from('media').remove([path]); throw ins.error }; added.push(ins.data as Photo)
      }
      setPhotos(p => [...p, ...added]); await after(); if (added.length) setGmsg(`✓ ${added.length} photo(s) ajoutée(s).`)
    } catch (e: any) { setGmsg(/does not exist|schema cache/i.test(e?.message ?? '') ? 'Table absente : exécutez d’abord le script supabase/14_site_public.sql.' : e?.message || 'Envoi impossible.') }
    setBusy(false)
  }
  async function del(p: Photo) { if (!confirm('Supprimer cette photo de la galerie ?')) return; const r = await sb.from('gallery_photos').delete().eq('id', p.id); if (r.error) return setGmsg(r.error.message); await sb.storage.from('media').remove([p.path]); setPhotos(a => a.filter(x => x.id !== p.id)); await after() }
  async function cap(p: Photo, v: string) { if (v === p.caption) return; const r = await sb.from('gallery_photos').update({ caption: v }).eq('id', p.id); if (r.error) return setGmsg(r.error.message); setPhotos(a => a.map(x => x.id === p.id ? { ...x, caption: v } : x)); await after() }
  async function move(i: number, d: number) { const a = [...photos], j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; const re = a.map((p, n) => ({ ...p, position: n + 1 })); setPhotos(re); await Promise.all(re.map(p => sb.from('gallery_photos').update({ position: p.position }).eq('id', p.id))); await after() }
  return (<div className="grid gap-4">
    <Sec k="contact" title="📞 Contact et horaires" hint="Les champs vides ne s’affichent pas. Le numéro WhatsApp se reprend automatiquement de Réglages s’il est vide ici.">
      <F label="Téléphone" value={c.contact.phone} onChange={v => obj('contact', 'phone', v)} ph="+221 77 000 00 00" /><F label="WhatsApp (avec l’indicatif pays)" value={c.contact.whatsapp} onChange={v => obj('contact', 'whatsapp', v)} ph="221770000000" />
      <F label="E-mail" value={c.contact.email} onChange={v => obj('contact', 'email', v)} /><F label="Adresse" value={c.contact.address} onChange={v => obj('contact', 'address', v)} /><F label="Horaires (une ligne par jour ou plage)" area value={c.contact.hours} onChange={v => obj('contact', 'hours', v)} /></Sec>
    <Sec k="hero" title="🏠 Page d’accueil"><F label="Grand titre" value={c.hero.title} onChange={v => obj('hero', 'title', v)} /><F label="Sous-titre" area value={c.hero.subtitle} onChange={v => obj('hero', 'subtitle', v)} /></Sec>
    <Sec k="about" title="🏫 À propos (titre de la section Formations)"><F label="Titre" value={c.about.title} onChange={v => obj('about', 'title', v)} /><F label="Texte" area rows={4} value={c.about.text} onChange={v => obj('about', 'text', v)} /></Sec>
    <Sec k="formations" title="🎓 Nos formations"><List k="formations" blank={() => ({ id: uid(), title: '', desc: '', duration: '', price: '' })} row={(it, u) => <><F label="Nom de la formation" value={it.title} onChange={v => u('title', v)} /><F label="Description" area value={it.desc} onChange={v => u('desc', v)} /><div className="grid gap-2 sm:grid-cols-2"><F label="Durée" value={it.duration} onChange={v => u('duration', v)} /><F label="Prix" value={it.price} onChange={v => u('price', v)} ph="Ex. 150 000 FCFA" /></div></>} /></Sec>
    <Sec k="tarifs" title="💶 Nos tarifs" hint="Une formule par carte. « Mise en avant » entoure la carte de la couleur du site."><List k="tarifs" blank={() => ({ id: uid(), title: '', price: '', items: [], highlight: false })} row={(it, u) => <><F label="Nom de la formule" value={it.title} onChange={v => u('title', v)} /><F label="Prix" value={it.price} onChange={v => u('price', v)} /><F label="Ce qui est inclus (une ligne par élément)" area value={(it.items ?? []).join('\n')} onChange={v => u('items', lines(v))} /><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!it.highlight} onChange={e => u('highlight', e.target.checked)} /> Mise en avant</label></>} /></Sec>
    <Sec k="vehicle" title="🚗 Nos véhicules (Volkswagen EOS)"><F label="Titre" value={c.vehicle.title} onChange={v => obj('vehicle', 'title', v)} /><F label="Présentation" area value={c.vehicle.text} onChange={v => obj('vehicle', 'text', v)} /><F label="Points forts (une ligne chacun, 5 maximum affichés)" area rows={4} value={c.vehicle.features.join('\n')} onChange={v => obj('vehicle', 'features', lines(v))} /></Sec>
    <Sec k="mobility" title="♿ Formation adaptée (mobilité réduite)"><F label="Titre" value={c.mobility.title} onChange={v => obj('mobility', 'title', v)} /><F label="Texte (il se révèle mot à mot pendant le défilement)" area rows={5} value={c.mobility.text} onChange={v => obj('mobility', 'text', v)} /></Sec>
    <Sec k="steps" title="📝 Comment s’inscrire (étapes)"><List k="steps" blank={() => ({ title: '', text: '' })} row={(it, u) => <><F label="Titre de l’étape" value={it.title} onChange={v => u('title', v)} /><F label="Explication" area value={it.text} onChange={v => u('text', v)} /></>} /></Sec>
    <Sec k="docs" title="📄 Documents à fournir"><F label="Un document par ligne" area rows={6} value={c.docs.join('\n')} onChange={v => set('docs', lines(v))} /></Sec>
    <details className="glass p-5"><summary className="cursor-pointer font-semibold text-lg">🖼️ Galerie photos ({photos.length})</summary><div className="grid gap-4 mt-4">
      <label className="btn btn-ghost" style={{ width: 'fit-content', cursor: busy ? 'wait' : 'pointer', opacity: busy ? .6 : 1 }}>{busy ? 'Envoi en cours…' : '+ Ajouter des photos'}<input type="file" hidden multiple accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => { upload(e.target.files); e.target.value = '' }} /></label>
      {gmsg && <p role="status" className="text-sm" style={{ color: gmsg.startsWith('✓') ? '#30d158' : '#ff6b6b' }}>{gmsg}</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{photos.map((p, i) => (<div key={p.id} className="grid gap-2 p-3" style={{ borderRadius: 18, boxShadow: 'var(--in)' }}><img src={MEDIA + p.path} alt={p.caption || 'Photo'} loading="lazy" style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 12 }} />
        <input className="input" defaultValue={p.caption} placeholder="Légende (facultatif)" onBlur={e => cap(p, e.target.value)} aria-label="Légende" /><div className="flex gap-2"><button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Monter">↑</button><button type="button" className="btn btn-ghost" disabled={i === photos.length - 1} onClick={() => move(i, 1)} aria-label="Descendre">↓</button><button type="button" className="btn-danger" onClick={() => del(p)}>Supprimer</button></div></div>))}</div>
      {!photos.length && <p className="muted text-sm">Aucune photo pour l’instant. Les images sont réduites automatiquement avant l’envoi.</p>}</div></details>
  </div>)
}
