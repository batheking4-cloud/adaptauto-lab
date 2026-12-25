import type { Deco } from './showroom'
// Dessine le nom et le numéro sur les portières (matériau « DECAL » du modèle 3D)
export async function decorer(el: any, d: Deco) {
  const mat = el?.model?.materials.find((m: any) => m.name === 'DECAL'); if (!mat) return
  const t = await el.createCanvasTexture(), cv = t.source.element as HTMLCanvasElement
  cv.width = 1024; cv.height = 170
  const c = cv.getContext('2d')!
  c.clearRect(0, 0, 1024, 170)
  c.setTransform(1, 0, 0, -1, 0, 170) // le canevas est retourné par rapport au modèle
  if (d.on) {
    c.fillStyle = d.couleur; c.textAlign = 'center'
    c.font = '800 92px system-ui, sans-serif'; c.fillText(d.nom, 512, 86, 1000)
    c.font = '700 60px system-ui, sans-serif'; c.fillText(d.tel, 512, 156, 1000)
  }
  t.source.update()
  mat.pbrMetallicRoughness.baseColorTexture.setTexture(t)
}
