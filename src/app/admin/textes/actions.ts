'use server'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import { LIBELLES, type Libelles } from '@/lib/libelles'
export async function enregistrer(v: Libelles): Promise<string> {
  const { sb } = await requireRole('admin')
  const value = Object.fromEntries(LIBELLES.map(([k]) => [k, String(v[k] ?? '').slice(0, 400)]))
  const { error } = await sb.from('site_content').upsert({ key: 'home_libelles', value, updated_at: new Date().toISOString() })
  if (error) return error.message; revalidatePath('/'); return '✓ Enregistré'
}
