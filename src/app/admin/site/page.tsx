import Link from 'next/link'
import { requireRole } from '@/lib/auth'
import { mergeContent } from '@/lib/siteContent'
import Emplacements from '@/components/Emplacements'
import SiteEditor from '@/components/SiteEditor'
export default async function SitePublic() {
  const { sb } = await requireRole('admin')
  const [{ data: rows }, { data: photos }] = await Promise.all([sb.from('site_content').select('key, value'), sb.from('gallery_photos').select('id, path, caption, position').order('position').order('created_at')])
  return (<>
    <div className="flex items-end justify-between gap-3 flex-wrap"><div><h1 className="text-3xl font-semibold tracking-tight">Site public</h1><p className="muted text-sm">Gérez ici tous les contenus du site vitrine : ils s’affichent aussitôt après l’enregistrement.</p></div><Link href="/" target="_blank" className="btn btn-ghost">Voir le site →</Link></div>
    <Emplacements />
    <SiteEditor initial={mergeContent(rows as any)} photos={(photos ?? []) as any} /></>)
}
