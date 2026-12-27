import { requireRole } from '@/lib/auth'
import Shell from '@/components/Shell'
import BackButton from '@/components/BackButton'
import { css, PERSO } from '@/lib/cms/admin'
import TabBar from '@/components/TabBar'
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { sb, profile } = await requireRole('admin')
  const { data } = await sb.from('site_content').select('value').eq('key', 'cms_admin').maybeSingle()
  return (<>
    <style>{css({ ...PERSO, ...((data?.value as object) ?? {}) }) + 'nav a[href="/admin/personnaliser"]{order:99}'}</style>
    <Shell role="admin" name={profile.full_name || 'Administrateur'} avatar={profile.avatar_path ?? null}><div className="grid gap-5 max-w-6xl"><BackButton />{children}</div></Shell>
    <TabBar items={[['Accueil', '/admin', '🏠'], ['Élèves', '/admin/eleves', '🎓'], ['Examen', '/admin/diapositives', '📝'], ['MIXAGE', '/admin/mixage', '🔊']]}
      more={[['Examens blancs', '/admin/q/examens'], ['Cours (apprentissage)', '/admin/cours'], ['Site public', '/admin/site'], ['Contenus accueil', '/admin/contenus'], ['Showroom véhicule', '/admin/vehicule'], ['Constructeur de site', '/admin/constructeur'], ['Apparence et couleurs', '/admin/apparence'], ['Réglages', '/admin/reglages'], ['Gestion adaptation', '/admin/adaptation'], ['AutoBot', '/admin/autobot'], ['Simulateurs', '/admin/simulateurs'], ['Textes de l’accueil', '/admin/textes'], ['Photos et médias', '/admin/photos'], ['Personnaliser', '/admin/personnaliser']]} /></>)
}
