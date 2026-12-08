// Chronomètre général de l'examen : l'heure de départ est mémorisée (même après actualisation ou fermeture de la page) ; il est impossible de l'arrêter.
type Store = { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem?(k: string): void }
export function clockStart(storage: Store | null, key: string, totalMs: number, now: number): number {
  let s = 0; try { s = Number(storage?.getItem(key)) || 0 } catch {}
  if (!s || s > now || now - s >= totalMs) { s = now; try { storage?.setItem(key, String(s)) } catch {} }
  return s
}
export const clockLeft = (start: number, totalMs: number, now: number) => Math.max(0, Math.ceil((start + totalMs - now) / 1000))
export function clockClear(storage: Store | null, key: string) { try { storage?.removeItem?.(key) } catch {} }
