'use server'
import { accueil } from '@/lib/cms/accueil'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
const TYPES = ['Hero', 'Texte', 'Image', 'Cartes', 'Faq', 'Accueil', 'Fenetre']
const valide = (d: any) => Array.isArray(d?.content) && d.content.every((b: any) => TYPES.includes(b?.type)) && JSON.stringify(d).length < 300000
const vide = { content: [], root: { props: {} } }
type Meta = { title: string; slug: string; description: string; share_image: string; in_menu: boolean }
const erreur = (m: string) => /duplicate/.test(m) ? 'Cette adresse existe déjà.' : /check constraint/.test(m) ? 'Adresse : minuscules, chiffres et tirets seulement.' : /does not exist|schema cache/.test(m) ? 'Exécutez d’abord supabase/18_constructeur.sql.' : m
export async function creer(title: string, slug: string, depuis?: string): Promise<string> {
  const { sb } = await requireRole('admin')
  let data: any = slug === 'accueil' ? accueil() : vide
  if (depuis) { const s = await sb.from('cms_drafts').select('data').eq('page_id', depuis).single(); if (s.error) return s.error.message; data = s.data.data }
  const p = await sb.from('cms_pages').insert({ title, slug }).select('id').single(); if (p.error) return erreur(p.error.message)
  const d = await sb.from('cms_drafts').insert({ page_id: p.data.id, data }); if (d.error) return d.error.message
  revalidatePath('/admin/constructeur'); return ''
}
export async function brouillon(id: string, data: any): Promise<string> {
  const { sb } = await requireRole('admin'); if (!valide(data)) return 'Contenu refusé.'
  const { error } = await sb.from('cms_drafts').upsert({ page_id: id, data, updated_at: new Date().toISOString() })
  return error ? error.message : ''
}
export async function publier(id: string, data: any): Promise<string> {
  const e = await brouillon(id, data); if (e) return e
  const { sb } = await requireRole('admin')
  const p = await sb.from('cms_pages').update({ published: data, updated_at: new Date().toISOString() }).eq('id', id).select('slug').single(); if (p.error) return p.error.message
  const v = await sb.from('cms_versions').insert({ page_id: id, data })
  revalidatePath('/p/' + p.data.slug); revalidatePath('/'); return v.error ? 'Publié, mais version non archivée : ' + v.error.message : ''
}
export async function reglages(id: string, m: Meta): Promise<string> {
  const { sb } = await requireRole('admin')
  const avant = await sb.from('cms_pages').select('slug').eq('id', id).single(); if (avant.error) return erreur(avant.error.message)
  const { error } = await sb.from('cms_pages').update({ in_menu: m.in_menu, title: m.title, slug: m.slug, description: m.description, share_image: m.share_image }).eq('id', id)
  if (error) return erreur(error.message)
  if (avant.data.slug !== m.slug) { const r = await sb.from('cms_redirects').upsert({ ancien: avant.data.slug, page_id: id }); if (r.error) return r.error.message }
  revalidatePath('/p/[slug]', 'page'); revalidatePath('/'); return ''
}
export async function retirer(id: string, supprimer: boolean): Promise<string> {
  const { sb } = await requireRole('admin')
  const { error } = supprimer ? await sb.from('cms_pages').delete().eq('id', id) : await sb.from('cms_pages').update({ published: null }).eq('id', id)
  if (error) return error.message; revalidatePath('/'); revalidatePath('/p/[slug]', 'page'); revalidatePath('/admin/constructeur'); return ''
}
