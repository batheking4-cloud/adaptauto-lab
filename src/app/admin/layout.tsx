import Link from 'next/link'
import { requireRole } from '@/lib/auth'
import Logo from '@/components/Logo'
import TopNav from '@/components/TopNav'
import BackButton from '@/components/BackButton'
import TabBar from '@/components/TabBar'
const NAV: [string, string][] = [['Tableau de bord', '/admin'], ['Élèves', '/admin/eleves'], ['Examens', '/admin/q/examens'], ['Cours', '/admin/cours'], ['Examen écrit', '/admin/diapositives'], ['MIXAGE', '/admin/mixage'], ['Réglages', '/admin/reglages']]
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole('admin')
  return (<>
    <div className="max-w-6xl mx-auto p-3 sm:p-5 pb-8"><div className="panel grid gap-5">
      <header className="flex items-center justify-between gap-3"><Link href="/admin" aria-label="Tableau de bord"><Logo height={42} /></Link>
        <div className="hidden lg:block min-w-0"><TopNav items={NAV} /></div>
        <form action="/auth/signout" method="post" className="hidden lg:block"><button className="iconbtn" aria-label="Se déconnecter" title="Se déconnecter"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg></button></form></header>
      <BackButton />{children}</div></div>
    <TabBar items={[['Accueil', '/admin', '🏠'], ['Élèves', '/admin/eleves', '🎓'], ['Examen', '/admin/diapositives', '📝'], ['MIXAGE', '/admin/mixage', '🔊']]}
      more={[['Examens blancs', '/admin/q/examens'], ['Cours (apprentissage)', '/admin/cours'], ['Réglages', '/admin/reglages']]} /></>)
}
