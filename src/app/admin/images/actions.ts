'use server'
import { requireRole } from '@/lib/auth'
// Liste les endroits qui utilisent le fichier. En cas de doute (lecture en échec), on bloque la suppression.
export async function supprimerMedia(id: string): Promise<string> {
  const { sb } = await requireRole('admin')
  const m = await sb.from('media').select('path').eq('id', id).single(); if (m.error) return m.error.message
  const cles = [id, m.data.path].filter(Boolean) as string[]
  for (const t of ['questions', 'quizzes', 'written_slides', 'course_sections', 'path_steps', 'site_content', 'gallery_photos', 'testimonials', 'cms_pages', 'cms_drafts', 'adapt_items']) {
    const { data, error } = await sb.from(t).select('*')
    if (error) { if (/does not exist|schema cache/.test(error.message)) continue; return `Vérification impossible (${t}) : suppression annulée.` }
    const s = JSON.stringify(data)
    if (cles.some(c => s.includes(c))) return `Image utilisée (${t}) : retirez-la d’abord de cet endroit.`
  }
  const d = await sb.from('media').delete().eq('id', id); if (d.error) return d.error.message
  if (m.data.path) await sb.storage.from('media').remove([m.data.path])
  return ''
}
