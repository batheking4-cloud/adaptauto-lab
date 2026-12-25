'use server'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import type { Perso } from '@/lib/cms/admin'
export async function sauver(value: Perso): Promise<string> {
  const { sb } = await requireRole('admin')
  if (JSON.stringify(value).length > 4000) return 'Réglages refusés.'
  const { error } = await sb.from('site_content').upsert({ key: 'cms_admin', value, updated_at: new Date().toISOString() })
  if (error) return error.message
  revalidatePath('/admin', 'layout'); return '✓ Enregistré'
}
