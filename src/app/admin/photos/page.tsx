import OngletsPhotos from '@/components/OngletsPhotos'
import { requireRole } from '@/lib/auth'
import Emplacements from '@/components/Emplacements'
export default async function Photos() {
  await requireRole('admin')
  return (<><h1 className="text-3xl font-semibold tracking-tight">Photos et médias</h1><OngletsPhotos actif="/admin/photos" /><Emplacements /></>)
}
