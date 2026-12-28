'use client'
import { useEffect, useState } from 'react'
export default function Install() {
  const [show, setShow] = useState(false), [ev, setEv] = useState<any>(null), [ios, setIos] = useState(false), [off, setOff] = useState(false)
  useEffect(() => {
    const net = () => setOff(!navigator.onLine); net(); addEventListener('online', net); addEventListener('offline', net)
    return () => { removeEventListener('online', net); removeEventListener('offline', net) }
  }, [])
  useEffect(() => {
    const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone
    const touch = matchMedia('(pointer: coarse)').matches
    if (touch) navigator.serviceWorker?.register('/sw.js').catch(() => {})
    let later = 0; try { later = Number(localStorage.getItem('pwa-later') || 0) } catch {}
    if (standalone || !touch) return
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent)))
    if (Date.now() >= later) setShow(true)
    const open = () => setShow(true); addEventListener('pwa-open', open)
    const h = (e: Event) => { e.preventDefault(); setEv(e) }
    addEventListener('appinstalled', () => { try { localStorage.setItem('pwa-later', String(Date.now() + 3650 * 864e5)) } catch {} setShow(false) })
    addEventListener('beforeinstallprompt', h); return () => { removeEventListener('beforeinstallprompt', h); removeEventListener('pwa-open', open) }
  }, [])
  const banner = off ? <div className="m-off" role="status">Pas de connexion Internet</div> : null
  if (!show) return banner
  const close = () => { try { localStorage.setItem('pwa-later', String(Date.now() + 30 * 864e5)) } catch {} setShow(false) }
  return <>{banner}<div className="pwa" role="dialog" aria-label="Installer AUTO’NOMIE">
    <b>Installer AUTO’NOMIE</b>
    {ios ? <ol>{([['M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1','1. Dans Safari, touchez Partager'],['M4 4h16v16H4zM12 8v8M8 12h8','2. Choisissez « Sur l’écran d’accueil »'],['M5 12l5 5 9-10','3. Touchez « Ajouter »']]).map(([d,l]) => <li key={l}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{l}</li>)}</ol> : <p>{ev ? 'Ajoutez l’application à votre écran d’accueil.' : 'Ouvrez le menu du navigateur (⋮), puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».'}</p>}
    {ev && <button className="go" onClick={async () => { ev.prompt(); await ev.userChoice; close() }}>Installer</button>}
    <button onClick={close}>Plus tard</button>
  </div></>
}
