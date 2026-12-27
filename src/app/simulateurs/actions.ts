'use server'
import { adminClient } from '@/lib/supabase/admin'
import { lireSimu } from '@/lib/simu'
// Action publique : tout est revalidé ici, la confirmation ne part qu’après l’enregistrement
export async function envoyer(fd: FormData): Promise<{ ok: boolean; message: string }> {
  const non = (message: string) => ({ ok: false, message })
  if (fd.get('site_web')) return non('Demande refusée.')
  const t = (k: string, n = 120) => String(fd.get(k) ?? '').trim().slice(0, n)
  const nom = t('nom'), telephone = t('telephone', 30), email = t('email'), description = t('description', 2000)
  if (nom.length < 2 || !/^[+\d][\d\s.-]{6,}$/.test(telephone) || !/^\S+@\S+\.\S+$/.test(email) || description.length < 5 || !fd.get('accord')) return non('Vérifiez le nom, le téléphone, l’e-mail, la description et la case d’accord.')
  try {
    const sb = adminClient(), r = await sb.from('simu_demandes').select('telephone').gte('created_at', new Date(Date.now() - 36e5).toISOString())
    if (r.error) throw r.error
    if (r.data.length >= 30 || r.data.filter(x => x.telephone === telephone).length >= 3) return non('Trop de demandes récentes. Appelez-nous directement.')
    const i = await sb.from('simu_demandes').insert({ nom, telephone, data: { email, type: t('type'), description, budget: t('budget'), message: t('message', 2000) } })
    if (i.error) throw i.error
    return { ok: true, message: (await lireSimu()).confirmation }
  } catch { return non('La demande n’a pas été enregistrée. Contactez-nous par téléphone ou WhatsApp.') }
}
