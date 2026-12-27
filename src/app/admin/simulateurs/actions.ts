'use server'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import type { Simu } from '@/lib/simu'
export async function enregistrer(s: Simu): Promise<string> {
  const { sb } = await requireRole('admin')
  if (JSON.stringify(s).length > 40000) return 'Contenu trop long.'
  const { error } = await sb.from('site_content').upsert({ key: 'simu_page', value: s, updated_at: new Date().toISOString() })
  if (error) return error.message; revalidatePath('/'); revalidatePath('/simulateurs'); return '✓ Enregistré'
}
export async function suivre(id: string, statut: string): Promise<string> {
  const { sb } = await requireRole('admin'); return (await sb.from('simu_demandes').update({ statut }).eq('id', id)).error?.message ?? ''
}
export async function effacer(id: string): Promise<string> {
  const { sb } = await requireRole('admin'); return (await sb.from('simu_demandes').delete().eq('id', id)).error?.message ?? ''
}
