'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { saveSiteSection, refreshSite } from '@/app/admin/siteActions'
import MiniMap from '@/components/site/MiniMap'
import { coord, type SiteContent, type Photo } from '@/lib/siteShared'
type K = keyof SiteContent
const uid = () => Math.random().toString(36).slice(2, 9), lines = (s: string) => s.split('\n').map(x => x.trim()).filter(Boolean)
const MEDIA = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`
// ⚠ Tous les sous-composants sont définis ICI, hors du composant principal : leur identité reste stable, donc la saisie n'est jamais interrompue (pas de remontage à chaque lettre).
function F({ label, value, onChange, area, rows = 3, ph }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; rows?: number; ph?: string }) {
  return <label className="grid gap-1"><span className="muted text-sm">{label}</span>{area ? <textarea className="input" rows={rows} value={value} placeholder={ph} onChange={e => onChange(e.target.value)} /> : <input className="input" value={value} placeholder={ph} onChange={e => onChange(e.target.value)} />}</label>
}
// Zone « une ligne par élément » : garde son propre texte pendant la frappe (espaces, lignes vides, curseur préservés)
function LinesField({ label, value, onChange, rows = 3, ph }: { label: string; value: string[]; onChange: (v: string[]) => void; rows?: number; ph?: string }) {
  const [t, setT] = useState(value.join('\n'))
  return <label className="grid gap-1"><span className="muted text-sm">{label}</span><textarea className="input" rows={rows} value={t} placeholder={ph} onChange={e => { setT(e.target.value); onChange(lines(e.target.value)) }} /></label>
}
function Sec({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return <details className="glass p-5"><summary className="cursor-pointer font-semibold text-lg">{title}</summary><div className="grid gap-3 mt-4">{hint && <p className="muted text-sm">{hint}</p>}{children}</div></details>
}
function Items({ arr, onChange, blank, render }: { arr: any[]; onChange: (a: any[]) => void; blank: () => any; render: (it: any, upd: (f: string, v: any) => void) => React.ReactNode }) {
  return (<div className="grid gap-3">{arr.map((it, i) => (<div key={it.id} className="grid gap-2 p-3" style={{ borderRadius: 18, boxShadow: 'var(--in)' }}>
    {render(it, (f, v) => onChange(arr.map((x, j) => j === i ? { ...x, [f]: v } : x)))}
    <div className="flex gap-2 flex-wrap"><button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => { const a = [...arr]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; onChange(a) }}>↑ Monter</button><button type="button" className="btn btn-ghost" disabled={i === arr.length - 1} onClick={() => { const a = [...arr]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; onChange(a) }}>↓ Descendre</button><button type="button" className="btn-danger" onClick={() => { if (confirm('Supprimer cet élément ?')) onChange(arr.filter((_, j) => j !== i)) }}>Supprimer</button></div></div>))}
    <button type="button" className="btn btn-ghost" style={{ width: 'fit-content' }} onClick={() => onChange([...arr, blank()])}>+ Ajouter</button></div>)
}
// Position géographique : recherche d'adresse, coordonnées, lien Google Maps collé, ou clic sur la carte
function Geo({ lat, lng, q, onChange }: { lat: string; lng: string; q: string; onChange: (lat: string, lng: string) => void }) {
  const [open, setOpen] = useState(false), [res, setRes] = useState<any[]>([]), [msg, setMsg] = useState(''), [dark, setDark] = useState(true), pt = coord(lat, lng)
  useEffect(() => setDark(document.documentElement.dataset.mode !== 'light'), [])
  async function search() { if (!q.trim()) return setMsg('Saisissez d’abord l’adresse ci-dessus.'); setMsg('Recherche…'); try { const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(q)}`, { headers: { 'Accept-Language': 'fr' } }); const j = await r.json(); setRes(j); setMsg(j.length ? 'Choisissez le bon résultat :' : 'Aucun résultat : précisez l’adresse ou placez le repère sur la carte.') } catch { setMsg('Recherche indisponible : saisissez les coordonnées ou placez le repère sur la carte.') } }
  function parse(s: string) { const m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || s.match(/(-?\d+\.\d+)\s*[,; ]\s*(-?\d+\.\d+)/); if (m) { onChange(m[1], m[2]); setMsg('✓ Coordonnées reconnues.') } else if (s.trim()) setMsg('Format non reconnu. Exemple : 14.7167, -17.4677') }
  return (<div className="grid gap-2 p-3" style={{ borderRadius: 18, boxShadow: 'var(--in)' }}><p className="font-semibold text-sm">📍 Position sur la carte</p>
    <div className="grid gap-2 sm:grid-cols-2"><F label="Latitude" value={lat} onChange={v => onChange(v, lng)} ph="14.7167" /><F label="Longitude" value={lng} onChange={v => onChange(lat, v)} ph="-17.4677" /></div>
    <F label="Ou collez un lien Google Maps / des coordonnées" value="" onChange={parse} ph="https://maps.google.com/…@14.71,-17.46…" />
    <div className="flex gap-2 flex-wrap"><button type="button" className="btn btn-ghost" onClick={search}>🔎 Chercher l’adresse</button><button type="button" className="btn btn-ghost" onClick={() => setOpen(o => !o)}>{open ? 'Fermer la carte' : '🗺️ Placer le repère sur la carte'}</button></div>
    {msg && <p role="status" className="text-sm muted">{msg}</p>}
    {res.map((r, i) => <button key={i} type="button" className="btn btn-ghost" style={{ textAlign: 'left', justifyContent: 'flex-start' }} onClick={() => { onChange(String(r.lat), String(r.lon)); setRes([]); setMsg('✓ Position choisie.') }}>{r.display_name}</button>)}
    {open && <><p className="muted text-sm">Cliquez (ou touchez) à l’endroit exact pour y placer le repère.</p><MiniMap markers={[]} pick={pt} dark={dark} height={320} label="Choisir l’emplacement" onPick={(a, b) => onChange(String(a), String(b))} /></>}
    <p className="text-sm" style={{ color: pt ? '#30d158' : '#ff9f0a' }}>{pt ? `✓ Position enregistrée : ${pt.lat.toFixed(5)}, ${pt.lng.toFixed(5)}` : 'Aucune position valide pour l’instant (rien n’est affiché sur le site).'}</p></div>)
}
async function prepare(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height); return await new Promise<Blob>((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('Image illisible.')), 'image/jpeg', 0.86))
}
const withIds = (c: SiteContent): SiteContent => ({ ...c, steps: c.steps.map(s => ({ ...s, id: s.id ?? uid() })) })
export default function SiteEditor({ initial, photos: p0 }: { initial: SiteContent; photos: Photo[] }) {
  const sb = createClient(), router = useRouter()
  const [c, setC] = useState<SiteContent>(() => withIds(initial)), [photos, setPhotos] = useState<Photo[]>(p0), [gmsg, setGmsg] = useState(''), [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<'idle' | 'dirty' | 'saving' | 'saved' | 'error'>('idle'), [err, setErr] = useState('')
  const dirty = useRef(new Set<K>()), timer = useRef<any>(null), latest = useRef(c); latest.current = c
  // Enregistrement automatique (1,4 s après la dernière frappe) + bouton manuel ; l'état ne repart jamais de zéro pendant la saisie.
  const queue = useRef<Promise<void>>(Promise.resolve())
  // Sauvegardes mises en file : une rubrique reste « à enregistrer » tant que le serveur ne l’a pas confirmée.
  const flush = () => { clearTimeout(timer.current); queue.current = queue.current.then(async () => {
    const keys = [...dirty.current]; if (!keys.length) return; setStatus('saving'); let failed = false
    for (const k of keys) { const v = latest.current[k]
      try { const r = await saveSiteSection(k, v); if (!r.ok) { failed = true; setErr(r.error || 'Erreur'); continue } if (latest.current[k] === v) dirty.current.delete(k) }
      catch { failed = true; setErr('Connexion interrompue : cliquez sur Enregistrer pour réessayer.') } }
    setStatus(failed ? 'error' : dirty.current.size ? 'dirty' : 'saved') }); return queue.current }
  const mark = (k: K) => { dirty.current.add(k); setStatus('dirty'); clearTimeout(timer.current); timer.current = setTimeout(flush, 1400) }
  const set = (k: K, v: any) => { setC(o => ({ ...o, [k]: v })); mark(k) }
  const patch = (k: K, f: string, v: any) => { setC(o => ({ ...o, [k]: { ...(o[k] as any), [f]: v } })); mark(k) }
  useEffect(() => { const f = (e: BeforeUnloadEvent) => { if (dirty.current.size) { e.preventDefault(); e.returnValue = '' } }; addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f) }, [])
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
  async function replace(p: Photo, f?: File) { if (!f) return; setBusy(true); setGmsg(''); try { const blob = await prepare(f), path = `site/gallery/${crypto.randomUUID()}.jpg`; const up = await sb.storage.from('media').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error; const u = await sb.from('gallery_photos').update({ path }).eq('id', p.id); if (u.error) { await sb.storage.from('media').remove([path]); throw u.error } await sb.storage.from('media').remove([p.path]); setPhotos(a => a.map(x => x.id === p.id ? { ...x, path } : x)); await after(); setGmsg('✓ Photo remplacée.') } catch (e: any) { setGmsg(e?.message || 'Remplacement impossible.') } setBusy(false) }
  async function del(p: Photo) { if (!confirm('Supprimer cette photo de la galerie ?')) return; const r = await sb.from('gallery_photos').delete().eq('id', p.id); if (r.error) return setGmsg(r.error.message); await sb.storage.from('media').remove([p.path]); setPhotos(a => a.filter(x => x.id !== p.id)); await after() }
  async function cap(p: Photo, v: string) { if (v === p.caption) return; const r = await sb.from('gallery_photos').update({ caption: v }).eq('id', p.id); if (r.error) return setGmsg(r.error.message); setPhotos(a => a.map(x => x.id === p.id ? { ...x, caption: v } : x)); await after() }
  async function move(i: number, d: number) { const a = [...photos], j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; const re = a.map((p, n) => ({ ...p, position: n + 1 })); setPhotos(re); await Promise.all(re.map(p => sb.from('gallery_photos').update({ position: p.position }).eq('id', p.id))); await after() }
  const pill = status === 'saving' ? ['Enregistrement…', 'var(--muted)'] : status === 'dirty' ? ['● Modifications en cours…', '#ff9f0a'] : status === 'error' ? ['✗ ' + err, '#ff6b6b'] : status === 'saved' ? ['✓ Tout est enregistré', '#30d158'] : ['Enregistrement automatique actif', 'var(--muted)']
  return (<div className="grid gap-4">
    <div className="flex items-center justify-between gap-3 flex-wrap glass p-3" style={{ position: 'sticky', top: 8, zIndex: 20 }}><span role="status" aria-live="polite" className="text-sm" data-testid="status" style={{ color: pill[1] }}>{pill[0]}</span><button type="button" className="btn btn-ghost" onClick={flush}>Enregistrer maintenant</button></div>
    <Sec title="📞 Contact et rendez-vous" hint="Numéro officiel par défaut : 77 284 63 35. Les champs vides ne s’affichent pas.">
      <F label="Téléphone (appel direct)" value={c.contact.phone} onChange={v => patch('contact', 'phone', v)} /><F label="WhatsApp (avec l’indicatif : 221…)" value={c.contact.whatsapp} onChange={v => patch('contact', 'whatsapp', v)} />
      <F label="E-mail (facultatif)" value={c.contact.email} onChange={v => patch('contact', 'email', v)} /><F label="Horaires d’ouverture de l’agence" area value={c.contact.hours} onChange={v => patch('contact', 'hours', v)} />
      <F label="Texte « Prendre rendez-vous »" area rows={4} value={c.appointment.text} onChange={v => patch('appointment', 'text', v)} /></Sec>
    <Sec title="📍 Carte de l’agence" hint="Tant que « Publier la carte » n’est pas coché et qu’une position valide n’est pas enregistrée, aucune carte ne s’affiche sur le site.">
      <F label="Nom affiché sur la carte" value={c.agency.name} onChange={v => patch('agency', 'name', v)} /><F label="Adresse de l’agence" area value={c.agency.address} onChange={v => patch('agency', 'address', v)} />
      <Geo lat={c.agency.lat} lng={c.agency.lng} q={c.agency.address} onChange={(a, b) => setC(o => { mark('agency'); return { ...o, agency: { ...o.agency, lat: a, lng: b } } })} />
      <F label="Informations affichées sur la carte (facultatif)" area value={c.agency.info} onChange={v => patch('agency', 'info', v)} />
      <label className="flex items-center gap-2"><input type="checkbox" style={{ width: 20, height: 20 }} checked={c.agency.published} onChange={e => patch('agency', 'published', e.target.checked)} /> Publier la carte sur le site</label></Sec>
    <Sec title="🏠 Page d’accueil"><F label="Grand titre" value={c.hero.title} onChange={v => patch('hero', 'title', v)} /><F label="Sous-titre" area value={c.hero.subtitle} onChange={v => patch('hero', 'subtitle', v)} /></Sec>
    <Sec title="🏫 À propos (titre de la section Formations)"><F label="Titre" value={c.about.title} onChange={v => patch('about', 'title', v)} /><F label="Texte" area rows={4} value={c.about.text} onChange={v => patch('about', 'text', v)} /></Sec>
    <Sec title="🎓 Nos formations"><Items arr={c.formations} onChange={a => set('formations', a)} blank={() => ({ id: uid(), title: '', desc: '', duration: '', price: '' })} render={(it, u) => <><F label="Nom de la formation" value={it.title} onChange={v => u('title', v)} /><F label="Description" area value={it.desc} onChange={v => u('desc', v)} /><div className="grid gap-2 sm:grid-cols-2"><F label="Durée" value={it.duration} onChange={v => u('duration', v)} /><F label="Prix (laisser vide = « à confirmer »)" value={it.price} onChange={v => u('price', v)} /></div></>} /></Sec>
    <Sec title="🧰 Services" hint="Sans aucun service dans la liste, la rubrique est masquée."><Items arr={c.services ?? []} onChange={a => set('services', a)} blank={() => ({ id: uid(), title: '', desc: '' })} render={(it, u) => <><F label="Nom du service" value={it.title} onChange={v => u('title', v)} /><F label="Description" area value={it.desc} onChange={v => u('desc', v)} /></>} /></Sec>
    <Sec title="🛠️ Cours de perfectionnement" hint="Cette offre apparaît parmi les formations du site, avec une fiche détaillée.">
      <F label="Titre" value={c.perfectionnement.title} onChange={v => patch('perfectionnement', 'title', v)} /><F label="Présentation" area rows={4} value={c.perfectionnement.text} onChange={v => patch('perfectionnement', 'text', v)} /><F label="Prix (laisser vide = « à confirmer »)" value={c.perfectionnement.price} onChange={v => patch('perfectionnement', 'price', v)} />
      <LinesField label="Modalités de participation (une par ligne)" value={c.perfectionnement.modalities} onChange={v => patch('perfectionnement', 'modalities', v)} rows={4} /><LinesField label="Conditions (une par ligne)" value={c.perfectionnement.conditions} onChange={v => patch('perfectionnement', 'conditions', v)} rows={4} /><F label="Informations pratiques" area rows={3} value={c.perfectionnement.info} onChange={v => patch('perfectionnement', 'info', v)} /></Sec>
    <Sec title="💶 Tarifs détaillés" hint="Un prix vide s’affiche « Tarif à confirmer auprès de l’agence » : rien n’est inventé."><Items arr={c.tarifs} onChange={a => set('tarifs', a)} blank={() => ({ id: uid(), title: '', price: '', fees: '', included: [], excluded: [], payment: '', conditions: '', highlight: false })} render={(it, u) => <><F label="Nom de la formule" value={it.title} onChange={v => u('title', v)} /><div className="grid gap-2 sm:grid-cols-2"><F label="Prix" value={it.price} onChange={v => u('price', v)} /><F label="Frais supplémentaires éventuels" value={it.fees} onChange={v => u('fees', v)} /></div>
      <LinesField label="Prestations incluses (une par ligne)" value={it.included ?? []} onChange={v => u('included', v)} /><LinesField label="Prestations non incluses (une par ligne)" value={it.excluded ?? []} onChange={v => u('excluded', v)} /><F label="Modalités de paiement" area value={it.payment} onChange={v => u('payment', v)} /><F label="Conditions particulières" area value={it.conditions} onChange={v => u('conditions', v)} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!it.highlight} onChange={e => u('highlight', e.target.checked)} /> Mise en avant</label></>} /></Sec>
    <Sec title="📄 Documents et démarches" hint="Dans l’ordre d’affichage. Choisissez, si besoin, le lieu où obtenir le document (voir « Lieux »)."><Items arr={c.documents} onChange={a => set('documents', a)} blank={() => ({ id: uid(), name: '', purpose: '', where: '', how: '', conditions: '', placeId: '', info: '' })} render={(it, u) => <><F label="Nom exact du document" value={it.name} onChange={v => u('name', v)} /><F label="À quoi il sert" area rows={2} value={it.purpose} onChange={v => u('purpose', v)} /><F label="Où l’obtenir (texte libre)" value={it.where} onChange={v => u('where', v)} /><F label="Comment l’obtenir" area rows={3} value={it.how} onChange={v => u('how', v)} /><F label="Conditions à respecter" area rows={2} value={it.conditions} onChange={v => u('conditions', v)} />
      <label className="grid gap-1"><span className="muted text-sm">Lieu sur la carte</span><select className="input" value={it.placeId} onChange={e => u('placeId', e.target.value)}><option value="">— Aucun —</option>{c.places.map(p => <option key={p.id} value={p.id}>{p.name || '(lieu sans nom)'}</option>)}</select></label><F label="Informations pratiques" area rows={2} value={it.info} onChange={v => u('info', v)} /></>} /></Sec>
    <Sec title="🏛️ Lieux où obtenir les documents" hint="Chaque lieu apparaît sur la carte du site seulement si sa position est valide."><Items arr={c.places} onChange={a => set('places', a)} blank={() => ({ id: uid(), name: '', address: '', lat: '', lng: '', hours: '', phone: '', info: '' })} render={(it, u) => <><F label="Nom de l’établissement" value={it.name} onChange={v => u('name', v)} /><F label="Adresse" area rows={2} value={it.address} onChange={v => u('address', v)} />
      <Geo lat={it.lat} lng={it.lng} q={`${it.name} ${it.address}`} onChange={(a, b) => { u('lat', a); u('lng', b) }} /><div className="grid gap-2 sm:grid-cols-2"><F label="Horaires" area rows={2} value={it.hours} onChange={v => u('hours', v)} /><F label="Téléphone" value={it.phone} onChange={v => u('phone', v)} /></div><F label="Conditions / informations pratiques" area rows={2} value={it.info} onChange={v => u('info', v)} /></>} /></Sec>
    <Sec title="🚗 Nos véhicules (Volkswagen EOS)"><F label="Titre" value={c.vehicle.title} onChange={v => patch('vehicle', 'title', v)} /><F label="Présentation" area value={c.vehicle.text} onChange={v => patch('vehicle', 'text', v)} /><LinesField label="Points forts (une ligne chacun, 5 affichés au maximum)" value={c.vehicle.features} onChange={v => patch('vehicle', 'features', v)} rows={4} /></Sec>
    <Sec title="♿ Formation adaptée (mobilité réduite)"><F label="Titre" value={c.mobility.title} onChange={v => patch('mobility', 'title', v)} /><F label="Texte (il se révèle mot à mot pendant le défilement)" area rows={5} value={c.mobility.text} onChange={v => patch('mobility', 'text', v)} /></Sec>
    <Sec title="📝 Étapes pour s’inscrire"><Items arr={c.steps} onChange={a => set('steps', a)} blank={() => ({ id: uid(), title: '', text: '' })} render={(it, u) => <><F label="Titre de l’étape" value={it.title} onChange={v => u('title', v)} /><F label="Explication" area value={it.text} onChange={v => u('text', v)} /></>} /></Sec>
    <details className="glass p-5"><summary className="cursor-pointer font-semibold text-lg">🖼️ Galerie photos ({photos.length})</summary><div className="grid gap-4 mt-4">
      <label className="btn btn-ghost" style={{ width: 'fit-content', cursor: busy ? 'wait' : 'pointer', opacity: busy ? .6 : 1 }}>{busy ? 'Envoi en cours…' : '+ Ajouter des photos'}<input type="file" hidden multiple accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => { upload(e.target.files); e.target.value = '' }} /></label>
      {gmsg && <p role="status" className="text-sm" style={{ color: gmsg.startsWith('✓') ? '#30d158' : '#ff6b6b' }}>{gmsg}</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{photos.map((p, i) => (<div key={p.id} className="grid gap-2 p-3" style={{ borderRadius: 18, boxShadow: 'var(--in)' }}><img src={MEDIA + p.path} alt={p.caption || 'Photo'} loading="lazy" style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 12 }} />
        <input className="input" defaultValue={p.caption} placeholder="Légende (facultatif)" onBlur={e => cap(p, e.target.value)} aria-label="Légende" /><div className="flex gap-2 flex-wrap"><button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Monter">↑</button><button type="button" className="btn btn-ghost" disabled={i === photos.length - 1} onClick={() => move(i, 1)} aria-label="Descendre">↓</button>
          <label className="btn btn-ghost" style={{ cursor: 'pointer' }}>Remplacer<input type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={e => { replace(p, e.target.files?.[0]); e.target.value = '' }} /></label><button type="button" className="btn-danger" onClick={() => del(p)}>Supprimer</button></div></div>))}</div>
      {!photos.length && <p className="muted text-sm">Aucune photo pour l’instant. Les images sont réduites automatiquement avant l’envoi.</p>}</div></details>
  </div>)
}
