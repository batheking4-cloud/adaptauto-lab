'use client'
import { useState } from 'react'
const I = { mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>, cle: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  nom: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>, tel: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /> }
const S = ({ d }: { d: React.ReactNode }) => <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
export default function Champ({ label, icone, type, aide, ...p }: { label: string; icone: keyof typeof I; aide?: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  const [voir, setVoir] = useState(false), mdp = type === 'password', id = `au-${p.autoComplete ?? icone}`
  return (<div className="au-champ"><div className="au-tete"><label htmlFor={id}>{label}</label>{aide}</div>
    <div className="au-saisie"><S d={I[icone]} /><input {...p} id={id} type={mdp && voir ? 'text' : type} />
      {mdp && <button type="button" onClick={() => setVoir(!voir)} aria-pressed={voir} aria-label={voir ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}><S d={<><path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{!voir && <path d="M3 3l18 18" />}</>} /></button>}</div></div>)
}
