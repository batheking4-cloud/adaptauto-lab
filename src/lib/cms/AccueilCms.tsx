'use client'
import { Render } from '@puckeditor/core'
import Home, { type HomeData } from '@/components/v1/Home'
import { config } from './blocks'
import { Donnees } from './contexte'
export default function AccueilCms({ data, pages, ...d }: HomeData & { data: any; pages: { slug: string; title: string }[] }) {
  return <Donnees.Provider value={d}><Home {...d} pages={pages} corps={data ? <Render config={config} data={data} /> : undefined} /></Donnees.Provider>
}
