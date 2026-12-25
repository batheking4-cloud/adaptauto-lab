import { notFound } from 'next/navigation'
import { requireRole } from '@/lib/auth'
import Editor from './Editor'
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { sb } = await requireRole('admin'), { id } = await params
  const [p, d, v] = await Promise.all([sb.from('cms_pages').select('title,slug,description,share_image').eq('id', id).maybeSingle(), sb.from('cms_drafts').select('data').eq('page_id', id).maybeSingle(), sb.from('cms_versions').select('id,created_at,data').eq('page_id', id).order('id', { ascending: false }).limit(10)])
  if (p.error || d.error) return <p>Lecture impossible : {(p.error || d.error)!.message}. Rechargez avant de modifier.</p>
  if (!p.data) notFound()
  return <Editor id={id} meta={p.data} initial={d.data?.data ?? { content: [], root: { props: {} } }} versions={v.data ?? []} />
}
