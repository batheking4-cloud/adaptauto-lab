import { requireRole } from '@/lib/auth'
import { DEF, SECTIONS, type Row } from '@/lib/v1'
import Editor from './Editor'
export default async function Page() {
  const { sb } = await requireRole('admin')
  const [c, t] = await Promise.all([sb.from('site_content').select('key,value').like('key', 'v1_%'), sb.from('testimonials').select('data').order('position')])
  if (c.error) return <p>Lecture impossible : {c.error.message}. Rechargez la page avant de modifier.</p>
  if (t.error && c.data.some(r => r.key === 'v1_temoignages')) return <p>Lecture des témoignages impossible : {t.error.message}. Rechargez la page avant de modifier.</p>
  const init: Record<string, Row[]> = { ...DEF }
  for (const r of c.data) init[r.key.slice(3)] = r.value
  if (c.data.some(r => r.key === 'v1_temoignages')) init.temoignages = (t.data ?? []).map((x: any) => x.data)
  return <><h1>Contenus de l’accueil</h1>{SECTIONS.map(s => <Editor key={s.key} s={s} init={init[s.key]} />)}</>
}
