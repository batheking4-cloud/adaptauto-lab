'use server'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import type { Showroom } from '@/lib/showroom'
export async function saveShowroom(value: Showroom): Promise<string> {
  const { sb } = await requireRole('admin')
  if (JSON.stringify(value).length > 60000) return 'Contenu trop volumineux.'
  const { error } = await sb.from('site_content').upsert({ key: 'v1_showroom', value, updated_at: new Date().toISOString() })
  if (error) return error.message
  revalidatePath('/vehicule'); return '✓ Enregistré'
}
