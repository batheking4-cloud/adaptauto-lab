'use client'
import { useEffect } from 'react'
import { SLOTS, STATIC } from '@/lib/slots'
export default function Swap() {
  useEffect(() => {
    const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/slots/`, found: Record<string, string> = {}
    const apply = () => document.querySelectorAll('img').forEach(i => {
      const src = i.getAttribute('src') ?? '', k = i.dataset.slot ?? STATIC.find(s => src.split('?')[0] === s[0])?.[1]
      if (k && found[k] && src !== found[k]) { i.src = found[k]; i.hidden = false }
    })
    for (const k of SLOTS.map(s => s[0]).filter(k => !k.startsWith('ecran'))) { const p = new Image(); p.onload = () => { found[k] = base + k; apply() }; p.src = base + k }
    const o = new MutationObserver(apply); o.observe(document.body, { childList: true, subtree: true })
    return () => o.disconnect()
  }, [])
  return null
}
