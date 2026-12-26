// Réduit une photo avant envoi (les photos de téléphone dépassent souvent les limites)
export async function reduire(f: File, max = 2000): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) throw new Error(`${f.name} : format refusé (JPG, PNG ou WebP).`)
  if (f.size > 30e6) throw new Error(`${f.name} : plus de 30 Mo.`)
  const bmp = await createImageBitmap(f).catch(() => { throw new Error(`${f.name} : image illisible.`) }), k = Math.min(1, max / Math.max(bmp.width, bmp.height))
  if (k === 1 && f.size <= 1.5e6) return f
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  const blob = await new Promise<Blob | null>(r => c.toBlob(r, 'image/webp', .85))
  if (!blob) throw new Error(`${f.name} : conversion impossible.`)
  return new File([blob], f.name.replace(/\.\w+$/, '') + (blob.type === 'image/webp' ? '.webp' : '.png'), { type: blob.type })
}
