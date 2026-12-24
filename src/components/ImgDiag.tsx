'use client'
import { useEffect, useState } from 'react'
// Ouvrir une page avec ?diag=1 sur le téléphone : liste l’état réel de chaque image.
export default function ImgDiag() {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!location.search.includes('diag=1')) return
    const t = setInterval(() => setOut([`écran ${innerWidth}×${innerHeight}`, ...[...document.images].map(i => `${!i.complete ? 'ATTENTE' : i.naturalWidth ? 'OK' : 'ÉCHEC'} ${Math.round(i.width)}×${Math.round(i.height)} ${i.currentSrc.slice(-70)}`)].join('\n')), 1500)
    return () => clearInterval(t)
  }, [])
  return out ? <pre style={{ position: 'fixed', zIndex: 999, inset: 'auto 0 0 0', maxHeight: '45vh', overflow: 'auto', background: '#000', color: '#0f0', fontSize: 10, padding: 8, whiteSpace: 'pre-wrap' }}>{out}</pre> : null
}
