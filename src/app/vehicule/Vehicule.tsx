'use client'
import '@/components/v1/v1.css'
import { useState } from 'react'
import type { SiteContent } from '@/lib/siteShared'
const VUES = [['side', 'Latérale'], ['front', 'Avant'], ['rear', 'Arrière'], ['front34', 'Trois quarts avant'], ['rear34', 'Trois quarts arrière']]
const TEINTES = [['D’origine', ''], ['Rouge', '#c4121f'], ['Bleu', '#1d4fbf'], ['Vert', '#0f7a55'], ['Gris', '#6d737c']]
export default function Vehicule({ v }: { v: SiteContent['vehicle'] }) {
  const [vue, setVue] = useState(0), [teinte, setTeinte] = useState(''), src = `/eos/${VUES[vue][0]}.webp`
  return <div className="v1"><main className="v-sec v-center"><p><a href="/">Retour à l’accueil</a></p><h1>{v.title}</h1><p>{v.text}</p>
    <div className="v-panel v-car3"><div><img src={src} alt={`${v.title}, vue ${VUES[vue][1]}`} />{teinte && <i style={{ background: teinte, maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />}{vue === 0 && <img className="v-deco" src="/logo-rond-t.png" alt="Logo AUTO’NOMIE ajouté au visuel" />}</div></div>
    <p>{VUES.map(([k, l], i) => <button key={k} className={'v-btn' + (i === vue ? '' : ' line')} onClick={() => setVue(i)}>{l}</button>)}</p>
    <h2>Teintes</h2><p>{TEINTES.map(([n, c]) => <button key={n} className={'v-btn' + (c === teinte ? '' : ' line')} onClick={() => setTeinte(c)}>{n}</button>)}</p>
    <small>Teintes simulées à l’écran. Le logo est ajouté sur le visuel et ne prouve pas qu’il figure sur la voiture.</small>
    <h2>Informations</h2><ul>{v.features.filter(Boolean).map(f => <li key={f}>{f}</li>)}</ul><p>Photo de l’intérieur : à venir.</p></main></div>
}
