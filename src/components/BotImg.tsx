'use client'
import { useEffect, useState } from 'react'
// Recolore uniquement les parties bleues du robot (tenue, liserés, yeux) ; blanc et orange restent intacts
function hsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255
  const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m
  if (!d) return [0, 0, l]
  const h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l]
}
function rgb(h: number, s: number, l: number) {
  const a = s * Math.min(l, 1 - l)
  return [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) })
}
export default function BotImg({ src, couleur, className }: { src: string; couleur?: string; className?: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    setUrl('')
    if (!/^#[0-9a-f]{6}$/i.test(couleur || '')) return
    const [th, ts, tl] = hsl(...([1, 3, 5].map(i => parseInt(couleur!.slice(i, i + 2), 16)) as [number, number, number]))
    const img = new Image(); let actif = true
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight
        const x = c.getContext('2d')!; x.drawImage(img, 0, 0)
        const d = x.getImageData(0, 0, c.width, c.height), p = d.data, f = Math.max(.45, Math.min(1.7, tl / .45))
        for (let i = 0; i < p.length; i += 4) {
          if (!p[i + 3]) continue
          const [h, s, l] = hsl(p[i], p[i + 1], p[i + 2])
          if (h < 185 || h > 255 || s < .25 || l < .1 || l > .92) continue
          const n = rgb(th, Math.min(1, s * ts / .65), Math.min(.95, l * f)); p[i] = n[0]; p[i + 1] = n[1]; p[i + 2] = n[2]
        }
        x.putImageData(d, 0, 0); if (actif) setUrl(c.toDataURL())
      } catch {}
    }
    img.src = src
    return () => { actif = false }
  }, [src, couleur])
  return <img className={className} src={url || src} alt="" />
}
