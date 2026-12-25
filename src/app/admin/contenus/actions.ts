'use server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { requireRole } from '@/lib/auth'
import { SECTIONS, type Row } from '@/lib/v1'
export async function save(key: string, rows: Row[]): Promise<string> {
  const { sb } = await requireRole('admin')
  if (!SECTIONS.some(s => s.key === key) || JSON.stringify(rows).length > 60000) return 'Contenu refusé.'
  if (key === 'temoignages') {
    if (rows.length) { const u = await sb.from('testimonials').upsert(rows.map((r, i) => ({ id: r.id, position: i, publie: !!r.publie, data: r }))); if (u.error) return 'Erreur (script 17 exécuté ?) : ' + u.error.message }
    const old = await sb.from('testimonials').select('id'); if (old.error) return 'Erreur (script 17 exécuté ?) : ' + old.error.message
    const gone = old.data.map((x: any) => x.id).filter((id: string) => !rows.some(r => r.id === id))
    if (gone.length) { const d = await sb.from('testimonials').delete().in('id', gone); if (d.error) return d.error.message }
  }
  const { error } = await sb.from('site_content').upsert({ key: 'v1_' + key, value: key === 'temoignages' ? [] : rows, updated_at: new Date().toISOString() })
  if (error) return error.message
  revalidateTag('site'); revalidatePath('/'); return '✓ Enregistré'
}
