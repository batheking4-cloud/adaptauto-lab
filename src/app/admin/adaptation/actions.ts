'use server'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import { TYPES, type Item, type Page } from '@/lib/adapt'
const maj = () => { revalidatePath('/adaptation'); revalidatePath('/adaptation/[slug]', 'page') }
export async function enregistrer(i: Item): Promise<string> {
  const { sb } = await requireRole('admin')
  if (!TYPES[i.type] || JSON.stringify(i.data).length > 40000) return 'Contenu refusé.'
  if (i.published && (i.type === 'equipement' || i.type === 'realisation') && !(i.data.image || i.data.avant || i.data.apres || i.data.galerie?.length)) return 'Ajoutez au moins une photo avant de publier cette fiche.'
  const { error } = await sb.from('adapt_items').upsert({ id: i.id, type: i.type, slug: i.slug, data: i.data, position: i.position, published: i.published })
  if (error) return error.message; maj(); return '✓ Enregistré'
}
export async function supprimer(id: string): Promise<string> {
  const { sb } = await requireRole('admin'); const { error } = await sb.from('adapt_items').delete().eq('id', id)
  if (error) return error.message; maj(); return ''
}
export async function reglages(p: Page): Promise<string> {
  const { sb } = await requireRole('admin')
  const { error } = await sb.from('site_content').upsert({ key: 'adapt_page', value: p, updated_at: new Date().toISOString() })
  if (error) return error.message; maj(); return '✓ Page enregistrée'
}
export async function suivre(id: string, statut: string): Promise<string> {
  const { sb } = await requireRole('admin'); const { error } = await sb.from('adapt_demandes').update({ statut }).eq('id', id); return error?.message ?? ''
}
export async function effacerDemande(id: string): Promise<string> {
  const { sb } = await requireRole('admin')
  const d = await sb.from('adapt_demandes').select('fichiers').eq('id', id).single(); if (d.error) return d.error.message
  if (d.data.fichiers.length) { const r = await sb.storage.from('demandes').remove(d.data.fichiers); if (r.error) return r.error.message }
  const { error } = await sb.from('adapt_demandes').delete().eq('id', id); return error?.message ?? ''
}
