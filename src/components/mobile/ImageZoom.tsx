'use client'
import { useEffect, useState } from 'react'
export default function ImageZoom() {
  const [src, setSrc] = useState(''), [big, setBig] = useState(false)
  useEffect(() => {
    const h = (e: Event) => {
      const t = e.target as HTMLImageElement
      if (t.tagName === 'IMG' && t.closest('.gscene') && !t.closest('button,a,.gcar') && matchMedia('(pointer: coarse)').matches) { setBig(false); setSrc(t.currentSrc || t.src) }
    }
    document.addEventListener('click', h); return () => document.removeEventListener('click', h)
  }, [])
  if (!src) return null
  return <div className="m-zoom" role="dialog" aria-label="Image agrandie">
    <button type="button" onClick={() => setSrc('')}>✕ Fermer</button>
    <div><img src={src} alt="Image de la question agrandie" className={big ? 'big' : ''} onClick={() => setBig(!big)} /></div>
  </div>
}
