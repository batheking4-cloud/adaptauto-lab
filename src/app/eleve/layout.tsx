import Shell from '@/components/Shell'
import MobileNav from '@/components/mobile/MobileNav'
import TabBar from '@/components/TabBar'
import { getSessionProfile } from '@/lib/auth'
export default async function EleveLayout({ children }: { children: React.ReactNode }) {
  const { user, profile } = await getSessionProfile()
  return (<>
    {user && profile ? <Shell role={profile.role === 'admin' ? 'admin' : 'student'} name={profile.full_name || 'Élève'} avatar={profile.avatar_path ?? null}>{children}</Shell> : children}
    <TabBar items={[['Accueil', '/eleve', '🏠'], ['Cours', '/eleve/cours', '📖'], ['Examen blanc', '/eleve/examen-ecrit', '📝'], ['Résultats', '/eleve/resultats', '📊']]} more={[['S’entraîner (correction immédiate)', '/eleve/s-entrainer'], ['Mes erreurs', '/eleve/erreurs']]} /><MobileNav /></>)
}
