import { notFound } from 'next/navigation'
import { requireRole } from '@/lib/auth'
import { getSite } from '@/lib/siteContent'
import { getV1 } from '@/lib/v1Data'
import Editor from './Editor'
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { sb } = await requireRole('admin'), { id } = await params
  const [p, d, v, mo] = await Promise.all([sb.from('cms_pages').select('title,slug,description,share_image,in_menu').eq('id', id).maybeSingle(), sb.from('cms_drafts').select('data').eq('page_id', id).maybeSingle(), sb.from('cms_versions').select('id,created_at,data').eq('page_id', id).order('id', { ascending: false }).limit(10), sb.from('site_content').select('value').eq('key', 'cms_modeles').maybeSingle()])
  if (p.error || d.error) return <p>Lecture impossible : {(p.error || d.error)!.message}. Rechargez avant de modifier.</p>
  if (!p.data) notFound()
  const [site, x] = await Promise.all([getSite(), getV1()])
  return <Editor donnees={{ c: site.content, photos: site.photos, x, base: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media` }} id={id} meta={p.data} initial={d.data?.data ?? { content: [], root: { props: {} } }} versions={v.data ?? []} modeles={Array.isArray(mo.data?.value) ? mo.data.value : []} />
}
