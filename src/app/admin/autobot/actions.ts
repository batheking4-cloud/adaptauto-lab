'use server'
import { fournisseurs, repondre } from '@/lib/ia'
import { requireRole } from '@/lib/auth'
import type { Bot } from '@/lib/bot'
export async function reglages(pub: Bot, cfg: { instructions: string; modele: string; conservation_jours: number; limite_jour: number }): Promise<string> {
  const { sb } = await requireRole('admin')
  const a = await sb.from('site_content').upsert({ key: 'bot_public', value: pub, updated_at: new Date().toISOString() }); if (a.error) return a.error.message
  const b = await sb.from('bot_config').upsert({ id: 1, instructions: cfg.instructions.slice(0, 4000), modele: cfg.modele.trim(), conservation_jours: Math.min(365, Math.max(1, cfg.conservation_jours || 30)), limite_jour: Math.min(5000, Math.max(0, cfg.limite_jour || 0)) })
  return b.error ? b.error.message : '✓ Enregistré'
}
export async function savoir(k: { id: string; question: string; reponse: string; publie: boolean }): Promise<string> {
  const { sb } = await requireRole('admin'); if (!k.question.trim() || !k.reponse.trim()) return 'Question et réponse obligatoires.'
  const { error } = await sb.from('bot_knowledge').upsert(k); return error ? error.message : '✓ Enregistré'
}
export async function oublier(id: string): Promise<string> {
  const { sb } = await requireRole('admin'); const { error } = await sb.from('bot_knowledge').delete().eq('id', id); return error?.message ?? ''
}
export async function purger(): Promise<string> {
  const { sb } = await requireRole('admin'); const { error } = await sb.from('bot_messages').delete().not('id', 'is', null); return error ? error.message : '✓ Conversations effacées'
}

export async function testerIA(): Promise<string> {
  await requireRole('admin')
  if (!fournisseurs().length) return 'Aucune clé trouvée. Ajoutez GEMINI_API_KEY dans Vercel puis redéployez.'
  const r = await repondre(() => 'Réponds en une phrase, en français.', [{ role: 'user', content: 'Salut !' }])
  return r.texte ? `IA opérationnelle, ${r.par} : « ${r.texte} »` : 'Échec : ' + r.erreurs.join(' | ')
}
