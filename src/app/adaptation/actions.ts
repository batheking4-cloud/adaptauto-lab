'use server'
import { adminClient } from '@/lib/supabase/admin'
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' }
// Action publique : tout est revalidé ici, et la confirmation ne part qu’après l’enregistrement
export async function envoyer(fd: FormData): Promise<{ ok: boolean; message: string }> {
  const non = (message: string) => ({ ok: false, message })
  if (fd.get('site_web')) return non('Demande refusée.')
  const t = (k: string, n = 120) => String(fd.get(k) ?? '').trim().slice(0, n)
  const nom = t('nom'), telephone = t('telephone', 30), projet = t('projet', 2000)
  if (nom.length < 2 || !/^[+\d][\d\s.-]{6,}$/.test(telephone) || projet.length < 5 || !fd.get('accord')) return non('Vérifiez le nom, le téléphone, le projet et la case d’accord.')
  const files = fd.getAll('fichiers').filter((f): f is File => typeof f !== 'string' && f.size > 0)
  if (files.length > 3 || files.reduce((s, f) => s + f.size, 0) > 4.2e6 || files.some(f => !TYPES[f.type])) return non('Fichiers refusés : 3 images ou PDF, 4 Mo au total.')
  try {
    const sb = adminClient(), depuis = new Date(Date.now() - 36e5).toISOString()
    const r = await sb.from('adapt_demandes').select('telephone').gte('created_at', depuis)
    if (r.error) throw r.error
    if (r.data.length >= 30 || r.data.filter(x => x.telephone === telephone).length >= 3) return non('Trop de demandes récentes. Appelez-nous directement.')
    const fichiers: string[] = []
    for (const f of files) {
      const path = `${crypto.randomUUID()}.${TYPES[f.type]}`, u = await sb.storage.from('demandes').upload(path, f, { contentType: f.type })
      if (u.error) { if (fichiers.length) await sb.storage.from('demandes').remove(fichiers); throw u.error }
      fichiers.push(path)
    }
    const data = Object.fromEntries(['email', 'besoin', 'vehicule', 'modele', 'annee', 'transmission', 'contact'].map(k => [k, t(k)]))
    const i = await sb.from('adapt_demandes').insert({ nom, telephone, data: { ...data, projet }, fichiers })
    if (i.error) { if (fichiers.length) await sb.storage.from('demandes').remove(fichiers); throw i.error }
    const c = await sb.from('site_content').select('value').eq('key', 'adapt_page').maybeSingle()
    return { ok: true, message: (c.data?.value as any)?.confirmation || 'Votre demande est enregistrée. Notre équipe vous recontactera.' }
  } catch { return non('La demande n’a pas été enregistrée. Contactez-nous par téléphone ou WhatsApp.') }
}
