'use server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { requireRole } from '@/lib/auth'
import { SITE_KEYS } from '@/lib/siteContent'
const bust = () => { revalidateTag('site'); revalidatePath('/') }
// Enregistre UNE section du site public (réservé à l'administrateur : rôle vérifié ici ET par les règles de la base)
export async function saveSiteSection(key: string, value: unknown): Promise<{ ok: boolean; error?: string }> {
  const { sb } = await requireRole('admin')
  if (!(SITE_KEYS as string[]).includes(key)) return { ok: false, error: 'Section inconnue.' }
  const raw = JSON.stringify(value ?? null); if (!raw || raw.length > 60000) return { ok: false, error: 'Contenu trop volumineux.' }
  const { error } = await sb.from('site_content').upsert({ key, value, updated_at: new Date().toISOString() })
  if (error) return { ok: false, error: /does not exist|schema cache/i.test(error.message) ? 'Table absente : exécutez d’abord le script supabase/14_site_public.sql.' : error.message }
  bust(); return { ok: true }
}
export async function refreshSite() { await requireRole('admin'); bust() }
