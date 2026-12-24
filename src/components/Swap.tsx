'use client'
import { useEffect } from 'react'
import { STATIC } from '@/lib/slots'
export default function Swap() {
  useEffect(() => {
    const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/slots/`, found: Record<string, string> = {}
    const apply = () => document.querySelectorAll('img').forEach(i => {
      const src = i.getAttribute('src') ?? '', k = i.dataset.slot ?? STATIC.find(s => src.split('?')[0] === s[0])?.[1]
      if (k && found[k] && src !== found[k]) i.src = found[k]
    })
    for (const k of [...STATIC.map(s => s[1]), 'connexion']) { const p = new Image(); p.onload = () => { found[k] = base + k; apply() }; p.src = base + k }
    const o = new MutationObserver(apply); o.observe(document.body, { childList: true, subtree: true })
    return () => o.disconnect()
  }, [])
  return null
}
