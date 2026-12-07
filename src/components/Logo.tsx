// Logo : « round » = cadre circulaire entièrement rempli par le dessin ; sinon cadrage serré sans marge. Le favicon (/logo.png) n'est jamais touché.
export default function Logo({ height = 48, float = false, round = false }: { height?: number; float?: boolean; round?: boolean }) {
  if (round) return <span className={`logo-round${float ? ' logo-float' : ''}`} style={{ width: height, height }}><img src="/logo-rond.png" alt="ADAPT’AUTO" width={height} height={height} /></span>
  return <span className={`logo-wrap${float ? ' logo-float' : ''}`}><img src="/logo-cadre.png" alt="ADAPT’AUTO – La conduite accessible à tous" style={{ height, width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block' }} /></span>
}
