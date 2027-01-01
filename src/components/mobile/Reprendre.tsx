'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
const RE = /^\/eleve\/(cours\/[^/]+\/[^/]+|jouer\/[^/]+|parcours\/[^/]+)$/
export function Trace({ user }: { user: string }) {
  const p = usePathname() ?? ''
  useEffect(() => { if (RE.test(p)) try { localStorage.setItem('reprise:' + user, p) } catch {} }, [p, user])
  return null
}
export default function Reprendre({ user }: { user: string }) {
  const [p, setP] = useState('')
  useEffect(() => { try { const v = localStorage.getItem('reprise:' + user) ?? ''; if (RE.test(v)) setP(v) } catch {} }, [user])
  if (!p) return null
  return <Link href={p} className="glass ck-carte"><small>Reprendre mon apprentissage</small><b>{p.includes('/cours/') ? 'Ma dernière leçon' : p.includes('/jouer/') ? 'Mon dernier exercice' : 'Mon dernier parcours'} →</b></Link>
}
