// Logo : « round » = cadre circulaire entièrement rempli par le dessin ; sinon cadrage serré sans marge. Le favicon (/logo.png) n'est jamais touché.
export default function Logo({ height = 48, float = false, round = false }: { height?: number; float?: boolean; round?: boolean }) {
  if (round) return <span className={`logo-round${float ? ' logo-float' : ''}`} style={{ width: height, height }}><img src="/logo-rond.png" alt="AUTO’NOMIE" width={height} height={height} /></span>
  return <span className={`logo-wrap${float ? ' logo-float' : ''}`}><span className="logo-anim" style={{ width: Math.round(height * 905 / 810), height }}><img src="/logo-route.png" alt="AUTO’NOMIE – École de conduite" /><img className="logo-car" src="/logo-voiture.png" alt="" aria-hidden="true" /></span></span>
}
