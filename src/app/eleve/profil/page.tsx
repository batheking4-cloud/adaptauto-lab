import InstallButton from '@/components/mobile/InstallButton'
import Link from 'next/link'
import { requireRole } from '@/lib/auth'
import AvatarUploader from '@/components/AvatarUploader'
import StudentDocs from '@/components/StudentDocs'
export default async function Profil() {
  const { sb, user, profile } = await requireRole('student')
  const { data: st } = await sb.from('app_settings').select('students_can_edit_avatar').eq('id', 1).maybeSingle()
  return <div className="grid gap-4">
    <h1 className="text-3xl">{profile.full_name || 'Mon profil'}</h1>
    <AvatarUploader userId={user.id} path={profile.avatar_path ?? null} name={profile.full_name} canEdit={st?.students_can_edit_avatar ?? true} />
    <StudentDocs userId={user.id} />
    <Link className="btn" href="/eleve/examen-ecrit">Examen blanc</Link>
    <Link className="btn" href="/eleve/erreurs">Mes erreurs</Link>
    <InstallButton />
    <Link href="/">Site d’accueil</Link>
    <form action="/auth/signout" method="post"><button className="btn">Se déconnecter</button></form>
  </div>
}
