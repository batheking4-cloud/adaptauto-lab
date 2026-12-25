import { STATIC } from '@/lib/slots'
// Logo : « round » = cadre circulaire entièrement rempli par le dessin ; sinon cadrage serré sans marge. Le favicon (/logo.png) n'est jamais touché.
// Versions sans fond : « t » pour le thème clair, « d » pour le thème sombre. data-slot garde le remplacement via /admin/photos.
const paire = (n: string, h?: number) => ['t', 'd'].map(v => <img key={v} className={'logo-' + v} data-slot={STATIC.find(s => s[0] === `/${n}.png`)?.[1]} src={`/${n}-${v}.png`} alt="AUTO’NOMIE" width={h} height={h} />)
export default function Logo({ height = 48, float = false, round = false }: { height?: number; float?: boolean; round?: boolean }) {
  if (round) return <span className={`logo-round${float ? ' logo-float' : ''}`} style={{ width: height, height }}>{paire('logo-rond', height)}</span>
  return <span className={`logo-wrap${float ? ' logo-float' : ''}`}><span className="logo-anim" style={{ width: Math.round(height * 905 / 810), height }}>{paire('logo-route')}<svg className="logo-loop" viewBox="0 0 905 810" aria-hidden="true"><g>
<animateMotion dur="7s" repeatCount="indefinite" rotate="auto" calcMode="linear" path="M485 45 L790 590 L990 945 M-80 945 L120 590 L415 45 Q450 5 485 45" keyPoints="0;.38;.5;.5;.62;.95;1" keyTimes="0;.36;.48;.52;.62;.94;1" />
<g><animateTransform attributeName="transform" type="scale" dur="7s" repeatCount="indefinite" values=".55;1.25;1.6;1.6;1.25;.55;.55" keyTimes="0;.36;.48;.52;.62;.94;1" />
<rect x="-42" y="-23" width="84" height="46" rx="18" fill="#08080a" stroke="#fff" strokeWidth="3" /><path d="M-36 -16V16" stroke="#10b981" strokeWidth="9" strokeLinecap="round" /><rect x="0" y="-16" width="20" height="32" rx="7" fill="#3b4250" /></g></g></svg><img className="logo-car" src="/logo-voiture.png" alt="" aria-hidden="true" /></span></span>
}
