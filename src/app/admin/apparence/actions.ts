'use server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { requireRole } from '@/lib/auth'
import type { Theme } from '@/lib/theme'
export async function saveTheme(t: Theme) {
  const { sb } = await requireRole('admin')
  const { error } = await sb.from('site_content').upsert({ key: 'v1_theme', value: t, updated_at: new Date().toISOString() })
  if (error) return error.message
  revalidateTag('site'); revalidatePath('/', 'layout'); return '✓ Enregistré'
}
