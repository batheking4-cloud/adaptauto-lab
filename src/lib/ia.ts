// Fournisseurs d’IA, essayés dans l’ordre des clés présentes. Gemini et Groq ont un niveau gratuit (avec quotas).
export type Msg = { role: 'user' | 'assistant'; content: string }
const E = process.env
export const fournisseurs = () => [E.GEMINI_API_KEY && 'gemini', E.GROQ_API_KEY && 'groq', E.ANTHROPIC_API_KEY && 'anthropic'].filter(Boolean) as string[]
async function json(url: string, headers: Record<string, string>, body: unknown) {
  const r = await fetch(url, { method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(15000), headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`)
  return r.json()
}
async function un(f: string, modele: string, system: (max: number) => string, messages: Msg[], claude: string): Promise<string> {
  if (f === 'gemini') {
    const d = await json(`https://generativelanguage.googleapis.com/v1beta/models/${modele}:generateContent`, { 'x-goog-api-key': E.GEMINI_API_KEY! },
      { systemInstruction: { parts: [{ text: system(40000) }] }, contents: messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })), generationConfig: { maxOutputTokens: 2000 } })
    return (d.candidates?.[0]?.content?.parts ?? []).filter((p: any) => !p.thought).map((p: any) => p.text ?? '').join('')
  }
  if (f === 'groq') {
    // Données raccourcies : le niveau gratuit de Groq limite fortement le volume par minute
    const d = await json('https://api.groq.com/openai/v1/chat/completions', { authorization: `Bearer ${E.GROQ_API_KEY}` }, { model: modele, max_completion_tokens: 2000, messages: [{ role: 'system', content: system(12000) }, ...messages] })
    return d.choices?.[0]?.message?.content ?? ''
  }
  const d = await json('https://api.anthropic.com/v1/messages', { 'x-api-key': E.ANTHROPIC_API_KEY!, 'anthropic-version': '2023-06-01' }, { model: claude, max_tokens: 1500, system: system(40000), messages })
  return (d.content ?? []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('')
}
export async function repondre(system: (max: number) => string, messages: Msg[], claude = 'claude-haiku-5-5', liste = fournisseurs()) {
  const erreurs: string[] = []
  const modeles: Record<string, string[]> = { gemini: E.GEMINI_MODEL ? [E.GEMINI_MODEL] : ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'], groq: [E.GROQ_MODEL || 'openai/gpt-oss-20b'], anthropic: [claude] }
  for (const f of liste) for (const m of modeles[f]) {
    try { const texte = (await un(f, m, system, messages, claude)).trim(); if (texte) return { texte, par: `${f} (${m})`, erreurs }; erreurs.push(`${f} ${m} : réponse vide`) }
    catch (e: any) { erreurs.push(`${f} ${m} : ${e.message}`); console.error('AutoBot IA', f, m, e.message) }
  }
  return { texte: '', par: '', erreurs }
}
