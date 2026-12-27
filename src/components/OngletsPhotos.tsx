import Link from 'next/link'
const O: [string, string][] = [['/admin/photos', 'Emplacements du site'], ['/admin/images', 'Bibliothèque et photos d’adaptation']]
export default function OngletsPhotos({ actif }: { actif: string }) {
  return <nav aria-label="Photos et médias" className="flex flex-wrap gap-3 py-3">{O.map(([h, l]) => <Link key={h} href={h} className="btn-ghost" aria-current={h === actif ? 'page' : undefined} style={h === actif ? { boxShadow: 'var(--in)', fontWeight: 700 } : undefined}>{l}</Link>)}</nav>
}
